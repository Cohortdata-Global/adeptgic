import json, wave, subprocess, os, sys, inspect
from piper import PiperVoice
d = json.load(open('script.json'))
OUT = os.path.expanduser('~/mnt/adeptgic/public/media/voice')
os.makedirs(OUT, exist_ok=True)
cache = {}
def voice(key):
    m, spk = d['voices'][key]
    if m not in cache: cache[m] = PiperVoice.load(f'models/{m}.onnx')
    return cache[m], spk
def synth(key, text, path):
    v, spk = voice(key)
    with wave.open(path, 'wb') as w:
        try:
            from piper import SynthesisConfig
            v.synthesize_wav(text, w, syn_config=SynthesisConfig(speaker_id=spk, length_scale=1.0, noise_scale=0.6, noise_w_scale=0.7))
        except ImportError:
            v.synthesize(text, w, speaker_id=spk)
def dur(path):
    with wave.open(path) as w: return w.getnframes() / w.getframerate()
def mp3(src, dst):
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af','loudnorm=I=-18:TP=-2,aresample=24000','-ac','1','-b:a','48k',dst], check=True)
manifest = {'personas': {}, 'calls': {}}
which = sys.argv[1] if len(sys.argv) > 1 else 'all'
if which in ('all','personas'):
    for p, langs in d['personas'].items():
        manifest['personas'][p] = {}
        for lang, text in langs.items():
            wav = f'tmp-{p}-{lang}.wav'; synth(f'{lang}-{p}', text, wav)
            dst = f'{OUT}/{p}-{lang}.mp3'; mp3(wav, dst)
            manifest['personas'][p][lang] = {'src': f'/media/voice/{p}-{lang}.mp3', 'duration': round(dur(wav), 2), 'text': text}
            print(p, lang, round(dur(wav),1), flush=True)
if which in ('all','calls'):
    for lang, lines in d['call']['lines'].items():
        a, c = d['call']['voices'][lang]
        parts, t, timing = [], 0.3, []
        for i, text in enumerate(lines):
            wav = f'tmp-call-{lang}-{i}.wav'; synth(a if i % 2 == 0 else c, text, wav)
            L = dur(wav); timing.append({'who': 'agent' if i % 2 == 0 else 'customer', 'text': text, 'start': round(t, 2), 'end': round(t + L, 2)})
            parts.append(wav); t += L + 0.45
        # concat with gaps
        inputs, filt = [], []
        for i, p in enumerate(parts):
            inputs += ['-i', p]; filt.append(f'[{i}:a]aresample=24000,apad=pad_dur=0.45[a{i}]')
        filt.append(''.join(f'[a{i}]' for i in range(len(parts))) + f'concat=n={len(parts)}:v=0:a=1,adelay=300|300,loudnorm=I=-18:TP=-2[out]')
        dst = f'{OUT}/call-{lang}.mp3'
        subprocess.run(['ffmpeg','-v','error','-y',*inputs,'-filter_complex',';'.join(filt),'-map','[out]','-ac','1','-b:a','48k',dst], check=True)
        manifest['calls'][lang] = {'src': f'/media/voice/call-{lang}.mp3', 'duration': round(t, 2), 'lines': timing}
        print('call', lang, round(t,1), flush=True)
json.dump(manifest, open(f'manifest-{which}.json','w'), ensure_ascii=False, indent=1)
