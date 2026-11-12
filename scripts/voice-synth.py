"""Realistic demo voices: Kokoro (Apache-2.0) where it has the language, Piper otherwise,
mixed over a faint call-centre ambience. Usage: python3 synth2.py ambience|personas|calls"""
import json, os, sys, wave, subprocess, random
import numpy as np, soundfile as sf
SR = 24000
d = json.load(open('script2.json'))
OUT = os.path.expanduser('~/mnt/adeptgic/public/media/voice')
_k, _p = None, {}
def kokoro():
    global _k
    if _k is None:
        from kokoro_onnx import Kokoro
        _k = Kokoro('kokoro-v1.0.onnx', 'voices-v1.0.bin')
    return _k
def resample(x, sr):
    if sr == SR: return x
    n = int(len(x) * SR / sr); return np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x).astype(np.float32)
def tts(key, text):
    eng, name, opt = d['voices'][key]
    if eng == 'kokoro':
        s, sr = kokoro().create(text, voice=name, speed=0.97, lang=opt)
        return resample(np.asarray(s, np.float32), sr)
    from piper import PiperVoice, SynthesisConfig
    if name not in _p: _p[name] = PiperVoice.load(f'models/{name}.onnx')
    tmp = f'tmp-{key}.wav'
    with wave.open(tmp, 'wb') as w:
        _p[name].synthesize_wav(text, w, syn_config=SynthesisConfig(speaker_id=opt, length_scale=1.02, noise_scale=0.55, noise_w_scale=0.75))
    x, sr = sf.read(tmp, dtype='float32'); return resample(x, sr)
def norm(x, peak=0.9): return x * (peak / (np.abs(x).max() + 1e-9))

def make_ambience():
    """45 s of distant office murmur: background voices, muffled and reverberant, plus soft room tone."""
    random.seed(7)
    lines = ["Thanks for calling, how can I help you today?", "Let me check that order for you, one moment please.",
             "Sure, I can update the address on the account.", "Could you confirm the last four digits for me?",
             "I've raised a ticket and you'll get an email shortly.", "No problem at all, have a great afternoon.",
             "I'm just pulling up your account details now.", "That should be resolved within the next hour."]
    voices = ['af_sky', 'am_eric', 'af_nicole', 'am_liam', 'af_sarah', 'am_onyx']
    L = SR * 45; bed = np.zeros(L, np.float32)
    for i in range(22):
        s, sr = kokoro().create(random.choice(lines), voice=random.choice(voices), speed=random.uniform(0.95, 1.08), lang='en-us')
        s = resample(np.asarray(s, np.float32), sr) * random.uniform(0.25, 0.6)
        at = random.randint(0, L - len(s) - 1); bed[at:at + len(s)] += s
    sf.write('amb-raw.wav', bed, SR)
    # muffle (lowpass), add room reverb, and lay soft pink-ish room tone under it
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'amb-raw.wav',
                    '-f', 'lavfi', '-i', f'anoisesrc=color=pink:amplitude=0.02:sample_rate={SR}:duration=45',
                    '-filter_complex', '[0:a]lowpass=f=1300,highpass=f=180,aecho=0.8:0.6:60|110:0.35|0.25,volume=0.6[m];[1:a]lowpass=f=3000,volume=0.5[n];[m][n]amix=inputs=2:weights=1 1:normalize=0[out]',
                    '-map', '[out]', '-ar', str(SR), '-ac', '1', 'ambience.wav'], check=True)
    print('ambience ready')

AMB = None
def under(speech, lead=0.45, tail=0.6):
    """Place speech over the ambience, about 25 dB below, with short fades."""
    global AMB
    if AMB is None: AMB, _ = sf.read('ambience.wav', dtype='float32')
    speech = norm(speech, 0.9)
    n = len(speech) + int((lead + tail) * SR)
    off = random.randint(0, len(AMB) - n - 1); amb = AMB[off:off + n].copy()
    # scale ambience so its RMS sits 25 dB under the speech RMS
    rs = np.sqrt((speech[np.abs(speech) > 0.02] ** 2).mean()); ra = np.sqrt((amb ** 2).mean()) + 1e-9
    amb *= (rs * 10 ** (-25 / 20)) / ra
    f = int(0.3 * SR); env = np.ones(n, np.float32); env[:f] = np.linspace(0, 1, f); env[-f:] = np.linspace(1, 0, f)
    out = amb * env; s0 = int(lead * SR); out[s0:s0 + len(speech)] += speech
    return out, lead
def to_mp3(x, dst):
    sf.write('tmp-mix.wav', x, SR)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'tmp-mix.wav', '-af', 'loudnorm=I=-17:TP=-1.5', '-ar', '24000', '-ac', '1', '-b:a', '56k', dst], check=True)

which = sys.argv[1]
if which == 'ambience': make_ambience()
manifest = {}
if which == 'personas':
    random.seed(1); manifest = {'personas': {}}
    for p, langs in d['personas'].items():
        manifest['personas'][p] = {}
        for lang, text in langs.items():
            x, lead = under(tts(f'{lang}-{p}', text)); to_mp3(x, f'{OUT}/{p}-{lang}.mp3')
            manifest['personas'][p][lang] = {'src': f'/media/voice/{p}-{lang}.mp3', 'duration': round(len(x) / SR, 2), 'text': text}
            print(p, lang, round(len(x) / SR, 1), flush=True)
if which == 'calls':
    random.seed(2); manifest = {'calls': {}}
    for lang, lines in d['call']['lines'].items():
        a, c = d['call']['voices'][lang]; parts, timing, t = [], [], 0.0
        for i, text in enumerate(lines):
            s = norm(tts(a if i % 2 == 0 else c, text), 0.9 if i % 2 == 0 else 0.75)  # customer a touch quieter, like the far end of a call
            timing.append({'who': 'agent' if i % 2 == 0 else 'customer', 'text': text, 'start': t, 'end': t + len(s) / SR})
            parts.append(s); gap = random.uniform(0.35, 0.6); parts.append(np.zeros(int(gap * SR), np.float32)); t += len(s) / SR + gap
        x, lead = under(np.concatenate(parts[:-1]), lead=0.5, tail=0.8)
        for l in timing: l['start'] = round(l['start'] + lead, 2); l['end'] = round(l['end'] + lead, 2)
        to_mp3(x, f'{OUT}/call-{lang}.mp3')
        manifest['calls'][lang] = {'src': f'/media/voice/call-{lang}.mp3', 'duration': round(len(x) / SR, 2), 'lines': timing}
        print('call', lang, round(len(x) / SR, 1), flush=True)
if manifest: json.dump(manifest, open(f'manifest2-{which}.json', 'w'), ensure_ascii=False, indent=1)
