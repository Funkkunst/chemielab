import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { films } from "../data/index.mjs";
import { trackForFilm } from "../data/music.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LONG = path.resolve(HERE, "..");
const ROOT = path.resolve(LONG, "..", "..");
const BUILD = path.join(LONG, "build");
const PROJECTS = path.join(LONG, "projects");
const OUT = path.join(ROOT, "assets", "videos");
const TMP = path.join(BUILD, "remix");

fs.mkdirSync(TMP, { recursive: true });

for (const film of films) {
  const track = trackForFilm(film.id);
  const MUSIC = path.join(LONG, "assets", track.file);
  const MUSIC_VOLUME = track.mix;
  const timings = JSON.parse(fs.readFileSync(path.join(PROJECTS, film.id, "timings.json"), "utf8"));
  const video = path.join(OUT, film.id + ".mp4");
  if (!fs.existsSync(video)) throw new Error("missing video " + video);
  const total = timings.total;

  const inputs = ["-y", "-stream_loop", "-1", "-i", MUSIC];
  const filters = [];
  const mixInputs = [];

  filters.push(`[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,atrim=0:${total.toFixed(3)},volume=${MUSIC_VOLUME},afade=t=in:st=0:d=2,afade=t=out:st=${(total - 3).toFixed(3)}:d=3[m]`);
  mixInputs.push("[m]");

  timings.timings.forEach((t, i) => {
    const voice = path.join(BUILD, "audio", film.id, t.id + ".mp3");
    if (!fs.existsSync(voice)) throw new Error("missing voice " + voice);
    inputs.push("-i", voice);
    const k = i + 1;
    const delay = Math.round(t.audioStart * 1000);
    filters.push(`[${k}:a]aresample=48000,pan=stereo|c0=c0|c1=c0,adelay=${delay}|${delay},volume=0.9[v${i}]`);
    mixInputs.push(`[v${i}]`);
  });

  filters.push(`${mixInputs.join("")}amix=inputs=${mixInputs.length}:normalize=0:duration=longest,alimiter=limit=0.95,volume=0.86,atrim=0:${total.toFixed(3)}[mix]`);

  const audioOut = path.join(TMP, film.id + ".m4a");
  execFileSync("ffmpeg", [
    ...inputs,
    "-filter_complex", filters.join(";"),
    "-map", "[mix]",
    "-t", total.toFixed(3),
    "-c:a", "aac", "-b:a", "192k",
    "-ar", "48000",
    audioOut
  ], { stdio: "inherit" });

  const tmpVideo = path.join(TMP, film.id + ".mp4");
  execFileSync("ffmpeg", [
    "-y",
    "-i", video,
    "-i", audioOut,
    "-map", "0:v:0", "-map", "1:a:0",
    "-c:v", "copy", "-c:a", "copy",
    "-shortest",
    "-movflags", "+faststart",
    tmpVideo
  ], { stdio: "inherit" });

  fs.copyFileSync(tmpVideo, video);
  console.log("remixed", film.id, "music", path.basename(MUSIC), "total", total.toFixed(3));
}
