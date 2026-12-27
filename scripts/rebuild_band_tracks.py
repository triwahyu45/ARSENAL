#!/usr/bin/env python3
"""rebuild_band_tracks.py — Clean, beat-locked, strictly diatonic MIDI composer
for the 4 original ARSENAL band soundtracks using FluidSynth + CC0 SoundFonts.

Saves editable scores alongside rendered stems in a temp folder and outputs
mastered MP3s (-14 LUFS / <= -1.0 dBTP) directly into docs/audio/.
"""

from __future__ import annotations

import json
import math
import pathlib
import subprocess
import tempfile
import mido
import numpy as np
import soundfile as sf
from scipy import signal as sig

SR = 48000
TPB = 480
CONFIG_PATH = pathlib.Path.home() / "AppData/Local/music-skill/local-config.studio.json"
OUT_AUDIO = pathlib.Path(__file__).resolve().parent.parent / "docs/audio"

# Pure triads & clean diatonic voicings (zero adjacent semitone clashes)
CHORDS = {
    "Dm":  (50, [50, 57, 62, 65]),   # D-A-D-F (open clean power/minor)
    "Bb":  (46, [46, 53, 58, 62]),   # Bb-F-Bb-D
    "F":   (41, [53, 57, 60, 65]),   # F-A-C-F
    "C":   (48, [48, 55, 60, 64]),   # C-G-C-E
    "Am":  (45, [45, 52, 57, 60]),   # A-E-A-C
    "G":   (43, [43, 50, 55, 59]),   # G-D-G-B
    "Em":  (40, [52, 55, 59, 64]),   # E-G-B-E
}

# Power chords (root + fifth + octave — zero clashing thirds under distortion)
POWER = {
    "Dm": (38, [50, 57, 62]),
    "Bb": (46, [46, 53, 58]),
    "F":  (41, [41, 48, 53]),
    "C":  (48, [48, 55, 60]),
    "Am": (45, [45, 52, 57]),
    "G":  (43, [43, 50, 55]),
    "Em": (40, [40, 47, 52]),
}

SCALES = {
    "Dm": {2, 4, 5, 7, 9, 10, 0},
    "C":  {0, 2, 4, 5, 7, 9, 11},
}

