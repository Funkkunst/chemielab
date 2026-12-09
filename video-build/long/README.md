# ChemieLab – Lernfilme (HyperFrames)

Fünf lange Lernfilme (ca. 4 Minuten) plus neun Prüfungstrainings (2–3 Minuten) für Klasse 9 (G9).

## Pipeline

```
data/films/*.mjs        Drehbücher: Szenen, Layout, Artwork, Sprechertext
scripts/tts.mjs         ElevenLabs-Sprecher + synthetische Musik + Whoosh
scripts/build.mjs       erzeugt projects/<id>/index.html aus den Drehbüchern
scripts/export-site.mjs schreibt ../../assets/js/long-videos.js
projects/<id>/          vollständiges HyperFrames-Projekt (Render-Quelle)
```

## Rendern

```bash
cd projects/atombau
npx --yes hyperframes@0.10.25 render --quality standard --crf 21 --max-bitrate 4M -o ../../../../assets/videos/atombau.mp4 .
```

Poster:

```bash
ffmpeg -ss 45 -i assets/videos/atombau.mp4 -frames:v 1 -q:v 3 assets/videos/atombau.jpg
```

## Aufbau einer Szene

Jede Szene hat eine `theme` (cream/ink/lime/violet/coral/blue), einen `type`
(hero, statement, diagram, cards, split, formula, table, example, steps,
recap, outro) und optional `art` (atom, pse, isotopes, chlorine, transfer,
lattice, molecule, metal, redox, ph, energy, cell, electrolysis, carbon,
alkene, alcohol). Der Builder rendert daraus HTML und eine GSAP-Timeline mit
Reveal-, Pop-, Draw- und Float-Animationen.

## Musik

Die Filme nutzen Bossa-Nova-Tracks von Kevin MacLeod (incompetech.com),
CC BY 4.0: „Bossa Antigua“ (nur Folge 01), „BossaBossa“ und „Casa Bossa Nova“.
Die Dateien liegen in `assets/` und werden in `build.mjs` je Film als
Bett-Track unter die Stimme gemischt.

Die Sprechertexte stehen in `narr`; die Szenendauer wird nach der TTS-Erzeugung
aus der MP3-Länge berechnet.
