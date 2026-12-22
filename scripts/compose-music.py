"""
"Gentle Vows" — an original soft piano love song, composed and synthesised here
so the studio owns it outright (no samples, no other recording, no copyright).

  python scripts/compose-music.py out.wav      (needs numpy)
  node scripts/encode-mp3.mjs out.wav public/music/gentle-vows.mp3

F major, 72 bpm, 4/4: two-bar intro, melody A and B, both again an octave
higher and softer, two-bar outro. About two minutes; the end fades into the
start so it loops quietly in the background.
"""

import sys
import wave

import numpy as np

SR = 44100
BPM = 72
BEAT = 60 / BPM
BAR = 4 * BEAT
rng = np.random.default_rng(229)


def hz(midi: float) -> float:
    return 440.0 * 2 ** ((midi - 69) / 12)


def piano(midi: float, dur: float, vel: float) -> np.ndarray:
    """A soft felt-piano note: decaying, slightly stretched harmonics, pedal-like release."""
    f = hz(midi)
    ring = dur + 1.6
    t = np.arange(int(ring * SR)) / SR
    out = np.zeros_like(t)
    base_tau = 2.2 * (261.6 / f) ** 0.5
    for k in range(1, 9):
        fk = k * f * np.sqrt(1 + 0.00035 * k * k)
        if fk > SR / 2.2:
            break
        amp = (1 / k**1.6) * vel ** (0.35 * (k - 1))
        tau = base_tau / (1 + 0.45 * (k - 1))
        out += amp * np.exp(-t / tau) * np.sin(2 * np.pi * fk * t + rng.uniform(0, 6.28))
    attack = 1 - np.exp(-t / 0.006)
    release = np.where(t < dur, 1.0, np.exp(-(t - dur) / 0.55))
    return out * attack * release * vel


def pad(midis: list[float], dur: float, level: float) -> np.ndarray:
    """A warm, slow-breathing string pad under a chord."""
    t = np.arange(int((dur + 1.4) * SR)) / SR
    out = np.zeros_like(t)
    for m in midis:
        f = hz(m)
        for detune in (-0.0025, 0.0025):
            ph = 2 * np.pi * f * (1 + detune) * t
            out += np.sin(ph) + 0.18 * np.sin(2 * ph)
    env = np.minimum(1, t / 1.1) * np.where(t < dur, 1.0, np.exp(-(t - dur) / 0.5))
    return out * env * level / len(midis)


# ---- the composition -------------------------------------------------------
# chords: (bass, [three tones])
CH = {
    "F": (41, [53, 57, 60]),
    "C/E": (40, [55, 60, 64]),
    "Dm": (38, [50, 53, 57]),
    "Bb": (46, [53, 58, 62]),
    "F/A": (45, [53, 57, 60]),
    "Gm7": (43, [53, 58, 62]),
    "C": (36, [52, 55, 60]),
    "Am": (45, [52, 57, 60]),
    "Gm": (43, [55, 58, 62]),
}

A_CHORDS = ["F", "C/E", "Dm", "Bb", "F/A", "Bb", "Gm7", "C"]
B_CHORDS = ["Dm", "Am", "Bb", "F", "Gm", "C", "F", "F"]

# melody per bar: (midi or None for rest, beats)
A_TUNE = [
    [(69, 2), (72, 1), (69, 1)],
    [(67, 3), (64, 1)],
    [(65, 1.5), (67, 0.5), (69, 1), (74, 1)],
    [(72, 3), (70, 1)],
    [(69, 1), (72, 1), (77, 1.5), (76, 0.5)],
    [(74, 3), (72, 1)],
    [(70, 1), (69, 1), (67, 1), (70, 1)],
    [(67, 4)],
]
B_TUNE = [
    [(69, 1), (74, 1), (76, 1), (77, 1)],
    [(76, 3), (72, 1)],
    [(74, 1.5), (72, 0.5), (70, 1), (74, 1)],
    [(72, 3), (69, 1)],
    [(70, 1.5), (69, 0.5), (67, 1), (70, 1)],
    [(69, 2), (67, 2)],
    [(65, 4)],
    [(None, 4)],
]

ARP = ["B", 0, 1, 2, "0+", 2, 1, 0]  # eighth notes across the bar

bars: list[tuple[str, list, float, int]] = []  # (chord, tune, melody level, octave shift)
bars += [("F", [(None, 4)], 0, 0), ("Bb", [(None, 4)], 0, 0)]
for chords, tune in ((A_CHORDS, A_TUNE), (B_CHORDS, B_TUNE)):
    bars += [(c, m, 0.62, 0) for c, m in zip(chords, tune)]
for chords, tune in ((A_CHORDS, A_TUNE), (B_CHORDS, B_TUNE)):
    bars += [(c, m, 0.42, 12) for c, m in zip(chords, tune)]
bars += [("Bb", [(None, 4)], 0, 0), ("F", [(None, 4)], 0, 0)]

total = len(bars) * BAR
mix = np.zeros(int((total + 3) * SR))


def add(sig: np.ndarray, at: float) -> None:
    i = int(at * SR)
    j = min(len(mix), i + len(sig))
    mix[i:j] += sig[: j - i]


for b, (chord, tune, mel_level, octave) in enumerate(bars):
    start = b * BAR
    bass, tones = CH[chord]
    # gentle broken-chord accompaniment
    for e, step in enumerate(ARP):
        if step == "B":
            note, vel = bass, 0.5
        elif step == "0+":
            note, vel = tones[0] + 12, 0.24
        else:
            note, vel = tones[step], 0.26
        jitter = rng.normal(0, 0.006)
        add(piano(note, BEAT * 0.5, vel * rng.uniform(0.9, 1.05)), start + e * BEAT / 2 + jitter)
    add(pad([bass + 12] + tones, BAR, 0.05), start)
    # melody
    beat = 0.0
    for note, beats in tune:
        if note is not None and mel_level:
            add(piano(note + octave, beats * BEAT, mel_level * rng.uniform(0.93, 1.03)), start + beat * BEAT + rng.normal(0, 0.008))
        beat += beats

# soft room reverb
ir_t = np.arange(int(2.4 * SR)) / SR
ir = rng.normal(0, 1, len(ir_t)) * np.exp(-ir_t / 0.55)
ir = np.convolve(ir, np.ones(12) / 12, mode="same")  # darker tail
ir /= np.sqrt(np.sum(ir**2))
n = 1 << int(np.ceil(np.log2(len(mix) + len(ir))))
wet = np.fft.irfft(np.fft.rfft(mix, n) * np.fft.rfft(ir, n), n)[: len(mix)]
out = mix * 0.82 + wet * 0.32

# end exactly at the last bar, with fades so the loop is seamless
out = out[: int(total * SR)]
fade_in = int(1.2 * SR)
fade_out = int(3.0 * SR)
out[:fade_in] *= np.linspace(0, 1, fade_in) ** 2
out[-fade_out:] *= np.linspace(1, 0, fade_out) ** 2
out *= 0.7 / np.max(np.abs(out))

path = sys.argv[1] if len(sys.argv) > 1 else "gentle-vows.wav"
with wave.open(path, "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((out * 32767).astype("<i2").tobytes())
print(f"{path}: {total:.1f} s")
