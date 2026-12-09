import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { films } from "../data/index.mjs";
import { trackForFilm } from "../data/music.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LONG = path.resolve(HERE, "..");
const ROOT = path.resolve(LONG, "..", "..");
const PROJECTS = path.join(LONG, "projects");

function stripHTML(s) {
  return String(s || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}
function fmt(sec) {
  const s = Math.round(sec);
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}

const out = films.map((film) => {
  const timings = JSON.parse(fs.readFileSync(path.join(PROJECTS, film.id, "timings.json"), "utf8"));
  const chapters = film.scenes.map((scene, i) => {
    const t = timings.timings[i];
    const title = stripHTML(scene.titleLines ? scene.titleLines.join(" – ") : scene.title || "");
    return {
      t: Number(t.start.toFixed(2)),
      label: scene.section ? scene.section : "Kapitel " + (i + 1),
      title: title || scene.section || "Kapitel " + (i + 1),
      text: scene.narr
    };
  });
  return {
    id: film.id,
    series: film.series || "long",
    episode: film.episode,
    episodeLabel: film.episodeLabel || null,
    title: film.title,
    subtitle: film.subtitle,
    description: film.scenes[0].narr,
    src: "assets/videos/" + film.id + ".mp4",
    poster: "assets/videos/" + film.id + ".jpg",
    duration: timings.total,
    durationLabel: fmt(timings.total),
    accent: film.accent,
    topic: film.topic,
    music: trackForFilm(film.id).title,
    chapters
  };
});

const long = out.filter(function (v) { return v.series === "long"; });
const deep = out.filter(function (v) { return v.series === "deep"; });

const file = path.join(ROOT, "assets", "js", "long-videos.js");
fs.writeFileSync(file, "/* Automatisch aus den HyperFrames-Projekten erzeugt. */\nwindow.LONG_VIDEOS = " + JSON.stringify(long, null, 2) + ";\nwindow.DEEP_VIDEOS = " + JSON.stringify(deep, null, 2) + ";\n");
console.log("wrote", file, "lang:", long.length, "deep:", deep.length, out.map((v) => v.id + " " + v.durationLabel).join(", "));