SPECS = [
    {
        "id": "arsenal_band",
        "bpm": 120,
        "key": "Dm",
        "bars": 22,
        "prog": ["Dm", "Bb", "F", "C"],
        "bass_bank": "bass_pick",
        "gtr_bank": "fsbs_dist1",
        "gtr_mode": "power",
        "piano_mode": "hero",
        "drum_mode": "anthem",
        "melody_bars": [
            # bar % 4: chord-tone & consonant 9th/6th melody notes (zero minor-2nd clashes!)
            [(0.0, 1.0, 74, 92), (1.0, 0.5, 77, 86), (1.5, 0.5, 79, 84), (2.0, 1.0, 74, 90), (3.0, 1.0, 69, 86)],
            [(0.0, 1.5, 70, 92), (1.5, 0.5, 74, 86), (2.0, 1.0, 77, 94), (3.0, 1.0, 74, 86)],
            [(0.0, 1.0, 72, 92), (1.0, 0.5, 74, 84), (1.5, 0.5, 77, 88), (2.0, 1.5, 81, 96), (3.5, 0.5, 77, 86)],
            [(0.0, 1.0, 76, 92), (1.0, 1.0, 72, 86), (2.0, 1.0, 79, 88), (3.0, 1.0, 72, 84)],
        ],
    },
    {
        "id": "swerve_overdrive",
        "bpm": 128,
        "key": "C",
        "bars": 16,
        "prog": ["Am", "F", "C", "G"],
        "bass_bank": "bass_pick",
        "gtr_bank": "fsbs_dist1",
        "gtr_mode": "power_8th",
        "piano_mode": "stab",
        "drum_mode": "rock",
        "melody_bars": [
            [(0.0, 0.5, 69, 90), (0.5, 0.5, 72, 86), (1.0, 1.0, 76, 94), (2.0, 0.5, 72, 86), (2.5, 0.5, 76, 90), (3.0, 1.0, 79, 96)],
            [(0.0, 1.0, 77, 92), (1.0, 0.5, 72, 84), (1.5, 0.5, 74, 86), (2.0, 1.5, 72, 90), (3.5, 0.5, 69, 82)],
            [(0.0, 0.5, 72, 90), (0.5, 0.5, 76, 88), (1.0, 1.0, 79, 96), (2.0, 1.0, 84, 96), (3.0, 1.0, 79, 88)],
            [(0.0, 1.0, 79, 92), (1.0, 1.0, 74, 88), (2.0, 1.0, 71, 86), (3.0, 1.0, 74, 90)],
        ],
    },
    {
        "id": "sunset_over_code",
        "bpm": 118,
        "key": "C",
        "bars": 16,
        "prog": ["C", "G", "Am", "F"],
        "bass_bank": "bass_finger",
        "gtr_bank": "fsbs_clean",
        "gtr_mode": "arp",
        "piano_mode": "warm",
        "drum_mode": "pop",
        "melody_bars": [
            [(0.0, 1.0, 76, 86), (1.0, 1.0, 79, 88), (2.0, 1.5, 76, 84), (3.5, 0.5, 72, 78)],
            [(0.0, 1.0, 74, 86), (1.0, 1.0, 79, 90), (2.0, 2.0, 71, 82)],
            [(0.0, 1.0, 72, 86), (1.0, 0.5, 76, 84), (1.5, 0.5, 79, 88), (2.0, 1.5, 76, 86), (3.5, 0.5, 72, 78)],
            [(0.0, 1.0, 69, 84), (1.0, 1.0, 72, 88), (2.0, 2.0, 77, 90)],
        ],
    },
    {
        "id": "midnight_workshop",
        "bpm": 86,
        "key": "C",
        "bars": 14,
        "prog": ["F", "G", "Em", "Am"],
        "bass_bank": "bass_finger",
        "gtr_bank": "fsbs_clean",
        "gtr_mode": "chill",
        "piano_mode": "lofi",
        "drum_mode": "pocket",
        "melody_bars": [
            [(0.0, 1.5, 72, 74), (1.5, 0.5, 74, 70), (2.0, 2.0, 69, 72)],
            [(0.0, 1.0, 74, 74), (1.0, 1.0, 71, 70), (2.0, 2.0, 67, 72)],
            [(0.0, 1.5, 71, 74), (1.5, 0.5, 76, 72), (2.0, 2.0, 71, 70)],
            [(0.0, 1.0, 72, 74), (1.0, 1.0, 69, 70), (2.0, 2.0, 64, 68)],
        ],
    },
]


def write_midi(events: list[tuple[float, float, int, int, int]], bpm: int, out_path: pathlib.Path, is_drum: bool = False) -> None:
    """Write beat-quantized (start_beat, dur_beat, note, vel, ch) events into MIDI."""
    mid = mido.MidiFile(ticks_per_beat=TPB)
    tr = mido.MidiTrack()
    mid.tracks.append(tr)
    tr.append(mido.MetaMessage("set_tempo", tempo=mido.bpm2tempo(bpm), time=0))
    ch = 9 if is_drum else 0
    if not is_drum:
        tr.append(mido.Message("program_change", program=0, channel=ch, time=0))
    raw = []
    for start_b, dur_b, note, vel, _ in events:
        t0 = max(0, round(start_b * TPB))
        t1 = max(t0 + 15, round((start_b + dur_b) * TPB))
        raw.append((t0, 1, note, int(max(1, min(118, vel)))))
        raw.append((t1, 0, note, 0))
    # Sort so note_off precedes note_on at identical ticks (zero stuck notes)
    raw.sort(key=lambda x: (x[0], x[1], x[2]))
    last_t = 0
    for tick, kind, note, vel in raw:
        dt = tick - last_t
        last_t = tick
        if kind == 1:
            tr.append(mido.Message("note_on", note=note, velocity=vel, channel=ch, time=dt))
        else:
            tr.append(mido.Message("note_off", note=note, velocity=0, channel=ch, time=dt))
    tr.append(mido.MetaMessage("end_of_track", time=TPB * 2))
    mid.save(str(out_path))


