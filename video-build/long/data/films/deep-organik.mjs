export default {
  id: "deep-organik",
  series: "deep",
  episode: 6,
  title: "Alkane, Alkene, Alkohole",
  subtitle: "Drei Familien, ein entscheidender Unterschied.",
  duration: "ca. 2:10",
  accent: "#c2410c",
  topic: "organik",
  scenes: [
    {
      id: "s1", theme: "ink", type: "hero", section: "Einstieg",
      kicker: "CHEMIELAB · PRÜFUNGSTRAINING 06",
      titleLines: ["Drei Familien", "<em>der Organik.</em>"],
      sub: "Einfachbindung, Doppelbindung, OH-Gruppe – daran erkennst du fast jede Verbindung.",
      tags: ["Klasse 9 · G9", "Organische Chemie", "Training 06 / 08"],
      art: { kind: "alkane" },
      narr: "Alkane, Alkene, Alkohole: Drei Familien, die in jeder Klassenarbeit vorkommen. Der Unterschied steckt in der Bindung und in einer funktionellen Gruppe. Wenn du ihn einmal verstanden hast, kannst du viele Verbindungen sicher einordnen."
    },
    {
      id: "s2", theme: "cream", type: "formula", section: "Alkane",
      kicker: "GESÄTTIGT",
      title: "Nur Einfachbindungen",
      lines: ["CₙH₂ₙ₊₂", "CH₄ · C₂H₆ · C₃H₈"],
      note: "Methan, Ethan, Propan – die homologe Reihe.",
      narr: "Alkane enthalten nur Einfachbindungen. Jedes Kohlenstoffatom hat bereits vier Bindungen, deshalb heißen sie gesättigt. Sie folgen der Formel C n H zwei n plus zwei. Methan, Ethan und Propan bilden die homologe Reihe."
    },
    {
      id: "s3", theme: "cream", type: "diagram", section: "Alkene",
      kicker: "UNGESÄTTIGT",
      title: "Die Doppelbindung",
      art: { kind: "alkene" },
      note: "CₙH₂ₙ · Bromwasser wird entfärbt.",
      narr: "Alkene haben eine Doppelbindung. Sie sind ungesättigt, weil weitere Atome addiert werden können. Ethen hat die Formel C zwei H vier. Eine braune Bromlösung wird von Alkenen entfärbt – das ist der typische Nachweis für eine Doppelbindung."
    },
    {
      id: "s4", theme: "cream", type: "diagram", section: "Alkohole",
      kicker: "DIE OH-GRUPPE",
      title: "Ethanol",
      art: { kind: "alcohol" },
      note: "–OH ist die funktionelle Gruppe der Alkohole.",
      narr: "Ersetzt man ein Wasserstoffatom durch eine Hydroxylgruppe, entsteht ein Alkohol. Die OH-Gruppe bestimmt die Eigenschaften. Ethanol ist der bekannteste Vertreter. Methanol ist dagegen schon in kleinen Mengen lebensgefährlich."
    },
    {
      id: "s5", theme: "cream", type: "table", section: "Vergleich",
      kicker: "AUF EINEN BLICK",
      title: "Die drei Familien",
      head: ["Familie", "Merkmal", "Formel", "Nachweis"],
      rows: [
        ["Alkane", "Einfachbindung", "CₙH₂ₙ₊₂", "brennen zu CO₂ + H₂O"],
        ["Alkene", "Doppelbindung", "CₙH₂ₙ", "Bromwasser entfärbt"],
        ["Alkohole", "OH-Gruppe", "CₙH₂ₙ₊₁OH", "Wasserstoffbrücken"]
      ],
      note: "Die funktionelle Gruppe entscheidet über die Eigenschaften.",
      narr: "Damit hast du den Überblick. Alkane erkennt man an der Einfachbindung und der Formel C n H zwei n plus zwei. Alkene an der Doppelbindung und am Bromwasser-Nachweis. Alkohole an der OH-Gruppe, die Wasserstoffbrücken bildet."
    },
    {
      id: "s6", theme: "cream", type: "cards", section: "Alltag",
      kicker: "WOHER KENNST DU DAS?",
      title: "Organik im Alltag",
      cards: [
        { tag: "Brennstoff", title: "Erdgas", text: "Methan – das einfachste Alkan.", tone: "" },
        { tag: "Kunststoff", title: "Polyethylen", text: "Aus Ethen polymerisiert.", tone: "lime" },
        { tag: "Lösungsmittel", title: "Ethanol", text: "Desinfektion und Genussmittel – aber ein Nervengift.", tone: "violet" }
      ],
      note: "Kohlenstoff ist der Baustein fast aller organischen Stoffe.",
      narr: "Organik ist Alltag. Erdgas ist vor allem Methan. Polyethylen entsteht aus Ethen und steckt in Folien und Flaschen. Ethanol nutzt man als Lösungsmittel und Desinfektionsmittel. Aber Vorsicht: Alkohol ist ein Nervengift."
    },
    {
      id: "s7", theme: "lime", type: "recap", section: "Zusammenfassung",
      kicker: "DAS WICHTIGSTE",
      title: "Organik in drei Sätzen",
      items: [
        { k: "01", title: "Alkane sind gesättigt", text: "Nur Einfachbindungen, CₙH₂ₙ₊₂." },
        { k: "02", title: "Alkene haben eine Doppelbindung", text: "Bromwasser wird entfärbt." },
        { k: "03", title: "Alkohole tragen –OH", text: "Die Gruppe entscheidet über die Eigenschaften." }
      ],
      narr: "Fasse zusammen: Alkane sind gesättigt und folgen C n H zwei n plus zwei. Alkene haben eine Doppelbindung und entfärben Bromwasser. Alkohole tragen eine OH-Gruppe. Die funktionelle Gruppe entscheidet über die Eigenschaften."
    },
    {
      id: "s8", theme: "green", type: "outro", section: "Weiterlernen",
      kicker: "CHEMIELAB",
      titleLines: ["Jetzt du."],
      sub: "Strukturformeln, Alkane, Alkene und Alkohole – interaktiv üben.",
      chips: ["Alkane", "Alkene", "Ethanol"],
      cta: "ChemieLab · Klasse 9",
      narr: "Willst du Strukturformeln selbst zeichnen? Auf ChemieLab findest du interaktive Beispiele, den Bromwasser-Nachweis und Quizfragen. Starte mit den Alkanen."
    }
  ]
};
