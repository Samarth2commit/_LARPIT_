// Makes public/audio/v/*.mp3, src/voices.json (Hinglish) and src/voices-en.json (English) with Sarvam. Skips lines that already exist.
// With --check it needs no key and makes nothing: it only lists the lines that are still silent.
import { SarvamAIClient } from 'sarvamai';
import fs from 'node:fs'; import { createHash } from 'node:crypto'; import { execFileSync } from 'node:child_process';
import { LINES } from '../src/lines.js'; import { EN } from '../src/lang.js';
// Ria: low, slow and close to the microphone, with breath in it. The breath is her own voice turned into a whisper and laid under it. Made from the plain recording, so changing it needs no key.
const WARM = 'asetrate=24000*0.925,aresample=24000,atempo=0.985,asplit[v][b];[b]highpass=f=1100,afftfilt=real=\'hypot(re,im)*cos((random(0)*2-1)*2*3.14)\':imag=\'hypot(re,im)*sin((random(1)*2-1)*2*3.14)\':win_size=512:overlap=0.75,lowpass=f=7500,volume=0.55[air];[v]highpass=f=65,bass=g=5:f=170:w=0.9,equalizer=f=2900:t=q:w=1.1:g=-2.5,treble=g=-2:f=6000,acompressor=threshold=-24dB:ratio=3.5:attack=6:release=180:makeup=2[body];[body][air]amix=inputs=2:normalize=0,aecho=0.9:0.5:22|37:0.09|0.05,loudnorm=I=-16:TP=-1.5';
const WHO = { lalit: ['rahul', 1.12], sam: ['shubh', 1.12], driver: ['kabir', 1.08], mate: ['sumit', .95], ria: ['priya', 1.08, WARM], kabir: ['aditya', 1], mochi: ['anand', 1], barista: ['varun', 1.05], guest1: ['ishita', 1.05], guest2: ['simran', 1.08], guest3: ['kavya', 1.05], guest4: ['shreya', 1] };
if (process.argv.includes('--check')) {
  for (const lang of ['voices', 'voices-en']) { const have = JSON.parse(fs.readFileSync(`src/${lang}.json`)), no = Object.keys(LINES).filter(t => !have[t] || !fs.existsSync(`public/audio/v/${have[t][0]}.mp3`)); console.log(`${lang}: ${Object.keys(LINES).length - no.length} of ${Object.keys(LINES).length} lines have a voice`); no.forEach(t => console.log(`  silent  ${LINES[t][0]}: ${t}`)); }
  const lost = Object.values(LINES).filter(([who]) => !WHO[who]); if (lost.length) console.log('No speaker for', lost); process.exit(0);
}
for (const command of ['ffmpeg', 'ffprobe']) {
  try { execFileSync(command, ['-version'], { stdio: 'ignore' }); }
  catch { console.error(`${command} is required before generating voices.`); process.exit(1); }
}
const key = process.env.SARVAM_API_KEY, client = key && new SarvamAIClient({ apiSubscriptionKey: key, maxRetries: 4 }), dir = 'public/audio/v/', out = { hi: {}, en: {} }; let made = 0, bad = 0, silent = 0;
// English voices read the English text. Words in capitals are for the eye only, so they are not spelled out.
const english = t => (EN[t] ?? t).replace(/\b[A-Z]{3,}\b/g, w => (w === 'GPS' ? w : w.toLowerCase())).replace(/["…]/g, m => (m === '…' ? '... ' : ''));
const todo = Object.entries(LINES).flatMap(([t, [who, spoken]]) => [['hi', t, who, spoken], ['en', t, who, english(t)]]);
fs.mkdirSync(dir, { recursive: true });
await Promise.all([1, 2, 3, 4, 5].map(async () => { for (let l; (l = todo.shift());) {
  const [lang, text, who, spoken] = l, [speaker, pace, effect] = WHO[who], plain = createHash('md5').update((lang === 'en' ? 'en' : '') + speaker + pace + spoken).digest('hex').slice(0, 8), f = `${dir}${plain}.mp3`, id = effect ? createHash('md5').update(plain + effect).digest('hex').slice(0, 8) : plain, g = `${dir}${id}.mp3`;
  try {
    if (!fs.existsSync(g) && !fs.existsSync(f)) {
      if (!client) throw Error('needs SARVAM_API_KEY in .env');
      const r = await client.textToSpeech.convert({ text: spoken, language_code: lang + '-IN', model: 'bulbul:v3', speaker, pace, temperature: .8, output_audio_codec: 'mp3', speech_sample_rate: 24000 });
      fs.writeFileSync(f + '.raw', Buffer.from(r.audios.join(''), 'base64'));   // trim the silence at both ends and even out the loudness
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'mp3', '-i', f + '.raw', '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5', '-ar', '24000', '-ac', '1', '-b:a', '48k', f]); fs.unlinkSync(f + '.raw'); made++;
    }
    if (!fs.existsSync(g)) { execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', f, '-af', effect, '-ar', '24000', '-ac', '1', '-b:a', '48k', g]); made++; }
    out[lang][text] = [id, +(+execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', g])).toFixed(2)];
  } catch (e) { if (!client) { silent++; continue; } bad++; console.log('FAILED', text, e.statusCode || ''); }
} }));
if (silent) console.log(`${silent} lines were never recorded and stay silent: put SARVAM_API_KEY in .env and run this again`);
if (bad) { console.error(`${bad} lines failed. The voice lists were not changed.`); process.exit(1); }
for (const [lang, file] of [['hi', 'voices'], ['en', 'voices-en']]) {
const o = out[lang], sorted = Object.fromEntries(Object.keys(LINES).filter(k => o[k]).map(k => [k, o[k]]));
fs.writeFileSync(`src/${file}.json`, JSON.stringify(sorted, null, 1)); const d = Object.values(sorted).map(v => v[1]);
console.log(`${lang}: ${d.length} lines ready, ${made} new, ${bad} failed. Shortest ${Math.min(...d)}s, longest ${Math.max(...d)}s`);
}