def assert_harmony_clean(spec: dict, pitched_events: list[tuple[float, float, int, int, str]]) -> None:
    """Assert 100% scale membership and zero simultaneous minor-2nd clashes."""
    allowed = SCALES[spec["key"]]
    for st, dur, note, vel, part in pitched_events:
        if note % 12 not in allowed:
            raise ValueError(f"{spec['id']}: off-scale note {note} in {part} at beat {st}")
    # Check simultaneous beat grid (every 0.5 beat) for semitone clashes
    total_beats = spec["bars"] * 4
    b = 0.0
    while b < total_beats:
        active = {n % 12 for st, d, n, _, _ in pitched_events if st <= b < st + d}
        for pc in active:
            if (pc + 1) % 12 in active:
                raise ValueError(f"{spec['id']}: minor-2nd clash pcs {pc} & {(pc+1)%12} at beat {b}")
        b += 0.5


def build_track_events(spec: dict):
    bars = spec["bars"]
    prog = spec["prog"]
    bass_ev, gtr_ev, piano_ev, drum_ev = [], [], [], []
    kick_beats = []

    for bar in range(bars):
        b0 = bar * 4.0
        cname = prog[bar % len(prog)]
        root_b, chord_notes = CHORDS[cname]
        _, pwr_notes = POWER[cname]
        is_intro = bar < 2
        is_last = bar == bars - 1
        is_chorus = (4 <= bar < 12) or (bar >= 12 and not is_last)

        # Final cadence rings cleanly on beat 0
        if is_last:
            bass_ev.append((b0, 3.8, root_b, 88, "bass"))
            for n in chord_notes:
                piano_ev.append((b0, 3.8, n, 76, "piano"))
            for n in pwr_notes:
                gtr_ev.append((b0, 3.8, n, 78, "gtr"))
            drum_ev.append((b0, 0.4, 36, 102, "drum"))
            drum_ev.append((b0, 1.5, 49, 78, "drum"))
            kick_beats.append(b0)
            continue

        # Bass: locked on root & fifth strictly on beat grid
        if not is_intro:
            if spec["drum_mode"] in ("anthem", "rock"):
                for step in range(8):
                    n = root_b if step not in (6, 7) else root_b + 7
                    if n % 12 not in SCALES[spec["key"]]:
                        n = root_b
                    vel = 96 if step % 2 == 0 else 80
                    bass_ev.append((b0 + step * 0.5, 0.46, n, vel, "bass"))
            elif spec["drum_mode"] == "pop":
                bass_ev.append((b0, 1.4, root_b, 92, "bass"))
                bass_ev.append((b0 + 1.5, 0.45, root_b, 78, "bass"))
                bass_ev.append((b0 + 2.0, 1.4, root_b, 90, "bass"))
                bass_ev.append((b0 + 3.5, 0.45, root_b, 76, "bass"))
            else:  # pocket lo-fi
                bass_ev.append((b0, 1.9, root_b, 86, "bass"))
                bass_ev.append((b0 + 2.5, 1.3, root_b, 78, "bass"))

        # Guitar
        if spec["gtr_mode"] == "power":
            if is_chorus:
                for bt in (0.0, 2.0):
                    for n in pwr_notes:
                        gtr_ev.append((b0 + bt, 1.85, n, 82, "gtr"))
            elif bar >= 2:
                for n in pwr_notes:
                    gtr_ev.append((b0, 3.8, n, 68, "gtr"))
        elif spec["gtr_mode"] == "power_8th":
            for step in range(8):
                vel = 84 if step in (0, 2, 4, 6) else 66
                for n in pwr_notes[:2]:
                    gtr_ev.append((b0 + step * 0.5, 0.42, n, vel, "gtr"))
        elif spec["gtr_mode"] == "arp":
            pattern = [0, 1, 2, 3, 2, 1, 2, 3]
            for step, ci in enumerate(pattern):
                n = chord_notes[ci]
                vel = 78 if step % 2 == 0 else 64
                gtr_ev.append((b0 + step * 0.5, 0.48, n, vel, "gtr"))
        else:  # chill clean plucks
            for bt, ci in ((0.0, 0), (1.0, 2), (2.0, 1), (3.0, 3)):
                gtr_ev.append((b0 + bt, 0.9, chord_notes[ci], 68, "gtr"))

        # Piano chords + melody hook
        if spec["piano_mode"] in ("hero", "warm", "lofi"):
            for n in chord_notes:
                piano_ev.append((b0, 3.85, n, 60 if is_chorus else 54, "piano"))
        elif spec["piano_mode"] == "stab":
            for bt in (0.0, 1.5, 2.0, 3.0):
                for n in chord_notes[1:]:
                    piano_ev.append((b0 + bt, 0.42, n, 72, "piano"))

        # Add clean melody starting bar 2 (or bar 4 for anthem build)
        mel_start = 4 if spec["id"] == "arsenal_band" else 2
        if bar >= mel_start:
            for bt, dur, n, vel in spec["melody_bars"][bar % 4]:
                piano_ev.append((b0 + bt, dur * 0.94, n, vel, "melody"))

        # Drums (0.0 ms tight GM kit)
        if spec["drum_mode"] == "anthem":
            kicks = (0.0, 2.0) if is_intro else (0.0, 1.5, 2.0)
            for k in kicks:
                drum_ev.append((b0 + k, 0.25, 36, 102 if k in (0.0, 2.0) else 86, "drum"))
                kick_beats.append(b0 + k)
            if not is_intro:
                for sn in (1.0, 3.0):
                    drum_ev.append((b0 + sn, 0.25, 38, 96, "drum"))
                for step in range(8):
                    drum_ev.append((b0 + step * 0.5, 0.2, 42, 74 if step % 2 == 0 else 56, "drum"))
            if bar % 4 == 0 and bar > 0:
                drum_ev.append((b0, 1.0, 49, 72, "drum"))
        elif spec["drum_mode"] == "rock":
            for k in (0.0, 2.0, 2.5):
                drum_ev.append((b0 + k, 0.25, 36, 104 if k in (0.0, 2.0) else 86, "drum"))
                kick_beats.append(b0 + k)
            for sn in (1.0, 3.0):
                drum_ev.append((b0 + sn, 0.25, 38, 98, "drum"))
            for step in range(8):
                drum_ev.append((b0 + step * 0.5, 0.2, 42, 76 if step % 2 == 0 else 58, "drum"))
            if bar % 4 == 0:
                drum_ev.append((b0, 0.9, 49, 70, "drum"))
        elif spec["drum_mode"] == "pop":
            for k in (0.0, 2.0):
                drum_ev.append((b0 + k, 0.25, 36, 98, "drum"))
                kick_beats.append(b0 + k)
            if not is_intro:
                for sn in (1.0, 3.0):
                    drum_ev.append((b0 + sn, 0.25, 38, 88, "drum"))
            for step in range(8):
                drum_ev.append((b0 + step * 0.5, 0.2, 42, 68 if step % 2 == 0 else 52, "drum"))
        else:  # pocket lo-fi (crisp strong downbeats for clear pulse!)
            for k in (0.0, 2.0):
                drum_ev.append((b0 + k, 0.25, 36, 96, "drum"))
                kick_beats.append(b0 + k)
            for sn in (1.0, 3.0):
                drum_ev.append((b0 + sn, 0.25, 38, 84, "drum"))
            for step in range(8):
                drum_ev.append((b0 + step * 0.5, 0.2, 42, 62 if step % 2 == 0 else 46, "drum"))

    assert_harmony_clean(spec, bass_ev + gtr_ev + piano_ev)
    return bass_ev, gtr_ev, piano_ev, drum_ev, kick_beats


