export default {
  id: "deep-ph",
  series: "deep",
  episode: 4,
  title: "pH-Wert & Neutralisation",
  subtitle: "Die logarithmische Skala und der Weg zu Salz und Wasser.",
  duration: "ca. 2:05",
  accent: "#6d4df6",
  topic: "saeuren-basen",
  scenes: [
    {
      id: "s1", theme: "ink", type: "hero", section: "Einstieg",
      kicker: "CHEMIELAB · PRÜFUNGSTRAINING 04",
      titleLines: ["pH-Wert", "<em>und Neutralisation.</em>"],
      sub: "Warum pH 2 zehnmal saurer ist als pH 3 – und wie man Säure wieder loswird.",
      tags: ["Klasse 9 · G9", "Säuren & Basen", "Training 04 / 08"],
      art: { kind: "ph", markers: [{ value: 2, label: "sauer" }, { value: 7, label: "neutral" }, { value: 12.5, label: "basisch" }] },
      narr: "pH zwei oder pH drei? Klingt nach einem kleinen Unterschied, bedeutet aber zehnmal so viele Oxonium-Ionen. Und wenn eine Lösung zu sauer ist, kann man sie neutralisieren. Beides schauen wir uns jetzt an."
    },
    {
      id: "s2", theme: "cream", type: "statement", section: "Logarithmik",
      kicker: "JEDE STUFE IST FAKTOR ZEHN",
      value: "10×",
      valueNote: "pro pH-Stufe",
      sub: "pH 3 hat zehnmal so viele H₃O⁺-Ionen wie pH 4 und hundertmal so viele wie pH 5. Kleine Zahlen bedeuten viel Säure.",
      narr: "Die pH-Skala ist logarithmisch. Eine Stufe Unterschied bedeutet Faktor zehn. pH drei hat also zehnmal so viele Oxonium-Ionen wie pH vier. Deshalb ist pH zwei deutlich stärker als pH drei, obwohl die Zahlen nur um eins differieren."
    },
    {
      id: "s3", theme: "cream", type: "diagram", section: "Skala",
      kicker: "VON 0 BIS 14",
      title: "Sauer, neutral, basisch",
      art: { kind: "ph", markers: [{ value: 2.4, label: "Zitrone" }, { value: 5, label: "Kaffee" }, { value: 7, label: "Wasser" }, { value: 9, label: "Seife" }, { value: 13, label: "Natronlauge" }] },
      note: "pH 7 ist neutral · darunter sauer · darüber basisch",
      narr: "Die Skala reicht von null bis vierzehn. Sieben ist neutral, zum Beispiel reines Wasser. Zitronensaft liegt bei zwei Komma vier, Kaffee bei fünf. Seife ist mit neun basisch, Natronlauge mit dreizehn stark basisch."
    },
    {
      id: "s4", theme: "cream", type: "formula", section: "Neutralisation",
      kicker: "SÄURE TRIFFT BASE",
      title: "Salz und Wasser",
      lines: ["Säure + Base → Salz + Wasser", "HCl + NaOH → NaCl + H₂O", "H₃O⁺ + OH⁻ → 2 H₂O"],
      note: "Die Lösung erwärmt sich – Neutralisation ist exotherm.",
      narr: "Gibt man eine Base zu einer Säure, reagieren die Oxonium-Ionen und Hydroxid-Ionen zu Wasser. Die übrigen Ionen bilden ein Salz. Bei Salzsäure und Natronlauge entsteht Natriumchlorid. Dabei wird Energie frei, die Lösung erwärmt sich."
    },
    {
      id: "s5", theme: "cream", type: "table", section: "Salze",
      kicker: "WELCHES SALZ ENTSTEHT?",
      title: "Metall und Säurerest",
      head: ["Säure", "Base", "Salz"],
      rows: [
        ["HCl", "NaOH", "NaCl"],
        ["H₂SO₄", "Ca(OH)₂", "CaSO₄"],
        ["HNO₃", "KOH", "KNO₃"],
        ["CH₃COOH", "NaOH", "CH₃COONa"]
      ],
      note: "Der Salzname kommt aus Metall und Säurerest.",
      narr: "Welches Salz entsteht, verrät die Kombination. Salzsäure mit Natronlauge ergibt Natriumchlorid. Schwefelsäure mit Calciumhydroxid ergibt Calciumsulfat. Salpetersäure mit Kaliumhydroxid ergibt Kaliumnitrat. Der Name setzt sich aus Metall und Säurerest zusammen."
    },
    {
      id: "s6", theme: "cream", type: "cards", section: "Alltag",
      kicker: "NEUTRALISATION IM ALLTAG",
      title: "Säure wird entschärft",
      cards: [
        { tag: "Magen", title: "Sodbrennen", text: "Basische Tabletten binden überschüssige Magensäure.", tone: "violet" },
        { tag: "Mund", title: "Zahnpasta", text: "Neutralisiert Säuren und schützt den Zahnschmelz.", tone: "" },
        { tag: "Haushalt", title: "Kalk", text: "Säure löst Kalk – aber greift auch Marmor an.", tone: "coral" }
      ],
      note: "Säuren und Basen nie probieren – Schutzbrille tragen.",
      narr: "Im Alltag hilft Neutralisation ständig. Basische Tabletten neutralisieren überschüssige Magensäure. Zahnpasta schützt den Zahnschmelz vor Säuren. Und Kalk lässt sich mit Säure entfernen. Aber Vorsicht: Säure greift auch Marmor und Metall an."
    },
    {
      id: "s7", theme: "lime", type: "recap", section: "Zusammenfassung",
      kicker: "DAS WICHTIGSTE",
      title: "pH in drei Sätzen",
      items: [
        { k: "01", title: "pH ist logarithmisch", text: "Eine Stufe entspricht Faktor zehn." },
        { k: "02", title: "7 ist neutral", text: "Darunter sauer, darüber basisch." },
        { k: "03", title: "Neutralisation bildet Salz und Wasser", text: "Säure + Base → Salz + H₂O." }
      ],
      narr: "Fasse zusammen: Der pH-Wert ist logarithmisch, eine Stufe bedeutet Faktor zehn. Sieben ist neutral, darunter sauer, darüber basisch. Neutralisation bildet Salz und Wasser und ist exotherm."
    },
    {
      id: "s8", theme: "green", type: "outro", section: "Weiterlernen",
      kicker: "CHEMIELAB",
      titleLines: ["Jetzt du."],
      sub: "pH-Werte, Indikatoren und Neutralisation – interaktiv üben.",
      chips: ["pH-Wert", "Indikatoren", "Neutralisation"],
      cta: "ChemieLab · Klasse 9",
      narr: "Willst du pH-Werte und Neutralisation selbst üben? Auf ChemieLab findest du interaktive Erklärseiten, ein Labor mit Indikatoren und Quizfragen mit Sofort-Feedback. Starte mit Säuren und Basen."
    }
  ]
};
