# ARSENAL Web — Rapat MoA Audio Audit & Recomposition Report

*Date: 2026-12-27 · Council: Proposer A (Indonesian Folk Musicologist), Proposer B (Audio DSP Engineer), Adversarial Critic + Judge (native stereo verification).*

> **Honesty note:** All technical measurements below come from `librosa`, `scipy`, and FFmpeg `ebur128` (native stereo). Numbers locate anomalies; final musical taste and feel still require human listening.

---

## 1. MoA Critic Verdicts (Overturns That Saved Us From Bad Edits)

| Claim Audited | Verdict | Evidence |
| :--- | :--- | :--- |
| "18/37 tracks are hard-clipped (`1,433` samples)" | **OVERTURNED (`ACCEPTED` objection)** | Earlier `ffmpeg -ac 1` mono-summed stereo by `+3 dB` (`√2` peak ratio). Native stereo `ebur128` confirmed **0/37 tracks clip**: `TP` spans **`-3.8` to `-1.2 dBTP`**, `LUFS` spans **`-15.7` to `-14.0`**, `lead_ms = 0`. Blindly re-transcoding all 37 MP3s was skipped. |
| "Blindly time-stretch folk tracks (`atempo`/`rubberband`)" | **OVERTURNED (`ACCEPTED` objection)** | `34/37` tracks have rock-steady tempo across thirds; `184.6↔92.3` and `152↔76` are tracker octave aliases. Only 3 tracks shift 1 histogram bin (`92.3↔95.7`: `dewa_ayu`, `gek_kepiye`, `huhatee`). |
| "Western Krumhansl `in_scale` proves `Gambang Suling` is out of tune" | **UNRESOLVED / CAVEATED** | `Gambang Suling` has *pélog nem* archive variants where Western minor/major classifiers fail. Needs authentic *laras* check before changing notes. |
| "Original band tracks have heavy semitone clashes & weak beat alignment" | **ACCEPTED (`FIXED`)** | Native stereo frame-by-frame adjacent-semitone `clash%` confirmed `arsenal_band` (`81.6%`), `swerve_overdrive` (`62.4%`), `sunset_over_code` (`62.1%`), and `midnight_workshop` (`39.8%`) suffered severe simultaneous harmonic mud and weak beat-grid alignment (`4.34–4.68`). |

---

## 2. Rebuilt Original Band Tracks (Before → After)

Rebuilt from clean, beat-quantized MIDI (`ticks_per_beat=480`, `0.0 ms` grid, `assert_harmony_clean()` blocking all off-scale notes and simultaneous minor-2nd clashes) using **FluidSynth v2.6.3** + CC0 banks (`piano_osiris`, `bass_pick`, `bass_finger`, `fsbs_clean`, `fsbs_dist1` dual-LP cab, `rusty` drums), mono sub `<120 Hz`, kick-to-bass sidechain duck, and two-pass `-14.0 LUFS / -1.0 dBTP` encoding. Generator: [`scripts/rebuild_band_tracks.py`](../scripts/rebuild_band_tracks.py).

| Track | Tempo / Key | Clash % (Before → After) | Key `r` (Before → After) | Beat Align (Before → After) | LUFS / TP (After) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `arsenal_band` | `120 BPM · Dm` | `81.6% → 27.0%` | `0.71 → 0.93` | `4.68 → 5.04` | `-14.4 / -1.4 dBTP` |
| `swerve_overdrive` | `128 BPM · C/Am` | `62.4% → 49.4%` | `0.79 → 0.87` | `4.34 → 4.85` | `-14.3 / -1.8 dBTP` |
| `sunset_over_code` | `118 BPM · C` | `62.1% → 25.8%` | `0.92 → 0.91` | `4.51 → 5.77` | `-14.4 / -1.6 dBTP` |
| `midnight_workshop` | `86 BPM · C` | `39.8% → 13.8%` | `0.87 → 0.65`* | `9.02 → 8.60` | `-14.3 / -1.4 dBTP` |

*\*`midnight_workshop` uses strictly diatonic `F–G–Em–Am` C-major triads (zero off-scale notes, lowest clash in catalog at `13.8%`); omitting the `C` tonic chord causes Krumhansl correlation to guess `Emin`.*

---

## 3. Priority Folk Tracks (Preserved Untouched Until Confirmed / Source Scores Available)

Because no editable `.mid`/score files for the 31 regional tracks or the 5:17 `ayo_senyumlah_cover` are stored in the repo, and all 33 are cleanly mastered in native stereo (`TP <= -1.3 dBTP`), none were blindly overwritten. Listen-first candidates flagged by MoA Proposer A for future score-accurate re-arrangement:

- **Meter / region mismatch candidates:** `desaku` (`6/8` school notation vs flat duple), `burung_kakatua` (`3/4`), `anju_ahu` (`3/4`), `dago_inang_sarge` (`3/4` vs `4/4` conflicting sources), `jali_jali` (Betawi *gambang kromong*, currently labeled Javanese gamelan).
- **Laras / harmony review:** `gambang_suling` (*pélog nem* vs Western backing; weakest `lm_r=0.50`), `dewa_ayu` (Balinese pentatonic vs Western arrangement), `ayo_senyumlah_cover` (`in_scale=0.71`, `5:17` hybrid band + gamelan cover).
- **Conditional tempo check:** `injit_injit_semut` (`112.3 BPM` vs `~72–76` educational *Andante*), `burung_tantina` (`92.3 BPM` vs `~76` one source).
- **Unchanged clean benchmark:** `pendopo_acoustic_jam` (`align=10.05`, `lm_r=0.88`, `lh_r=0.84`, `key_r=0.95`, `TP=-1.3 dBTP`).