def render_stem(fs_bin: str, sf2_path: str, mid_path: pathlib.Path, wav_path: pathlib.Path, gain: float = 0.65) -> np.ndarray:
    cmd = [fs_bin, "-ni", "-q", "-g", str(gain), "-r", str(SR), "-O", "float", "-F", str(wav_path), sf2_path, str(mid_path)]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0 or not wav_path.exists():
        raise RuntimeError(f"FluidSynth failed on {mid_path.name}: {r.stderr[:200]}")
    data, _ = sf.read(str(wav_path), dtype="float32", always_2d=True)
    return data


def apply_sos(x: np.ndarray, sos: np.ndarray) -> np.ndarray:
    return sig.sosfiltfilt(sos, x, axis=0).astype(np.float32)


def peaking_eq(x: np.ndarray, f0: float, gain_db: float, q: float = 1.2) -> np.ndarray:
    A = 10 ** (gain_db / 40.0)
    w0 = 2 * math.pi * f0 / SR
    alpha = math.sin(w0) / (2 * q)
    b0 = 1 + alpha * A
    b1 = -2 * math.cos(w0)
    b2 = 1 - alpha * A
    a0 = 1 + alpha / A
    a1 = -2 * math.cos(w0)
    a2 = 1 - alpha / A
    sos = np.array([[b0 / a0, b1 / a0, b2 / a0, 1.0, a1 / a0, a2 / a0]])
    return apply_sos(x, sos)


