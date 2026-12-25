# 쇼츠 배경 음악 깔기: bed('happy', 전체길이초, [(시작, 끝, 크기, '컷'|'테이프'|'페이드')]) → (2, N) 스테레오
#   음악은 곡 머리에서 이어서 흐르고, 구간 밖은 조용하다. 말소리가 나올 때 줄이는 것은 duck(voc)
import os, subprocess
import numpy as np
SR = 44100; H = os.path.dirname(os.path.abspath(__file__))
def bed(name, END, segs):
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'{H}/{name}.wav' if os.path.exists(f'{H}/{name}.wav') else f'{H}/{name}.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    x = np.frombuffer(p, '<i2').astype(float).reshape(-1, 2).T / 32768; N = int(SR * END); o = np.zeros((2, N))
    for a, b, g, how in segs:
        i, j = int(a * SR), min(N, int(b * SR)); o[:, i:j] += x[:, np.arange(i, j) % x.shape[1]] * g; k = min(300, j - i); o[:, i:i + k] *= np.linspace(0, 1, k)
        if how == '테이프' and j < N:   # 테이프 멈추는 소리: 0.45초 동안 느려지며 꺼진다
            n = min(int(.45 * SR), N - j); u = np.arange(n) / n; q = j + np.cumsum(1 - u); o[:, j:j + n] += np.array([np.interp(q % x.shape[1], np.arange(x.shape[1]), c) for c in x]) * g * (1 - u) ** .5
        elif how == '페이드': k = min(int(.8 * SR), j - i); o[:, j - k:j] *= np.linspace(1, 0, k)
        else: k = min(300, j - i); o[:, j - k:j] *= np.linspace(1, 0, k)
    return o
def duck(voc, deep=.5):   # 말할 때 음악을 줄인다
    e = np.convolve(np.abs(voc), np.ones(6615) / 6615, 'same'); return 1 - deep * np.minimum(1, e / .03)
