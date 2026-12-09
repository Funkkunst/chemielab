export default {
  id: "deep-elektro",
  series: "deep",
  episode: 8,
  title: "Galvanische Zelle & Elektrolyse",
  subtitle: "Wie Redox zu Strom wird – und wie Strom Redox erzwingt.",
  duration: "ca. 2:10",
  accent: "#0f766e",
  topic: "elektrochemie",
  scenes: [
    {
      id: "s1", theme: "ink", type: "hero", section: "Einstieg",
      kicker: "CHEMIELAB · PRÜFUNGSTRAINING 08",
      titleLines: ["Strom aus", "<em>Redox.</em>"],
      sub: "Anode, Kathode, Spannung und Elektrolyse – die zwei Richtungen der Elektrochemie.",
      tags: ["Klasse 9 · G9", "Elektrochemie", "Training 08 / 08"],
      art: { kind: "cell" },
      narr: "Jede Batterie ist eine kontrollierte Redoxreaktion. Und jede Elektrolyse ist eine Redoxreaktion, die mit Strom erzwungen wird. In den nächsten zwei Minuten lernst du beide Richtungen und die wichtigsten Begriffe."
    },
    {
      id: "s2", theme: "cream", type: "diagram", section: "Galvanische Zelle",
      kicker: "CHEMIE WIRD STROM",
      title: "Das Daniell-Element",
      art: { kind: "cell" },
      note: "Anode: Oxidation (Zink) · Kathode: Reduktion (Kupfer)",
      narr: "Im Daniell-Element tauchen Zink und Kupfer in Salzlösungen. Zink ist unedler und gibt Elektronen ab. Die Elektronen fließen über einen Draht zum Kupfer. Dort nehmen Kupfer-Ionen sie auf. Chemische Energie wird zu elektrischer Energie."
    },
    {
      id: "s3", theme: "cream", type: "formula", section: "Spannung",
      kicker: "WIE VIEL SPANNUNG?",
      title: "Die Zellspannung",
      lines: ["U = E(Kathode) − E(Anode)", "U = 0,34 V − (−0,76 V)", "U = 1,10 V"],
      note: "Zink −0,76 V · Kupfer +0,34 V",
      narr: "Die Spannung ergibt sich aus den Standardpotenzialen. Kupfer hat plus null Komma drei vier Volt, Zink minus null Komma sieben sechs. Die Differenz ist eins Komma eins null Volt. Je größer der Unterschied, desto mehr Spannung."
    },
    {
      id: "s4", theme: "cream", type: "diagram", section: "Elektrolyse",
      kicker: "STROM WIRD CHEMIE",
      title: "Die Umkehrung",
      art: { kind: "electrolysis" },
      note: "2 H₂O → 2 H₂ + O₂ · Verhältnis 2 : 1",
      narr: "Bei der Elektrolyse wird die Redoxreaktion mit Strom erzwungen. Sie ist die Umkehrung der galvanischen Zelle. Bei Wasser entsteht am Minuspol Wasserstoff und am Pluspol Sauerstoff, im Volumenverhältnis zwei zu eins."
    },
    {
      id: "s5", theme: "cream", type: "table", section: "Vergleich",
      kicker: "ZWEI RICHTUNGEN",
      title: "Zelle und Elektrolyse",
      head: ["", "Galvanische Zelle", "Elektrolyse"],
      rows: [
        ["Energie", "liefert Strom", "braucht Strom"],
        ["Anode", "Oxidation", "Oxidation"],
        ["Kathode", "Reduktion", "Reduktion"],
        ["Beispiel", "Batterie, Akku", "Wasserstoff, Galvanisieren"]
      ],
      note: "Anode und Kathode bleiben gleich – nur die Energierichtung wechselt.",
      narr: "Beide Systeme gehorchen derselben Regel: An der Anode läuft die Oxidation, an der Kathode die Reduktion. Der Unterschied ist die Energierichtung. Die galvanische Zelle liefert Strom. Die Elektrolyse verbraucht Strom."
    },
    {
      id: "s6", theme: "cream", type: "cards", section: "Anwendung",
      kicker: "ELEKTROCHEMIE IM ALLTAG",
      title: "Wofür braucht man das?",
      cards: [
        { tag: "Energie", title: "Wasserstoff", text: "Windstrom wird chemisch gespeichert.", tone: "lime" },
        { tag: "Technik", title: "Galvanisieren", text: "Eine Metallschicht schützt vor Korrosion.", tone: "" },
        { tag: "Industrie", title: "Aluminium", text: "Strom gewinnt das Metall aus Al₂O₃.", tone: "" }
      ],
      note: "Jede Batterie und jeder Akku nutzt dieses Prinzip.",
      narr: "Elektrochemie ist Technik von morgen. Mit überschüssigem Windstrom lässt sich Wasserstoff erzeugen und später wieder in Energie umwandeln. Beim Galvanisieren schützt eine dünne Metallschicht vor Rost. Und Aluminium wird erst durch Elektrolyse wirtschaftlich gewinnbar."
    },
    {
      id: "s7", theme: "lime", type: "recap", section: "Zusammenfassung",
      kicker: "DAS WICHTIGSTE",
      title: "Elektro in drei Sätzen",
      items: [
        { k: "01", title: "Anode = Oxidation", text: "Kathode = Reduktion. Immer." },
        { k: "02", title: "Die Zelle liefert Strom", text: "Die Elektrolyse verbraucht Strom." },
        { k: "03", title: "Spannung ist Potenzialdifferenz", text: "U = E(Kathode) − E(Anode)." }
      ],
      narr: "Fasse zusammen: An der Anode wird oxidiert, an der Kathode reduziert. Die galvanische Zelle liefert Strom, die Elektrolyse braucht Strom. Und die Spannung ist die Differenz der Standardpotenziale."
    },
    {
      id: "s8", theme: "green", type: "outro", section: "Weiterlernen",
      kicker: "CHEMIELAB",
      titleLines: ["Jetzt du."],
      sub: "Galvanische Zelle, Elektrolyse und Spannungen – interaktiv auf ChemieLab.",
      chips: ["Zelle", "Elektrolyse", "Redox"],
      cta: "ChemieLab · Klasse 9",
      narr: "Willst du Elektrochemie selbst verstehen? Auf ChemieLab findest du Erklärseiten, ein Labor mit Elektrolyse und Quizfragen. Starte mit der galvanischen Zelle."
    }
  ]
};
