export default {
  id: "deep-mol",
  series: "deep",
  episode: 7,
  title: "Mol & Stöchiometrie",
  subtitle: "Von der Waage zur Teilchenzahl – und zurück.",
  duration: "ca. 2:10",
  accent: "#2b46f5",
  topic: "rechnen",
  scenes: [
    {
      id: "s1", theme: "ink", type: "hero", section: "Einstieg",
      kicker: "CHEMIELAB · PRÜFUNGSTRAINING 07",
      titleLines: ["Mol", "<em>und Rechnen.</em>"],
      sub: "Die Brücke zwischen Waage und Teilchen – mit drei Formeln für fast alle Aufgaben.",
      tags: ["Klasse 9 · G9", "Chemisches Rechnen", "Training 07 / 08"],
      art: { kind: "molecule", atoms: [{ el: "O", x: 50, y: 50, r: 16 }, { el: "H", x: 24, y: 30, r: 10 }, { el: "H", x: 76, y: 30, r: 10 }], bonds: [[0, 1, 1], [0, 2, 1]], caption: "1 mol H₂O = 18 g" },
      narr: "Ein einzelnes Atom kann man nicht wiegen. Deshalb rechnet die Chemie mit dem Mol. Es verbindet die Teilchenebene mit der Waage im Labor. Wer die drei Grundformeln beherrscht, löst fast jede Rechenaufgabe der neunten Klasse."
    },
    {
      id: "s2", theme: "cream", type: "statement", section: "Avogadro",
      kicker: "DIE PORTIONSEINHEIT",
      value: "6,022 · 10²³",
      valueNote: "Teilchen pro Mol",
      sub: "Ein Mol enthält immer die gleiche Anzahl Teilchen – egal um welchen Stoff es sich handelt.",
      narr: "Ein Mol enthält immer sechs Komma null zwei zwei mal zehn hoch dreiundzwanzig Teilchen. Diese Zahl heißt Avogadro-Konstante. Sie ist so groß, dass man sie nicht zählen kann – aber sie macht Stoffmengen vergleichbar."
    },
    {
      id: "s3", theme: "cream", type: "formula", section: "Formeln",
      kicker: "DREI FORMELN, DIE REICHEN",
      title: "n, m, M, c",
      lines: ["n = N / N_A", "n = m / M", "c = n / V"],
      note: "n in mol · m in g · M in g/mol · c in mol/L",
      narr: "Drei Formeln reichen. Stoffmenge ist Teilchenzahl durch Avogadro-Konstante. Stoffmenge ist auch Masse durch molare Masse. Und Konzentration ist Stoffmenge durch Volumen. Mit diesen drei Gleichungen kommst du durch jede Aufgabe."
    },
    {
      id: "s4", theme: "cream", type: "example", section: "Beispiel",
      kicker: "MOLARE MASSE BERECHNEN",
      title: "M von H₂O",
      steps: [
        "Wasserstoff: 2 · 1 g/mol = 2 g/mol",
        "Sauerstoff: 1 · 16 g/mol = 16 g/mol",
        "Addieren: 2 + 16 = 18",
        "Ein Mol Wasser wiegt 18 g"
      ],
      result: "M(H₂O) = 18 g/mol",
      narr: "Die molare Masse berechnest du aus dem Periodensystem. Wasser hat zwei Wasserstoffatome mit je einem Gramm pro Mol und ein Sauerstoffatom mit sechzehn. Zusammen sind das achtzehn Gramm pro Mol. Ein Mol Wasser wiegt also achtzehn Gramm."
    },
    {
      id: "s5", theme: "cream", type: "example", section: "Stöchiometrie",
      kicker: "VON DER MASSE ZUM PRODUKT",
      title: "8 g Wasserstoff verbrennen",
      steps: [
        "2 H₂ + O₂ → 2 H₂O",
        "n(H₂) = 8 g ÷ 2 g/mol = 4 mol",
        "Verhältnis 2 : 2 = 1 : 1",
        "m(H₂O) = 4 mol · 18 g/mol"
      ],
      result: "Es entstehen 72 g Wasser.",
      narr: "Acht Gramm Wasserstoff sollen verbrennen. Wasserstoff hat zwei Gramm pro Mol, also vier Mol. Laut Gleichung entstehen aus zwei Mol Wasserstoff zwei Mol Wasser. Das Verhältnis ist eins zu eins. Vier Mol Wasser wiegen zweiundsiebzig Gramm."
    },
    {
      id: "s6", theme: "cream", type: "cards", section: "Lösungen",
      kicker: "KONZENTRATION",
      title: "Wie viel steckt im Liter?",
      cards: [
        { tag: "Formel", title: "c = n / V", text: "Stoffmenge pro Volumen in mol/L.", tone: "" },
        { tag: "Beispiel", title: "0,1 mol/L", text: "0,1 mol Stoff in einem Liter Lösung.", tone: "lime" },
        { tag: "Gas", title: "22,4 L/mol", text: "Ein Mol Gas bei Normbedingungen.", tone: "violet" }
      ],
      note: "Masse → Stoffmenge → Verhältnis → Stoffmenge → Masse",
      narr: "In Lösungen rechnest du mit der Konzentration c. Sie ist Stoffmenge geteilt durch Volumen. Eine null Komma eins molare Lösung enthält null Komma eins Mol Stoff pro Liter. Bei Gasen hilft das molare Volumen von zweiundzwanzig Komma vier Litern pro Mol."
    },
    {
      id: "s7", theme: "lime", type: "recap", section: "Zusammenfassung",
      kicker: "DAS WICHTIGSTE",
      title: "Rechnen in drei Sätzen",
      items: [
        { k: "01", title: "Ein Mol = 6,022 · 10²³ Teilchen", text: "Die Avogadro-Konstante." },
        { k: "02", title: "n = m / M", text: "Masse geteilt durch molare Masse." },
        { k: "03", title: "Die Gleichung liefert das Verhältnis", text: "Dann zurück von Stoffmenge zu Masse." }
      ],
      narr: "Fasse zusammen: Ein Mol enthält sechs Komma null zwei zwei mal zehn hoch dreiundzwanzig Teilchen. Die Stoffmenge ist Masse durch molare Masse. Und die Reaktionsgleichung liefert das Verhältnis, mit dem du auf das Produkt kommst."
    },
    {
      id: "s8", theme: "green", type: "outro", section: "Weiterlernen",
      kicker: "CHEMIELAB",
      titleLines: ["Jetzt du."],
      sub: "Mol, molare Masse und Stöchiometrie – mit Rechenbeispielen auf ChemieLab.",
      chips: ["Mol üben", "M berechnen", "Stöchiometrie"],
      cta: "ChemieLab · Klasse 9",
      narr: "Willst du Rechenaufgaben selbst lösen? Auf ChemieLab findest du Schritt-für-Schritt-Beispiele, Formeln und Quizfragen mit Sofort-Feedback. Starte mit dem Mol."
    }
  ]
};