def mono_below(x: np.ndarray, cutoff_hz: float = 120.0) -> np.ndarray:
    sos_lp = sig.butter(2, cutoff_hz, btype="lowpass", fs=SR, output="sos")
    low = apply_sos(x, sos_lp)
    high = x - low
    low_m = low.mean(axis=1, keepdims=True)
    return (np.repeat(low_m, 2, axis=1) + high).astype(np.float32)


def mix_track(spec: dict, cfg: dict, workdir: pathlib.Path) -> pathlib.Path:
    fs_bin = cfg["fluidsynth"]["path"]
    sfs = cfg["soundfonts"]
    bass_ev, gtr_ev, piano_ev, drum_ev, kick_beats = build_track_events(spec)

    m_bass = workdir / f"{spec['id']}_bass.mid"
    m_gtr = workdir / f"{spec['id']}_gtr.mid"
    m_piano = workdir / f"{spec['id']}_piano.mid"
    m_drum = workdir / f"{spec['id']}_drum.mid"
    write_midi(bass_ev, spec["bpm"], m_bass)
    write_midi(gtr_ev, spec["bpm"], m_gtr)
    write_midi(piano_ev, spec["bpm"], m_piano)
    write_midi(drum_ev, spec["bpm"], m_drum, is_drum=True)

    s_bass = render_stem(fs_bin, sfs[spec["bass_bank"]]["path"], m_bass, workdir / f"{spec['id']}_bass.wav", 0.72)
    s_gtr = render_stem(fs_bin, sfs[spec["gtr_bank"]]["path"], m_gtr, workdir / f"{spec['id']}_gtr.wav", 0.58)
    s_piano = render_stem(fs_bin, sfs["piano_osiris"]["path"], m_piano, workdir / f"{spec['id']}_piano.wav", 0.65)
    s_drum = render_stem(fs_bin, sfs["rusty"]["path"], m_drum, workdir / f"{spec['id']}_drum.wav", 0.72)

    # Trim to exact song length + 1.8s natural tail
    beat_sec = 60.0 / spec["bpm"]
    target_len = int((spec["bars"] * 4 * beat_sec + 1.6) * SR)

    def pad_trim(a: np.ndarray) -> np.ndarray:
        if len(a) >= target_len:
            return a[:target_len].copy()
        out = np.zeros((target_len, 2), dtype=np.float32)
        out[:len(a)] = a
        return out

    bass = pad_trim(s_bass)
    gtr = pad_trim(s_gtr)
    piano = pad_trim(s_piano)
    drum = pad_trim(s_drum)

    # Stem EQ / Anti-Hiss Cab / Mono Sub (per SONIC §6 rules)
    bass = apply_sos(bass, sig.butter(2, [34, 1350], btype="bandpass", fs=SR, output="sos"))
    bass = peaking_eq(bass, 85, 3.5, 1.1)
    bass = mono_below(bass, 120.0)

    # Kick-to-bass sidechain duck (-3.5 dB on every kick beat)
    sc = np.ones(target_len, dtype=np.float32)
    att = int(0.005 * SR)
    rel = int(0.11 * SR)
    dip = 10 ** (-3.5 / 20.0)
    for kb in kick_beats:
        idx0 = int(kb * beat_sec * SR)
        if 0 <= idx0 < target_len:
            a_end = min(target_len, idx0 + att)
            sc[idx0:a_end] = np.minimum(sc[idx0:a_end], np.linspace(1.0, dip, a_end - idx0))
            r_end = min(target_len, a_end + rel)
            sc[a_end:r_end] = np.minimum(sc[a_end:r_end], np.linspace(dip, 1.0, r_end - a_end))
    bass *= sc[:, None]

    if "dist" in spec["gtr_bank"]:
        gtr = apply_sos(gtr, sig.butter(2, 95, btype="highpass", fs=SR, output="sos"))
        gtr = peaking_eq(gtr, 175, 3.5, 1.1)
        gtr = peaking_eq(gtr, 2750, -4.0, 1.2)
        gtr = apply_sos(gtr, sig.butter(2, 2950, btype="lowpass", fs=SR, output="sos"))
        gtr = apply_sos(gtr, sig.butter(2, 3350, btype="lowpass", fs=SR, output="sos"))
    else:
        gtr = apply_sos(gtr, sig.butter(2, [105, 4800], btype="bandpass", fs=SR, output="sos"))

    piano = apply_sos(piano, sig.butter(2, [95, 5200], btype="bandpass", fs=SR, output="sos"))

    drum = apply_sos(drum, sig.butter(2, 30, btype="highpass", fs=SR, output="sos"))
    drum = peaking_eq(drum, 68, 4.5, 1.1)
    drum = peaking_eq(drum, 4200, -5.5, 1.0)
    drum = apply_sos(drum, sig.butter(2, 7800, btype="lowpass", fs=SR, output="sos"))

    # Clean level balance (RMS-matched musical hierarchy)
    def norm_rms(x: np.ndarray, target_db: float) -> np.ndarray:
        cur = float(np.sqrt(np.mean(x ** 2) + 1e-12))
        tgt = 10 ** (target_db / 20.0)
        return (x * (tgt / cur)).astype(np.float32)

    mix = (
        norm_rms(drum, -16.5)
        + norm_rms(bass, -17.5)
        + norm_rms(piano, -15.5)
        + norm_rms(gtr, -18.5 if "dist" in spec["gtr_bank"] else -17.8)
    )

    # Smooth fade-in (25 ms) & tail fade-out (600 ms)
    fi = int(0.025 * SR)
    fo = int(0.600 * SR)
    mix[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    mix[-fo:] *= np.linspace(1.0, 0.0, fo)[:, None]
    peak = float(np.max(np.abs(mix)))
    if peak > 0.92:
        mix *= (0.92 / peak)

    raw_wav = workdir / f"{spec['id']}_mix_raw.wav"
    sf.write(str(raw_wav), mix, SR, subtype="FLOAT")

    # Two-pass loudnorm to -14.0 LUFS / -1.0 dBTP
    out_mp3 = OUT_AUDIO / f"{spec['id']}.mp3"
    p1 = subprocess.run(
        ["ffmpeg", "-nostats", "-hide_banner", "-i", str(raw_wav),
         "-af", "loudnorm=I=-14.0:TP=-1.0:LRA=9.0:print_format=json", "-f", "null", "-"],
        capture_output=True, text=True
    )
    js_txt = p1.stderr[p1.stderr.rfind("{"):p1.stderr.rfind("}") + 1]
    stats = json.loads(js_txt)
    ln = (
        f"loudnorm=I=-14.0:TP=-1.0:LRA=9.0:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true"
    )
    p2 = subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-y", "-i", str(raw_wav),
         "-af", ln, "-ar", "44100", "-b:a", "128k", str(out_mp3)],
        capture_output=True, text=True
    )
    if p2.returncode != 0:
        raise RuntimeError(f"FFmpeg encode failed for {spec['id']}: {p2.stderr}")
    return out_mp3


def main() -> None:
    cfg = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
    with tempfile.TemporaryDirectory(prefix="arsenal_band_") as td:
        wd = pathlib.Path(td)
        for spec in SPECS:
            out_mp3 = mix_track(spec, cfg, wd)
            print(f"RENDERED {spec['id']:18s} {spec['bpm']}BPM {spec['key']} -> {out_mp3.name} ({out_mp3.stat().st_size//1024} KB)")


if __name__ == "__main__":
    main()
