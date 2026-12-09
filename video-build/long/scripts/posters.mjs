import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LONG = path.resolve(HERE, "..");
const ROOT = path.resolve(LONG, "..", "..");
const VIDEO = path.join(ROOT, "assets", "videos");

const TIMES = {
  atombau: 45,
  bindung: 62,
  redox: 53,
  saeuren: 69,
  organik: 116,
  "deep-pse": 22,
  "deep-ionen": 35,
  "deep-redox": 70,
  "deep-ph": 55,
  "deep-energie": 40,
  "deep-organik": 40,
  "deep-mol": 40,
  "deep-elektro": 40,
  "deep-salzbildung": 55
};

for (const [id, time] of Object.entries(TIMES)) {
  const mp4 = path.join(VIDEO, id + ".mp4");
  if (!fs.existsSync(mp4)) { console.log("skip", id); continue; }
  execFileSync("ffmpeg", ["-y", "-ss", String(time), "-i", mp4, "-frames:v", "1", "-q:v", "3", path.join(VIDEO, id + ".jpg"), "-loglevel", "error"]);
  console.log("poster", id, time + "s");
}
