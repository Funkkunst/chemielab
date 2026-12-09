export default {
  id: "organik",
  episode: 5,
  title: "Organische Chemie & Mol",
  subtitle: "Kohlenstoffketten, Alkohole und die Rechnung hinter jeder Reaktion.",
  duration: "ca. 3:55",
  accent: "#c2410c",
  topic: "organik",
  scenes: [
    {
      id: "s1", theme: "ink", type: "hero", section: "Einstieg",
      kicker: "CHEMIELAB · LERNVIDEO 05",
      titleLines: ["Kohlenstoff", "<em>und das Mol.</em>"],
      sub: "Alkane, Alkene, Alkohole, Stoffmenge und molare Masse – in vier Minuten.",
      tags: ["Klasse 9 · G9", "Organik & Rechnen", "Folge 05 / 05"],
      art: { kind: "carbon" },
      narr: "Kohlenstoff kann Ketten, Ringe und Verzweigungen bilden. Deshalb gibt es Millionen organischer Verbindungen. In den nächsten vier Minuten lernst du die wichtigsten Familien kennen: Alkane, Alkene und Alkohole. Danach rechnen wir mit dem Mol und der molaren Masse."
    },
    {
      id: "s2", theme: "cream", type: "diagram", section: "Kohlenstoff",
      kicker: "VIER BINDUNGEN",
      title: "Der Baumeister",
      art: { kind: "carbon" },
      note: "Kohlenstoff bildet Ketten, Ringe und Verzweigungen.",
      narr: "Kohlenstoff hat vier Valenzelektronen und bildet deshalb vier Bindungen. Damit kann er lange Ketten aufbauen, Ringe schließen oder Verzweigungen bilden. Kein anderes Element schafft so viele verschiedene Verbindungen. Das ist die Grundlage der organischen Chemie."
    },
    {
      id: "s3", theme: "cream", type: "formula", section: "Alkane",
      kicker: "GESÄTTIGTE KOHLENWASSERSTOFFE",
      title: "Die homologe Reihe",
      lines: ["CₙH₂ₙ₊₂", "CH₄ · C₂H₆ · C₃H₈ · C₄H₁₀"],
      note: "Methan · Ethan · Propan · Butan – nur Einfachbindungen.",
      narr: "Kohlenwasserstoffe mit nur Einfachbindungen heißen Alkane. Sie sind gesättigt, weil jedes Kohlenstoffatom bereits vier Bindungen hat. Alle Alkane folgen der Formel C n H zwei n plus zwei. Methan, Ethan, Propan und Butan bilden die homologe Reihe."
    },
    {
      id: "s4", theme: "cream", type: "table", section: "Nomenklatur",
      kicker: "NAMEN SAGEN DIE ANZAHL",
      title: "Meth, Eth, Prop, But",
      head: ["Name", "Formel", "Verwendung"],
      rows: [
        ["Methan", "CH₄", "Erdgas"],
        ["Ethan", "C₂H₆", "Brenngas"],
        ["Propan", "C₃H₈", "Gasgrill"],
        ["Butan", "C₄H₁₀", "Feuerzeug"]
      ],
      note: "Vorsilbe = Anzahl der C-Atome · Endung -an = Alkan",
      narr: "Die Vorsilbe verrät die Anzahl der Kohlenstoffatome. Meth steht für eins, Eth für zwei, Prop für drei, But für vier. Die Endung an zeigt ein Alkan. Bei vier Kohlenstoffatomen gibt es bereits zwei Isomere: das geradkettige Butan und das verzweigte Methylpropan."
    },
    {
      id: "s5", theme: "cream", type: "diagram", section: "Alkene",
      kicker: "DOPPELBINDUNG",
      title: "Ungesättigt und reaktiv",
      art: { kind: "alkene" },
      note: "CₙH₂ₙ · Bromwasser wird entfärbt.",
      narr: "Enthält ein Kohlenwasserstoff eine Doppelbindung, heißt er Alken. Alkene sind ungesättigt, denn an die Doppelbindung können weitere Atome addiert werden. Ethen hat die Formel C zwei H vier. Eine braune Bromlösung wird von Alkenen entfärbt – ein typischer Nachweis."
    },
    {
      id: "s6", theme: "cream", type: "cards", section: "Reaktionen",
      kicker: "ADDITION UND POLYMERISATION",
      title: "Aus Ethen wird Plastik",
      cards: [
        { tag: "Addition", title: "Doppelbindung öffnet", text: "Ethen + Wasserstoff → Ethan", tone: "" },
        { tag: "Nachweis", title: "Bromwasser", text: "Braun wird farblos – Doppelbindung nachgewiesen.", tone: "coral" },
        { tag: "Polymer", title: "Polyethylen", text: "Viele Ethen-Moleküle bilden eine lange Kette.", tone: "lime" }
      ],
      note: "PE steckt in Folien, Flaschen und Verpackungen.",
      narr: "Die Doppelbindung ist die reaktive Stelle. Bei einer Addition wird sie geöffnet. Ethen reagiert mit Wasserstoff zu Ethan, mit Brom zu Dibromethan. Viele Ethen-Moleküle können sich zu Polyethylen verbinden. Dieser Kunststoff steckt in Folien, Flaschen und Verpackungen."
    },
    {
      id: "s7", theme: "cream", type: "diagram", section: "Alkohole",
      kicker: "DIE OH-GRUPPE",
      title: "Ethanol",
      art: { kind: "alcohol" },
      note: "–OH ist die funktionelle Gruppe der Alkohole.",
      narr: "Ersetzt man in einem Alkan ein Wasserstoffatom durch eine Hydroxylgruppe, entsteht ein Alkohol. Die OH-Gruppe ist die funktionelle Gruppe und bestimmt die Eigenschaften. Ethanol mit der Formel C zwei H fünf OH ist der bekannteste Vertreter."
    },
    {
      id: "s8", theme: "cream", type: "cards", section: "Herstellung",
      kicker: "GÄRUNG UND DESTILLATION",
      title: "Vom Zucker zum Alkohol",
      cards: [
        { tag: "Gärung", title: "Hefe", text: "Glucose wird zu Ethanol und Kohlendioxid.", tone: "" },
        { tag: "Trennung", title: "Destillation", text: "Ethanol siedet bei 78 °C, Wasser bei 100 °C.", tone: "lime" },
        { tag: "Eigenschaft", title: "Wasserstoffbrücken", text: "Deshalb siedet Ethanol viel höher als Ethan.", tone: "violet" }
      ],
      note: "Methanol ist schon in kleinen Mengen lebensgefährlich.",
      narr: "Ethanol entsteht bei der alkoholischen Gärung. Hefe wandelt Zucker in Ethanol und Kohlendioxid um. Durch Destillation wird der Alkohol vom Wasser getrennt, weil Ethanol bei achtundsiebzig Grad siedet. Die OH-Gruppen bilden Wasserstoffbrücken, deshalb siedet Ethanol viel höher als Ethan."
    },
    {
      id: "s9", theme: "ink", type: "statement", section: "Stoffmenge",
      kicker: "DIE PORTIONSEINHEIT",
      value: "6,022 · 10²³",
      valueNote: "Teilchen pro Mol",
      sub: "Ein Mol enthält immer die gleiche Anzahl Teilchen – egal um welchen Stoff es sich handelt. Diese Zahl heißt Avogadro-Konstante.",
      narr: "Ein einzelnes Atom wiegt fast nichts. Deshalb rechnet man in der Chemie mit einer Portion: dem Mol. Ein Mol enthält immer sechs Komma null zwei zwei mal zehn hoch dreiundzwanzig Teilchen. Diese riesige Zahl heißt Avogadro-Konstante."
    },
    {
      id: "s10", theme: "cream", type: "formula", section: "Formeln",
      kicker: "DIE BRÜCKE ZUR WAAGE",
      title: "Stoffmenge und Masse",
      lines: ["n = N / N_A", "n = m / M", "m = n · M"],
      note: "n in mol · m in g · M in g/mol",
      narr: "Die Stoffmenge n verbindet Teilchenzahl und Masse. Teilst du die Teilchenzahl durch die Avogadro-Konstante, erhältst du die Stoffmenge. Teilst du die Masse durch die molare Masse, ebenfalls. Die molare Masse eines Stoffes ist die Summe der Atommassen aus dem Periodensystem."
    },
    {
      id: "s11", theme: "cream", type: "example", section: "Rechnen",
      kicker: "BEISPIEL",
      title: "8 g Wasserstoff verbrennen",
      steps: [
        "2 H₂ + O₂ → 2 H₂O",
        "n(H₂) = 8 g ÷ 2 g/mol = 4 mol",
        "Verhältnis H₂ : H₂O = 1 : 1",
        "m(H₂O) = 4 mol · 18 g/mol"
      ],
      result: "Es entstehen 72 g Wasser.",
      narr: "Rechnen wir das durch. Acht Gramm Wasserstoff sollen vollständig verbrennen. Wasserstoff hat die molare Masse zwei Gramm pro Mol, also sind es vier Mol. Laut Gleichung entstehen aus zwei Mol Wasserstoff zwei Mol Wasser, das Verhältnis ist eins zu eins. Vier Mol Wasser wiegen zweiundsiebzig Gramm."
    },
    {
      id: "s12", theme: "cream", type: "cards", section: "Lösungen",
      kicker: "KONZENTRATION",
      title: "Wie viel steckt im Liter?",
      cards: [
        { tag: "Formel", title: "c = n / V", text: "Stoffmenge pro Volumen in mol/L.", tone: "" },
        { tag: "Beispiel", title: "0,1 mol/L", text: "0,1 mol Salz in einem Liter Lösung.", tone: "lime" },
        { tag: "Gas", title: "22,4 L/mol", text: "Ein Mol Gas nimmt bei Normbedingungen 22,4 Liter ein.", tone: "violet" }
      ],
      note: "Masse → Stoffmenge → Verhältnis → Stoffmenge → Masse",
      narr: "In Lösungen rechnest du mit der Konzentration c. Sie ist Stoffmenge geteilt durch Volumen, angegeben in Mol pro Liter. Eine null Komma eins molare Lösung enthält null Komma eins Mol Stoff in einem Liter. Bei Gasen hilft das molare Volumen von zweiundzwanzig Komma vier Litern pro Mol."
    },
    {
      id: "s13", theme: "lime", type: "recap", section: "Zusammenfassung",
      kicker: "DAS WICHTIGSTE",
      title: "Organik und Mol",
      items: [
        { k: "01", title: "Alkane sind gesättigt", text: "CₙH₂ₙ₊₂, nur Einfachbindungen." },
        { k: "02", title: "Doppelbindung macht reaktiv", text: "Alkene addieren Brom und Wasserstoff." },
        { k: "03", title: "Das Mol verbindet Teilchen und Masse", text: "n = m / M ist deine wichtigste Formel." }
      ],
      narr: "Fasse zusammen: Alkane sind gesättigt und folgen C n H zwei n plus zwei. Alkene haben eine Doppelbindung und sind reaktiver. Alkohole tragen eine OH-Gruppe. Und mit dem Mol rechnest du von der Waage auf die Teilchenebene."
    },
    {
      id: "s14", theme: "green", type: "outro", section: "Weiterlernen",
      kicker: "CHEMIELAB",
      titleLines: ["Jetzt du."],
      sub: "Alkane, Alkene, Alkohole und chemisches Rechnen – interaktiv üben.",
      chips: ["Alkane", "Ethanol", "Mol & Masse"],
      cta: "ChemieLab · Klasse 9",
      narr: "Willst du Organik und Rechnen selbst üben? Auf ChemieLab findest du Strukturformeln, Rechenbeispiele und Quizfragen mit Sofort-Feedback. Starte mit den Alkanen oder direkt mit dem Mol."
    }
  ]
};
