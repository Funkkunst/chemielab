export default {
  id: "deep-salzbildung",
  series: "deep",
  episode: 9,
  episodeLabel: "EXTRA",
  title: "Salzbildung & Elektronenübergang",
  subtitle: "Teilgleichungen, Elektronenausgleich und Gesamtgleichung – wie im Arbeitsblatt.",
  duration: "ca. 2:40",
  accent: "#0d7d8c",
  topic: "bindung",
  scenes: [
    {
      id: "s1", theme: "ink", type: "hero", section: "Einstieg",
      kicker: "CHEMIELAB · PRÜFUNGSTRAINING EXTRA",
      titleLines: ["Salzbildung", "<em>verstehen.</em>"],
      sub: "Metall gibt ab, Nichtmetall nimmt auf – so entstehen Kationen, Anionen und Salze.",
      tags: ["Klasse 9 · G9", "Ionenbindung", "Arbeitsblatt-Training"],
      art: { kind: "lattice" },
      narr: "Salzbildung ist eine der wichtigsten Reaktionen der Mittelstufe. Ein Metallatom gibt Elektronen ab, ein Nichtmetallatom nimmt sie auf. In den nächsten zweieinhalb Minuten lernst du, wie du jede Teilgleichung und jede Gesamtgleichung sicher aufstellst – genau wie im Arbeitsblatt."
    },
    {
      id: "s2", theme: "cream", type: "table", section: "Kationen",
      kicker: "METALL GIBT ELEKTRONEN AB",
      title: "So entstehen Kationen",
      head: ["Metall", "Teilgleichung", "Ladung"],
      rows: [
        ["Li", "Li → Li⁺ + e⁻", "+1"],
        ["Na", "Na → Na⁺ + e⁻", "+1"],
        ["K", "K → K⁺ + e⁻", "+1"],
        ["Mg", "Mg → Mg²⁺ + 2 e⁻", "+2"],
        ["Al", "Al → Al³⁺ + 3 e⁻", "+3"],
        ["Ca", "Ca → Ca²⁺ + 2 e⁻", "+2"]
      ],
      note: "Metalle stehen links im PSE und werden zu positiv geladenen Kationen.",
      narr: "Metalle geben ihre Valenzelektronen ab. Lithium, Natrium und Kalium geben ein Elektron ab und werden einfach positiv. Magnesium und Calcium geben zwei Elektronen ab, Aluminium drei. So erreichen sie die Edelgaskonfiguration und bilden Kationen."
    },
    {
      id: "s3", theme: "cream", type: "table", section: "Anionen",
      kicker: "NICHTMETALL NIMMT ELEKTRONEN AUF",
      title: "So entstehen Anionen",
      head: ["Nichtmetall", "Teilgleichung", "Ladung"],
      rows: [
        ["S", "S + 2 e⁻ → S²⁻", "−2"],
        ["Br₂", "Br₂ + 2 e⁻ → 2 Br⁻", "2 × −1"],
        ["P", "P + 3 e⁻ → P³⁻", "−3"],
        ["O₂", "O₂ + 4 e⁻ → 2 O²⁻", "2 × −2"],
        ["Cl₂", "Cl₂ + 2 e⁻ → 2 Cl⁻", "2 × −1"],
        ["N₂", "N₂ + 6 e⁻ → 2 N³⁻", "2 × −3"]
      ],
      note: "Bei Br₂, O₂, Cl₂ und N₂ entstehen zwei Ionen pro Molekül.",
      narr: "Nichtmetalle nehmen Elektronen auf. Schwefel braucht zwei Elektronen, Phosphor drei. Bei molekularen Nichtmetallen musst du aufpassen: Brom zwei und Chlor zwei bilden zwei Ionen und brauchen zwei Elektronen. Sauerstoff zwei braucht vier, Stickstoff zwei sogar sechs."
    },
    {
      id: "s4", theme: "cream", type: "formula", section: "Elektronenausgleich",
      kicker: "DIE GOLDENE REGEL",
      title: "Elektronen müssen gleich sein",
      lines: ["abgegebene e⁻ = aufgenommene e⁻", "2 K → 2 K⁺ + 2 e⁻", "Cl₂ + 2 e⁻ → 2 Cl⁻", "2 K + Cl₂ → 2 KCl"],
      note: "Erst Elektronen ausgleichen, dann Koeffizienten einsetzen.",
      narr: "Jetzt kommt die goldene Regel: Die Anzahl der abgegebenen Elektronen muss gleich der Anzahl der aufgenommenen sein. Kalium gibt ein Elektron ab, Chlor zwei pro Molekül. Also brauchst du zwei Kaliumatome. Damit lautet die Gesamtgleichung zwei K plus Cl zwei zu zwei KCl."
    },
    {
      id: "s5", theme: "cream", type: "example", section: "Beispiel",
      kicker: "NATRIUM UND FLUOR",
      title: "2 Na + F₂",
      steps: [
        "Na → Na⁺ + e⁻",
        "F₂ + 2 e⁻ → 2 F⁻",
        "Elektronen: 2 links, 2 rechts",
        "Zwei Natriumatome einsetzen"
      ],
      result: "2 Na + F₂ → 2 NaF",
      narr: "Natrium und Fluor. Natrium gibt ein Elektron ab, Fluor zwei pro Molekül. Also brauchst du zwei Natriumatome. Die Gesamtgleichung lautet zwei Na plus F zwei zu zwei NaF. Natriumfluorid ist ein Salz aus Natrium-Ionen und Fluorid-Ionen."
    },
    {
      id: "s6", theme: "cream", type: "example", section: "Beispiel",
      kicker: "ALUMINIUM UND SAUERSTOFF",
      title: "4 Al + 3 O₂",
      steps: [
        "Al → Al³⁺ + 3 e⁻ | · 4",
        "O₂ + 4 e⁻ → 2 O²⁻ | · 3",
        "Elektronen: 12 links, 12 rechts",
        "Koeffizienten einsetzen"
      ],
      result: "4 Al + 3 O₂ → 2 Al₂O₃",
      narr: "Aluminium gibt drei Elektronen ab, Sauerstoff nimmt vier auf. Das kleinste gemeinsame Vielfache ist zwölf. Also viermal Aluminium und dreimal Sauerstoff. Es entstehen zwei Aluminiumoxid. Pro Formel brauchst du zwei Aluminium-Ionen und drei Oxid-Ionen."
    },
    {
      id: "s7", theme: "cream", type: "table", section: "Arbeitsblatt",
      kicker: "SO FÜLLST DU DIE TABELLE AUS",
      title: "Sechs Salze, ein Muster",
      head: ["Metall", "Nichtmetall", "Gesamtgleichung"],
      rows: [
        ["K", "Cl₂", "2 K + Cl₂ → 2 KCl"],
        ["Na", "F₂", "2 Na + F₂ → 2 NaF"],
        ["Mg", "I₂", "Mg + I₂ → MgI₂"],
        ["Fe", "Cl₂", "2 Fe + 3 Cl₂ → 2 FeCl₃"],
        ["Cu", "N₂", "3 Cu + N₂ → Cu₃N₂"],
        ["Li", "P", "3 Li + P → Li₃P"]
      ],
      note: "Die Ladungen verraten die Verhältnisse: Fe³⁺ + 3 Cl⁻ → FeCl₃.",
      narr: "Für die Tabelle gehst du immer gleich vor: Ladungen bestimmen, Elektronen ausgleichen, Koeffizienten einsetzen. Magnesium und Iod ergeben MgI zwei. Eisen gibt drei Elektronen ab, also zwei Fe plus drei Cl zwei zu zwei FeCl drei. Kupfer gibt zwei Elektronen ab, Stickstoff nimmt sechs auf: drei Cu plus N zwei zu Cu drei N zwei. Lithium und Phosphor ergeben Li drei P."
    },
    {
      id: "s8", theme: "cream", type: "steps", section: "Rezept",
      kicker: "VIER SCHRITTE",
      title: "So gehst du vor",
      steps: [
        { n: "01", title: "Ionenladung", text: "Hauptgruppe verrät die Ladung: Gruppe 1 → +1, Gruppe 2 → +2, Gruppe 7 → −1." },
        { n: "02", title: "Teilgleichungen", text: "Metall und Nichtmetall getrennt aufschreiben." },
        { n: "03", title: "Elektronen ausgleichen", text: "kgV der abgegebenen und aufgenommenen Elektronen." },
        { n: "04", title: "Gesamtgleichung prüfen", text: "Atome und Ladungen auf beiden Seiten zählen." }
      ],
      note: "Die Formel folgt aus den Ladungen – nicht aus der Masse.",
      narr: "Das Rezept hat vier Schritte. Erstens: Ionenladung aus der Hauptgruppe bestimmen. Zweitens: Teilgleichungen für Metall und Nichtmetall aufschreiben. Drittens: Elektronen mit dem kleinsten gemeinsamen Vielfachen ausgleichen. Viertens: Gesamtgleichung prüfen, ob Atome und Ladungen stimmen."
    },
    {
      id: "s9", theme: "cream", type: "split", section: "Kontrolle",
      kicker: "TYPISCHE FEHLER",
      title: "Darauf achten Lehrkräfte",
      panels: [
        { label: "Falsch", big: "Na + Cl₂ → NaCl", text: "Atome stimmen nicht: links zwei Cl, rechts nur eins.", tone: "coral" },
        { label: "Richtig", big: "2 Na + Cl₂ → 2 NaCl", text: "Atome und Elektronen sind ausgeglichen.", tone: "lime" }
      ],
      note: "Immer beide Seiten zählen – Atome und Ladungen.",
      narr: "Der klassische Fehler ist eine unausgeglichene Gleichung. Na plus Cl zwei zu NaCl sieht einfach aus, aber links stehen zwei Chloratome, rechts nur eines. Erst zwei Na plus Cl zwei zu zwei NaCl ist korrekt. Zähle am Ende immer Atome und Ladungen auf beiden Seiten."
    },
    {
      id: "s10", theme: "lime", type: "recap", section: "Zusammenfassung",
      kicker: "DAS WICHTIGSTE",
      title: "Salzbildung in drei Sätzen",
      items: [
        { k: "01", title: "Metall → Kation", text: "Es gibt Elektronen ab und wird positiv." },
        { k: "02", title: "Nichtmetall → Anion", text: "Es nimmt Elektronen auf und wird negativ." },
        { k: "03", title: "Elektronenausgleich", text: "Er bestimmt die Koeffizienten der Gesamtgleichung." }
      ],
      narr: "Fasse zusammen: Metalle geben Elektronen ab und werden zu Kationen. Nichtmetalle nehmen Elektronen auf und werden zu Anionen. Der Elektronenausgleich bestimmt die Koeffizienten der Gesamtgleichung. Damit kannst du jedes Arbeitsblatt zur Salzbildung sicher lösen."
    },
    {
      id: "s11", theme: "green", type: "outro", section: "Weiterlernen",
      kicker: "CHEMIELAB",
      titleLines: ["Jetzt du."],
      sub: "Ionenbildung, Ionengitter und Salze – interaktiv auf ChemieLab.",
      chips: ["Ionen üben", "Salzbildung", "Formeln"],
      cta: "ChemieLab · Klasse 9",
      narr: "Willst du Salzbildung selbst üben? Auf ChemieLab findest du interaktive Beispiele, Ionenformeln und Quizfragen mit Sofort-Feedback. Starte mit der Ionenbindung."
    }
  ]
};
