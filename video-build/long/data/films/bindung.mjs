export default {
  id: "bindung",
  episode: 2,
  title: "Ionen, Moleküle & Metalle",
  subtitle: "Warum Salz hart, Wasser flüssig und Kupfer leitfähig ist.",
  duration: "ca. 3:35",
  accent: "#0d7d8c",
  topic: "bindung",
  scenes: [
    {
      id: "s1", theme: "ink", type: "hero", section: "Einstieg",
      kicker: "CHEMIELAB · LERNVIDEO 02",
      titleLines: ["Ionen, Moleküle", "<em>und Metalle.</em>"],
      sub: "Drei Bindungstypen erklären, warum Salz hart, Wasser flüssig und Kupfer leitfähig ist.",
      tags: ["Klasse 9 · G9", "Chemische Bindung", "Folge 02 / 05"],
      art: { kind: "molecule", atoms: [{ el: "O", x: 50, y: 50, r: 16 }, { el: "H", x: 24, y: 30, r: 10 }, { el: "H", x: 76, y: 30, r: 10 }], bonds: [[0, 1, 1], [0, 2, 1]], caption: "Wasser · H₂O" },
      narr: "Warum ist Salz hart und spröde, Wasser dagegen flüssig, und Kupfer leitet Strom? Die Antwort steckt in drei Bindungstypen: Ionenbindung, Elektronenpaarbindung und Metallbindung. In den nächsten vier Minuten lernst du, wie sie entstehen und woran du sie erkennst."
    },
    {
      id: "s2", theme: "cream", type: "cards", section: "Grundlage",
      kicker: "DIE EDELGASREGEL",
      title: "Atome wollen eine volle Schale",
      cards: [
        { tag: "1 Valenzelektron", title: "abgeben", text: "Natrium gibt sein äußeres Elektron ab.", tone: "coral" },
        { tag: "7 Valenzelektronen", title: "aufnehmen", text: "Chlor nimmt ein Elektron auf.", tone: "" },
        { tag: "8 Valenzelektronen", title: "zufrieden", text: "Edelgase reagieren kaum.", tone: "lime" }
      ],
      note: "Fast jede Bindung lässt sich mit diesem Ziel erklären.",
      narr: "Erinnere dich: Atome streben eine volle Außenschale an. Natrium hat ein Valenzelektron zu viel, Chlor hat eines zu wenig. Beide erreichen die Edelgaskonfiguration besonders einfach, wenn Natrium sein Elektron an Chlor abgibt. Genau das passiert bei der Ionenbindung."
    },
    {
      id: "s3", theme: "cream", type: "diagram", section: "Ionenbildung",
      kicker: "NATRIUM TRIFFT CHLOR",
      title: "Ein Elektron wechselt den Besitzer",
      art: { kind: "transfer" },
      note: "Na → Na⁺ + e⁻ · Cl + e⁻ → Cl⁻",
      narr: "Natrium gibt sein äußeres Elektron ab und wird zum positiv geladenen Natrium-Ion. Chlor nimmt dieses Elektron auf und wird zum negativ geladenen Chlorid-Ion. Aus zwei neutralen Atomen sind zwei Ionen geworden, die sich gegenseitig anziehen."
    },
    {
      id: "s4", theme: "ink", type: "formula", section: "Ionen",
      kicker: "KATIONEN UND ANIONEN",
      title: "Positiv und negativ",
      lines: ["Na → Na⁺ + e⁻", "Cl + e⁻ → Cl⁻", "Mg → Mg²⁺ + 2 e⁻"],
      note: "Kationen sind positiv, Anionen negativ. Die Ladung steht oben rechts.",
      narr: "Positiv geladene Ionen heißen Kationen, negativ geladene heißen Anionen. Metalle geben Elektronen ab und bilden Kationen. Nichtmetalle nehmen Elektronen auf und bilden Anionen. Magnesium gibt sogar zwei Elektronen ab und wird doppelt positiv geladen."
    },
    {
      id: "s5", theme: "cream", type: "diagram", section: "Ionengitter",
      kicker: "KEIN EINZELNES MOLEKÜL",
      title: "Das Ionengitter",
      art: { kind: "lattice" },
      note: "Jedes Na⁺ ist von sechs Cl⁻ umgeben – und umgekehrt.",
      narr: "Die entgegengesetzten Ladungen ziehen sich an. Es entsteht kein einzelnes Natriumchlorid-Molekül, sondern ein Ionengitter. Jedes Natrium-Ion ist von sechs Chlorid-Ionen umgeben und umgekehrt. Die Summenformel NaCl gibt nur das Verhältnis eins zu eins an."
    },
    {
      id: "s6", theme: "cream", type: "cards", section: "Salze",
      kicker: "EIGENSCHAFTEN VON SALZEN",
      title: "Hart, spröde, leitfähig",
      cards: [
        { tag: "Schmelzpunkt", title: "sehr hoch", text: "Die Ionen sitzen fest im Gitter.", tone: "" },
        { tag: "Mechanik", title: "spröde", text: "Verschiebt man Ebenen, stoßen gleiche Ladungen ab.", tone: "coral" },
        { tag: "Strom", title: "nur gelöst", text: "Im festen Gitter sind Ionen unbeweglich.", tone: "lime" }
      ],
      note: "Salz leitet Strom erst geschmolzen oder gelöst.",
      narr: "Diese Struktur erklärt die Eigenschaften von Salzen. Sie haben hohe Schmelzpunkte, weil das Gitter fest zusammenhält. Sie sind spröde, weil beim Verschieben gleich geladene Ionen aufeinandertreffen. Und sie leiten Strom nur gelöst oder geschmolzen, wenn die Ionen beweglich sind."
    },
    {
      id: "s7", theme: "cream", type: "diagram", section: "Moleküle",
      kicker: "ELEKTRONENPAARBINDUNG",
      title: "Teilen statt schenken",
      art: { kind: "molecule", atoms: [{ el: "Cl", x: 32, y: 52, r: 15 }, { el: "Cl", x: 68, y: 52, r: 15 }], bonds: [[0, 1, 1]], caption: "Chlormolekül Cl₂ · ein gemeinsames Elektronenpaar" },
      note: "Zwei Nichtmetalle teilen sich ein Elektronenpaar.",
      narr: "Zwei Chloratome können einander kein Elektron schenken, denn beide wollen eines aufnehmen. Stattdessen teilen sie ein Elektronenpaar. So entsteht eine Elektronenpaarbindung. Das gemeinsame Paar hält die beiden Atome zusammen und wird in der Strukturformel als Strich gezeichnet."
    },
    {
      id: "s8", theme: "cream", type: "formula", section: "Strukturformeln",
      kicker: "VOM MOLEKÜL ZUR FORMEL",
      title: "So zeichnest du Moleküle",
      lines: ["H–H", "O=O", "H–O–H", "O=C=O"],
      note: "H: 1 Bindung · O: 2 · N: 3 · C: 4",
      narr: "Die Zahl der Bindungen folgt aus der Edelgasregel. Wasserstoff braucht zwei Elektronen, also eine Bindung. Sauerstoff braucht acht, also zwei Bindungen. Stickstoff bildet drei, Kohlenstoff vier. Damit kannst du fast jedes Molekül zeichnen."
    },
    {
      id: "s9", theme: "ink", type: "diagram", section: "Polarität",
      kicker: "WARUM LÖST WASSER SALZ?",
      title: "Polare Bindungen",
      art: { kind: "molecule", atoms: [{ el: "O", x: 48, y: 48, r: 17 }, { el: "H", x: 22, y: 28, r: 10 }, { el: "H", x: 74, y: 28, r: 10 }], bonds: [[0, 1, 1], [0, 2, 1]], caption: "Sauerstoff zieht die Elektronen stärker an – Wasser ist ein Dipol." },
      note: "Gleiche Ladungen stoßen ab, ungleiche ziehen an.",
      narr: "Sauerstoff zieht Elektronen stärker an als Wasserstoff. Deshalb ist Wasser ein Dipol: Der Sauerstoff ist leicht negativ, die Wasserstoffseite leicht positiv. Diese Ladungsverteilung erklärt, warum Wasser so gut Salze und Zucker löst."
    },
    {
      id: "s10", theme: "cream", type: "diagram", section: "Metalle",
      kicker: "METALLBINDUNG",
      title: "Das Elektronengas",
      art: { kind: "metal" },
      note: "Positive Atomrümpfe + frei bewegliche Elektronen",
      narr: "In Metallen geben die Atome ihre Valenzelektronen an ein gemeinsames Elektronengas ab. Zurück bleiben positiv geladene Atomrümpfe. Die Anziehung zwischen beiden hält das Metallgitter zusammen. Weil die Elektronen frei beweglich sind, leiten Metalle Strom und Wärme."
    },
    {
      id: "s11", theme: "cream", type: "cards", section: "Legierungen",
      kicker: "METALLE MISCHEN",
      title: "Legierungen sind besser",
      cards: [
        { tag: "Eisen + Kohlenstoff", title: "Stahl", text: "härter und belastbarer als reines Eisen", tone: "" },
        { tag: "Kupfer + Zink", title: "Messing", text: "goldfarben, gut verformbar", tone: "lime" },
        { tag: "Kupfer + Zinn", title: "Bronze", text: "hart, korrosionsbeständig, glockenfähig", tone: "" }
      ],
      note: "Legierungen kombinieren die Stärken ihrer Metalle.",
      narr: "Mischt man Metalle im flüssigen Zustand, entstehen Legierungen. Stahl ist Eisen mit Kohlenstoff. Messing besteht aus Kupfer und Zink, Bronze aus Kupfer und Zinn. Legierungen sind oft härter, zäher oder korrosionsbeständiger als die reinen Metalle."
    },
    {
      id: "s12", theme: "cream", type: "table", section: "Vergleich",
      kicker: "DIE DREI BINDUNGSTYPEN",
      title: "Auf einen Blick",
      head: ["Bindung", "Zwischen", "Eigenschaften"],
      rows: [
        ["Ionenbindung", "Metall + Nichtmetall", "hart, spröde, hoher Schmelzpunkt"],
        ["Elektronenpaarbindung", "Nichtmetall + Nichtmetall", "Moleküle, oft flüchtig"],
        ["Metallbindung", "Metall + Metall", "leitfähig, verformbar, glänzend"]
      ],
      note: "Erst geschmolzen oder gelöst leiten Salze – Metalle leiten immer.",
      narr: "Damit hast du die drei Bindungstypen. Ionenbindungen entstehen zwischen Metallen und Nichtmetallen und bilden harte, spröde Salze. Elektronenpaarbindungen verbinden Nichtmetalle zu Molekülen. Metallbindungen machen Metalle leitfähig, glänzend und verformbar."
    },
    {
      id: "s13", theme: "lime", type: "recap", section: "Zusammenfassung",
      kicker: "DAS WICHTIGSTE",
      title: "Drei Bindungen, drei Welten",
      items: [
        { k: "01", title: "Ionen: geben und nehmen", text: "Elektronenübergang führt zum Ionengitter." },
        { k: "02", title: "Moleküle: teilen", text: "Gemeinsame Elektronenpaare halten Atome zusammen." },
        { k: "03", title: "Metalle: delokalisieren", text: "Freie Elektronen machen Metalle leitfähig." }
      ],
      narr: "Fasse zusammen: Ionenbindung heißt Elektronen abgeben und aufnehmen. Elektronenpaarbindung heißt Elektronen teilen. Metallbindung heißt Elektronen gemeinsam nutzen. Drei Prinzipien, die fast alle Stoffeigenschaften erklären."
    },
    {
      id: "s14", theme: "green", type: "outro", section: "Weiterlernen",
      kicker: "CHEMIELAB",
      titleLines: ["Jetzt du."],
      sub: "Ionen, Gitter, Moleküle und Metalle – interaktiv üben mit Sofort-Feedback.",
      chips: ["Ionenbindung", "Strukturformeln", "Metallbindung"],
      cta: "ChemieLab · Klasse 9",
      narr: "Willst du die Bindungstypen selbst unterscheiden lernen? Auf ChemieLab findest du interaktive Erklärseiten, Strukturformeln zum Mitdenken und ein Labor mit echten Versuchsbeobachtungen. Starte mit der Ionenbindung."
    }
  ]
};
