import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { films } from "../data/index.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LONG = path.resolve(HERE, "..");
const BUILD = path.join(LONG, "build");
const ENV_PATH = path.resolve(LONG, "..", "..", "..", "Film", ".env");
const VOICE_ID = "60UU378MZ8YbeLyaF7TI";

function readEnv(file) {
  const out = {};
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)$/);
    if (m) out[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
  }
  return out;
}

const key = readEnv(ENV_PATH).ELEVENLABS_API_KEY;
if (!key) throw new Error("ELEVENLABS_API_KEY fehlt in " + ENV_PATH);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function tts(text, out) {
  if (fs.existsSync(out) && fs.statSync(out).size > 4000) return;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch("https://api.elevenlabs.io/v1/text-to-speech/" + VOICE_ID + "?output_format=mp3_44100_128", {
        method: "POST",
        headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
        body: JSON.stringify({
          text,
          model_id: "eleven_multilingual_v2",
          voice_settings: { stability: 0.42, similarity_boost: 0.8, style: 0.15, use_speaker_boost: true }
        })
      });
      if (res.status === 429) { await sleep(4000 * attempt); continue; }
      if (!res.ok) throw new Error(res.status + " " + (await res.text()).slice(0, 200));
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(out, buf);
      console.log("  voice", path.basename(out), (buf.length / 1024).toFixed(0) + " KB");
      return;
    } catch (err) {
      if (attempt === 4) throw err;
      console.log("  retry", path.basename(out), String(err).slice(0, 120));
      await sleep(1500 * attempt);
    }
  }
}

function duration(file) {
  const out = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file], { encoding: "utf8" });
  return Math.round(parseFloat(out.trim()) * 1000) / 1000;
}

/* ---------- Ambient music bed (synthesized locally) ---------- */

function synthBed(file, seconds = 32) {
  if (fs.existsSync(file) && fs.statSync(file).size > 100000) return;
  const sr = 22050;
  const n = Math.floor(sr * seconds);
  const chords = [
    [110.0, 130.81, 164.81, 220.0],
    [87.31, 110.0, 130.81, 174.61],
    [130.81, 164.81, 196.0, 261.63],
    [98.0, 123.47, 146.83, 196.0]
  ];
  const data = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const chordIndex = Math.floor(t / 8) % 4;
    const chord = chords[chordIndex];
    const local = t % 8;
    const env = Math.min(1, local / 1.2) * Math.min(1, (8 - local) / 1.6);
    let v = 0;
    chord.forEach((f, k) => {
      v += Math.sin(2 * Math.PI * f * t + k) * 0.22;
      v += Math.sin(2 * Math.PI * f * 2 * t) * 0.035;
      v += Math.sin(2 * Math.PI * f * 0.5 * t) * 0.05;
    });
    v *= env * 0.2;
    const arpIndex = Math.floor(t / 2) % 4;
    const arpFreq = chords[chordIndex][arpIndex] * 4;
    const arpPhase = t % 2;
    const arp = Math.sin(2 * Math.PI * arpFreq * t) * Math.exp(-arpPhase * 3.2) * 0.035;
    data[i] = v + arp;
  }
  // normalize to about -18 dBFS
  let peak = 0;
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(data[i]));
  const gain = peak > 0 ? 0.12 / peak : 1;
  const buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVE", 8);
  buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const s = Math.max(-1, Math.min(1, data[i] * gain));
    buf.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  fs.writeFileSync(file, buf);
  console.log("  music bed written");
}

function makeWhoosh(file) {
  if (fs.existsSync(file) && fs.statSync(file).size > 1000) return;
  execFileSync("ffmpeg", ["-y", "-f", "lavfi", "-i", "anoisesrc=d=0.7:c=pink:a=0.35", "-af", "highpass=f=220,lowpass=f=5200,afade=t=in:st=0:d=0.06,afade=t=out:st=0.12:d=0.58,volume=0.8", "-b:a", "96k", file], { stdio: "ignore" });
  console.log("  whoosh written");
}

const durations = {};
fs.mkdirSync(BUILD, { recursive: true });
const bedPath = path.join(BUILD, "bed.wav");
const whooshPath = path.join(BUILD, "whoosh.mp3");
synthBed(bedPath);
makeWhoosh(whooshPath);

for (const film of films) {
  console.log("Film", film.id);
  const dir = path.join(BUILD, "audio", film.id);
  fs.mkdirSync(dir, { recursive: true });
  durations[film.id] = {};
  for (const scene of film.scenes) {
    const file = path.join(dir, scene.id + ".mp3");
    await tts(scene.narr, file);
    durations[film.id][scene.id] = duration(file);
    await sleep(180);
  }
  const total = Object.values(durations[film.id]).reduce((a, b) => a + b, 0);
  console.log("  voice total", (total / 60).toFixed(2), "min");
}

fs.writeFileSync(path.join(BUILD, "durations.json"), JSON.stringify(durations, null, 2));
console.log("done");
