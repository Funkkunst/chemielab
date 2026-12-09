# ChemieLab

Der komplette Chemie-Stoff der **Klasse 9 (G9)** als interaktive Lernseite – kostenlos, ohne Anmeldung, ohne Server.

## Inhalt

- **8 Themen / 23 Lektionen** – Atombau & Periodensystem, chemische Bindung, Redox, Säuren & Basen, Energie, organische Chemie, chemisches Rechnen, Elektrochemie
- **5 gerenderte Lernfilme** (ca. 3–4 Minuten pro Folge) mit Sprecher, Musik, Kapiteln und Transkript
- **9 Prüfungstrainings** (2–3 Minuten) zu PSE, Ionen, Redoxgleichungen, pH, Energie, Organik, Mol, Elektrochemie und Salzbildung
- **8 interaktive 60-Sekunden-Kurzclips** direkt im Browser
- **Periodensystem** mit 29 Elementen, Schalenmodell und Steckbriefen
- **Experimentlabor** mit 8 simulierten Versuchen
- **Training & Klassenarbeit** mit 69 Quizfragen, XP, Kombos und Note
- **Fortschritt** lokal im Browser (localStorage), Abzeichen und Serie

## Struktur

```
index.html
assets/css/style.css
assets/js/data.js           # Themen, Lektionen, Quiz, PSE, Labor, Glossar
assets/js/long-videos.js    # automatisch erzeugte Film-Metadaten + Kapitel
assets/js/app.js            # Router, Quiz-Engine, PSE, Labor, Film-Player
assets/videos/              # gerenderte MP4s + Poster
video-build/long/           # HyperFrames-Projekte, Drehbücher, TTS-Skripte
```

## Lokal ansehen

```bash
node serve.mjs
# http://localhost:5504
```

Der kleine Server unterstützt HTTP-Range-Requests, damit die Lernfilme im Browser
spulen und kapitelweise springen können.

## Videos neu bauen

Voraussetzungen: Node.js, ffmpeg/ffprobe, `ELEVENLABS_API_KEY` in `../Film/.env`.

```bash
cd video-build/long/scripts
node tts.mjs          # Sprecher + Musik (überspringt vorhandene Dateien)
node build.mjs        # erzeugt die HyperFrames-Projekte aus den Drehbüchern
node export-site.mjs  # schreibt assets/js/long-videos.js
```

Rendern (Beispiel):

```bash
cd ../projects/atombau
npx --yes hyperframes@0.10.25 render --quality standard --crf 21 --max-bitrate 4M -o ../../../../assets/videos/atombau.mp4 .
```

## Hinweis

Die Seiten sind statisch und laufen auf GitHub Pages. Der Fortschritt bleibt ausschließlich im Browser der Nutzerin oder des Nutzers.

## Musik

Die Lernfilme verwenden drei Bossa-Nova-Tracks von **Kevin MacLeod** (incompetech.com),
lizenziert unter [Creative Commons BY 4.0](https://creativecommons.org/licenses/by/4.0/):

- „Bossa Antigua“
- „BossaBossa“
- „Casa Bossa Nova“

Die Tracks werden je Folge passend rotiert und als leiser Bett-Track unter die
Sprecherstimme gemischt. „Bossa Antigua“ läuft nur in Folge 01 (Atombau), alle
weiteren Folgen nutzen „BossaBossa“ oder „Casa Bossa Nova“. Die Attribution
steht auf jeder Filmseite.

## Unterseiten für Google

Jedes Thema, jede Lektion und jeder Film hat zusätzlich eine eigene Seite (z. B. `/redox/`,
`/redox/oxidationszahlen/`, `/film/deep-redox/`), damit Suchmaschinen sie einzeln finden.
Die Seiten enthalten den fertig gerenderten Inhalt und starten dann die normale App.

**Nach jeder Änderung an Inhalten oder an `index.html` neu erzeugen:**

```bash
node tools/seiten.mjs
```

Das Skript aktualisiert auch `sitemap.xml` und die Themenleiste im Footer.

### Arbeitsblätter

Zu jedem Thema gibt es unter `/arbeitsblaetter/` ein Arbeitsblatt mit Lösungen – als Seite zum
Drucken (Lösungen einblendbar) und als zwei PDFs (Aufgaben, Lösungen). Die Aufgaben stammen aus
`assets/js/data.js`. Nach Änderungen an den Inhalten neu erzeugen:

```bash
node tools/arbeitsblaetter.mjs            # braucht Edge oder Chrome für die PDFs
node tools/arbeitsblaetter.mjs --ohne-pdf # nur die HTML-Seiten
```

Das Skript ergänzt die Blätter in `sitemap.xml`; `seiten.mjs` lässt diese Einträge stehen.
