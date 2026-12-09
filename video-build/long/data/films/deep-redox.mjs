export default {
  id: "deep-redox",
  series: "deep",
  episode: 3,
  title: "Redoxgleichungen aufstellen",
  subtitle: "Teilgleichungen, Elektronenausgleich, Koeffizienten – Schritt für Schritt.",
  duration: "ca. 2:10",
  accent: "#e0562f",
  topic: "redox",
  scenes: [
    {
      id: "s1", theme: "ink", type: "hero", section: "Einstieg",
      kicker: "CHEMIELAB · PRÜFUNGSTRAINING 03",
      titleLines: ["Redoxgleichungen", "<em>aufstellen.</em>"],
      sub: "Das Rezept, mit dem Atome und Elektronen am Ende immer stimmen.",
      tags: ["Klasse 9 · G9", "Redox", "Training 03 / 08"],
      art: { kind: "redox", from: "Al", to: "O", electrons: "3 e⁻" },
      narr: "Redoxgleichungen sind bei Klassenarbeiten fast garantiert. Wer das Rezept beherrscht, verliert keine Punkte mehr. In den nächsten zwei Minuten gehen wir Schritt für Schritt durch – vom Elektronenübergang bis zur fertigen Gleichung."
    },
    {
      id: "s2", theme: "cream", type: "split", section: "Grundlage",
      kicker: "DIE BEIDEN TEILVORGÄNGE",
      title: "Oxidation und Reduktion",
      panels: [
        { label: "Oxidation", big: "e⁻ abgeben", text: "Die Oxidationszahl steigt. Beispiel: Al → Al³⁺ + 3 e⁻.", tone: "coral" },
        { label: "Reduktion", big: "e⁻ aufnehmen", text: "Die Oxidationszahl sinkt. Beispiel: O₂ + 4 e⁻ → 2 O²⁻.", tone: "blue" }
      ],
      note: "Beide Teilvorgänge laufen gleichzeitig ab.",
      narr: "Jede Redoxreaktion besteht aus zwei Teilvorgängen. Oxidation heißt Elektronenabgabe, Reduktion heißt Elektronenaufnahme. Aluminium gibt drei Elektronen ab, Sauerstoff nimmt vier auf. Beides passiert gleichzeitig."
    },
    {
      id: "s3", theme: "cream", type: "steps", section: "Rezept",
      kicker: "DAS REZEPT",
      title: "Vier Schritte zur Gleichung",
      steps: [
        { n: "01", title: "Teilgleichungen", text: "Oxidation und Reduktion getrennt aufschreiben." },
        { n: "02", title: "Elektronen ausgleichen", text: "Beide Seiten mit Faktoren multiplizieren." },
        { n: "03", title: "Addieren", text: "Elektronen kürzen sich heraus." },
        { n: "04", title: "Prüfen", text: "Stimmen Atome und Ladungen?" }
      ],
      note: "Erst Elektronen, dann Koeffizienten – nicht umgekehrt.",
      narr: "Das Rezept hat vier Schritte. Erstens: Teilgleichungen für Oxidation und Reduktion. Zweitens: Elektronen mit Faktoren ausgleichen. Drittens: Beide Gleichungen addieren, dabei kürzen sich die Elektronen. Viertens: Atome und Ladungen prüfen."
    },
    {
      id: "s4", theme: "cream", type: "example", section: "Beispiel",
      kicker: "ALUMINIUM VERBRENNT",
      title: "Al + O₂ → Al₂O₃",
      steps: [
        "Oxidation: Al → Al³⁺ + 3 e⁻ | · 4",
        "Reduktion: O₂ + 4 e⁻ → 2 O²⁻ | · 3",
        "4 Al und 3 O₂ einsetzen",
        "Elektronen: 12 links und 12 rechts"
      ],
      result: "4 Al + 3 O₂ → 2 Al₂O₃",
      narr: "Nehmen wir Aluminium und Sauerstoff. Aluminium gibt drei Elektronen ab, Sauerstoff nimmt vier auf. Das kleinste gemeinsame Vielfache ist zwölf. Also viermal Aluminium und dreimal Sauerstoff. Addiert ergibt das vier Aluminium plus drei Sauerstoff zu zwei Aluminiumoxid."
    },
    {
      id: "s5", theme: "cream", type: "example", section: "Beispiel",
      kicker: "ZINK UND SALZSÄURE",
      title: "Zn + HCl → ZnCl₂ + H₂",
      steps: [
        "Oxidation: Zn → Zn²⁺ + 2 e⁻",
        "Reduktion: 2 H⁺ + 2 e⁻ → H₂",
        "Elektronen stimmen bereits",
        "Chlorid-Ionen ergänzen"
      ],
      result: "Zn + 2 HCl → ZnCl₂ + H₂",
      narr: "Zink und Salzsäure: Zink gibt zwei Elektronen ab, zwei Wasserstoff-Ionen nehmen sie auf. Die Elektronen stimmen schon. Jetzt nur noch die Chlorid-Ionen ergänzen: zwei HCl, ein ZnCl₂ und ein Wasserstoffmolekül."
    },
    {
      id: "s6", theme: "cream", type: "split", section: "Fehler",
      kicker: "DER KLASSISCHE FEHLER",
      title: "So nicht",
      panels: [
        { label: "Falsch", big: "Al + O₂ → Al₂O₃", text: "Atome stimmen nicht: links 1 Al, rechts 2 Al.", tone: "coral" },
        { label: "Richtig", big: "4 Al + 3 O₂ → 2 Al₂O₃", text: "Atome und Elektronen sind ausgeglichen.", tone: "lime" }
      ],
      note: "Immer beide Seiten zählen – Atome und Ladungen.",
      narr: "Der häufigste Fehler ist eine unausgeglichene Gleichung. Aluminium plus Sauerstoff zu Aluminiumoxid sieht einfach aus, aber links steht ein Aluminium, rechts zwei. Erst die Koeffizienten vier, drei und zwei machen daraus eine korrekte Redoxgleichung."
    },
    {
      id: "s7", theme: "lime", type: "recap", section: "Zusammenfassung",
      kicker: "DAS WICHTIGSTE",
      title: "Redox in drei Sätzen",
      items: [
        { k: "01", title: "Teilgleichungen trennen", text: "Oxidation und Reduktion getrennt schreiben." },
        { k: "02", title: "Elektronen ausgleichen", text: "kgV der abgegebenen und aufgenommenen Elektronen." },
        { k: "03", title: "Am Ende prüfen", text: "Atome und Ladungen müssen stimmen." }
      ],
      narr: "Fasse zusammen: Teilgleichungen getrennt aufschreiben, Elektronen mit dem kleinsten gemeinsamen Vielfachen ausgleichen, addieren und am Ende Atome und Ladungen prüfen. Mit diesem Rezept stimmt jede Redoxgleichung."
    },
    {
      id: "s8", theme: "green", type: "outro", section: "Weiterlernen",
      kicker: "CHEMIELAB",
      titleLines: ["Jetzt du."],
      sub: "Redoxgleichungen zum Mitrechnen, Oxidationszahlen und Quiz – auf ChemieLab.",
      chips: ["Redox üben", "OZ bestimmen", "Gleichungen"],
      cta: "ChemieLab · Klasse 9",
      narr: "Willst du selbst Redoxgleichungen aufstellen? Auf ChemieLab findest du Schritt-für-Schritt-Beispiele, Oxidationszahlen und Quizfragen mit Sofort-Feedback. Starte jetzt mit Redox."
    }
  ]
};
