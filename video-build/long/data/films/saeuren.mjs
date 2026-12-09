export default {
  id: "saeuren",
  episode: 4,
  title: "Säuren, Basen & Energie",
  subtitle: "Vom pH-Wert zur Neutralisation – und was Reaktionen antreibt.",
  duration: "ca. 3:45",
  accent: "#6d4df6",
  topic: "saeuren-basen",
  scenes: [
    {
      id: "s1", theme: "ink", type: "hero", section: "Einstieg",
      kicker: "CHEMIELAB · LERNVIDEO 04",
      titleLines: ["Sauer, basisch,", "<em>neutral.</em>"],
      sub: "pH-Wert, Indikatoren, Neutralisation – und warum manche Reaktionen Energie liefern.",
      tags: ["Klasse 9 · G9", "Säuren & Basen", "Folge 04 / 05"],
      art: { kind: "ph", markers: [{ value: 2.4, label: "Zitrone" }, { value: 7, label: "Wasser" }, { value: 13, label: "Natronlauge" }] },
      narr: "Säuren und Basen begegnen dir jeden Tag: im Essig, im Mineralwasser, in der Seife und im Magen. Mit dem pH-Wert kannst du ihre Stärke messen. Und mit einer Neutralisation wieder aufheben. Danach klären wir, warum manche Reaktionen Energie liefern und andere Energie brauchen."
    },
    {
      id: "s2", theme: "cream", type: "split", section: "Definition",
      kicker: "NACH BRØNSTED",
      title: "Protonen geben und nehmen",
      panels: [
        { label: "Säure", big: "H⁺ abgeben", text: "Protonendonator. In Wasser entsteht H₃O⁺.", tone: "violet" },
        { label: "Base", big: "H⁺ aufnehmen", text: "Protonenakzeptor. In Wasser entsteht OH⁻.", tone: "blue" }
      ],
      note: "Säure + Base reagieren zu Salz + Wasser.",
      narr: "Nach Brønsted ist eine Säure ein Protonendonator. Sie gibt ein Wasserstoff-Ion, also ein Proton, ab. Eine Base ist ein Protonenakzeptor. In Wasser entstehen dabei Oxonium-Ionen oder Hydroxid-Ionen. Diese Definition funktioniert für alle Säuren und Basen im Lehrplan."
    },
    {
      id: "s3", theme: "cream", type: "table", section: "Nachweis",
      kicker: "INDIKATOREN",
      title: "Farbe verrät den pH-Wert",
      head: ["Indikator", "Säure", "neutral", "Base"],
      rows: [
        ["Lackmus", "rot", "violett", "blau"],
        ["Phenolphthalein", "farblos", "farblos", "rot"],
        ["Universalindikator", "rot–orange", "grün", "blau–violett"]
      ],
      note: "Nie probieren – Säuren und Basen sind ätzend.",
      narr: "Säuren erkennst du sicher mit Indikatoren. Lackmus wird in Säuren rot und in Basen blau. Phenolphthalein bleibt in Säuren farblos und wird in Basen pink. Universalindikator zeigt viele Zwischenfarben und ist deshalb für den pH-Wert besonders nützlich."
    },
    {
      id: "s4", theme: "cream", type: "diagram", section: "pH-Skala",
      kicker: "VON 0 BIS 14",
      title: "Der pH-Wert",
      art: { kind: "ph", markers: [{ value: 2.4, label: "Zitrone" }, { value: 5, label: "Kaffee" }, { value: 7, label: "Wasser" }, { value: 9, label: "Seife" }, { value: 13.5, label: "Natronlauge" }] },
      note: "pH 7 ist neutral · darunter sauer · darüber basisch",
      narr: "Die pH-Skala reicht von null bis vierzehn. Sieben ist neutral, zum Beispiel reines Wasser. Alles darunter ist sauer: Zitronensaft liegt bei zwei Komma vier, Essig bei drei, Kaffee bei fünf. Alles über sieben ist basisch: Seife bei neun, Natronlauge bei dreizehn bis vierzehn."
    },
    {
      id: "s5", theme: "ink", type: "statement", section: "Logarithmus",
      kicker: "JEDE STUFE IST FAKTOR ZEHN",
      value: "10×",
      valueNote: "pro pH-Stufe",
      sub: "pH 3 bedeutet zehnmal so viele Oxonium-Ionen wie pH 4 – und hundertmal so viele wie pH 5. Die Skala ist logarithmisch, deshalb sind kleine Unterschiede größer, als sie aussehen.",
      narr: "Die pH-Skala ist logarithmisch. Ein Unterschied von einer Stufe bedeutet den Faktor zehn. Eine Lösung mit pH drei hat also zehnmal so viele Oxonium-Ionen wie eine mit pH vier und hundertmal so viele wie eine mit pH fünf. Kleine Zahlen bedeuten viel Säure."
    },
    {
      id: "s6", theme: "cream", type: "formula", section: "Neutralisation",
      kicker: "SÄURE TRIFFT BASE",
      title: "Salz und Wasser",
      lines: ["Säure + Base → Salz + Wasser", "HCl + NaOH → NaCl + H₂O", "H₃O⁺ + OH⁻ → 2 H₂O"],
      note: "Die Lösung erwärmt sich – Neutralisation ist exotherm.",
      narr: "Gibt man eine Base zu einer Säure, verschwinden die typischen Eigenschaften beider. Es entsteht ein Salz und Wasser. Bei Salzsäure und Natronlauge ist das Natriumchlorid, also Kochsalz. Die Oxonium-Ionen und Hydroxid-Ionen reagieren dabei zu Wasser."
    },
    {
      id: "s7", theme: "cream", type: "table", section: "Salzbildung",
      kicker: "WELCHES SALZ ENTSTEHT?",
      title: "Metall und Säurerest",
      head: ["Säure", "Base", "Salz"],
      rows: [
        ["HCl", "NaOH", "NaCl · Natriumchlorid"],
        ["H₂SO₄", "Ca(OH)₂", "CaSO₄ · Calciumsulfat"],
        ["HNO₃", "KOH", "KNO₃ · Kaliumnitrat"],
        ["CH₃COOH", "NaOH", "CH₃COONa · Natriumacetat"]
      ],
      note: "Der Name des Salzes kommt aus Metall und Säurerest.",
      narr: "Welches Salz entsteht, verrät die Kombination. Salzsäure mit Natronlauge ergibt Natriumchlorid. Schwefelsäure mit Calciumhydroxid ergibt Calciumsulfat. Salpetersäure mit Kaliumhydroxid ergibt Kaliumnitrat. Der Name des Salzes setzt sich aus dem Metall der Base und dem Säurerest zusammen."
    },
    {
      id: "s8", theme: "cream", type: "cards", section: "Alltag",
      kicker: "NEUTRALISATION IM ALLTAG",
      title: "Säure wird neutralisiert",
      cards: [
        { tag: "Magen", title: "Sodbrennen", text: "Basische Tabletten binden überschüssige Magensäure.", tone: "violet" },
        { tag: "Mund", title: "Zahnpasta", text: "Sie neutralisiert Säuren und schützt den Zahnschmelz.", tone: "" },
        { tag: "Haushalt", title: "Kalk entfernen", text: "Säure löst Kalk – deshalb keine Säure in Marmor.", tone: "coral" }
      ],
      note: "Auch saurer Regen wird von basischen Böden teilweise neutralisiert.",
      narr: "Im Alltag hilft Neutralisation ständig. Bei Sodbrennen neutralisieren basische Tabletten die überschüssige Magensäure. Zahnpasta neutralisiert Säuren im Mund. Und Kalk lässt sich mit Säure entfernen, weil dabei Kohlendioxid entsteht. Aber Vorsicht: Säure greift auch Marmor und Metall an."
    },
    {
      id: "s9", theme: "cream", type: "split", section: "Energie",
      kicker: "ENERGIE WIRD UMGESETZT",
      title: "Exotherm oder endotherm?",
      panels: [
        { label: "exotherm", big: "Energie frei", text: "Die Umgebung erwärmt sich. ΔH ist negativ. Beispiel: Verbrennung.", tone: "coral" },
        { label: "endotherm", big: "Energie nötig", text: "Die Umgebung kühlt ab. ΔH ist positiv. Beispiel: Fotosynthese.", tone: "blue" }
      ],
      note: "Keine Reaktion ohne Energieänderung.",
      narr: "Jede chemische Reaktion ist mit einer Energieänderung verbunden. Gibt sie Energie ab, heißt sie exotherm. Die Umgebung erwärmt sich, und die Enthalpieänderung Delta H ist negativ. Nimmt sie Energie auf, ist sie endotherm. Dann kühlt die Umgebung ab und Delta H ist positiv."
    },
    {
      id: "s10", theme: "cream", type: "diagram", section: "Energieprofil",
      kicker: "DER WEG ZUM PRODUKT",
      title: "Edukte, Hürde, Produkte",
      art: { kind: "energy", mode: "exo" },
      note: "Die Differenz zwischen Edukten und Produkten wird als Wärme frei.",
      narr: "Ein Energieprofil macht das sichtbar. Links liegen die Edukte, rechts die Produkte. Dazwischen liegt eine Hürde: die Aktivierungsenergie. Bei einer exothermen Reaktion liegen die Produkte energetisch tiefer. Die Differenz wird als Wärme frei."
    },
    {
      id: "s11", theme: "cream", type: "diagram", section: "Katalyse",
      kicker: "DIE ABKÜRZUNG",
      title: "Ein Katalysator senkt die Hürde",
      art: { kind: "energy", mode: "catalyst" },
      note: "Die Energiebilanz bleibt gleich – nur der Weg wird leichter.",
      narr: "Fast jede Reaktion braucht eine Startenergie. Ein Katalysator senkt diese Aktivierungsenergie. Er bietet einen leichteren Weg über die Hürde. Dadurch läuft die Reaktion schneller. Die Energiebilanz bleibt aber gleich, und der Katalysator wird nicht verbraucht."
    },
    {
      id: "s12", theme: "cream", type: "cards", section: "Anwendung",
      kicker: "KATALYSATOREN IM ALLTAG",
      title: "Beschleuniger",
      cards: [
        { tag: "Auto", title: "Abgaskatalysator", text: "Wandelt Schadstoffe in harmlose Gase um.", tone: "" },
        { tag: "Körper", title: "Enzyme", text: "Katalase baut Wasserstoffperoxid blitzschnell ab.", tone: "lime" },
        { tag: "Industrie", title: "Haber-Bosch", text: "Eisenkatalysator macht Ammoniak für Dünger.", tone: "" }
      ],
      note: "Katalysatoren machen Reaktionen schneller, nicht ergiebiger.",
      narr: "Katalysatoren sind überall. Der Katalysator im Auto wandelt Schadstoffe um. Enzyme im Körper spalten Nährstoffe und bauen giftiges Wasserstoffperoxid ab. Und bei der Haber-Bosch-Synthese entsteht mit einem Eisenkatalysator Ammoniak für Düngemittel."
    },
    {
      id: "s13", theme: "lime", type: "recap", section: "Zusammenfassung",
      kicker: "DAS WICHTIGSTE",
      title: "Säure, Base, Energie",
      items: [
        { k: "01", title: "Säure gibt Protonen ab", text: "Base nimmt Protonen auf. pH 7 ist neutral." },
        { k: "02", title: "Neutralisation bildet Salz und Wasser", text: "Dabei wird Energie frei." },
        { k: "03", title: "Katalysatoren senken die Hürde", text: "Sie beschleunigen, ohne die Bilanz zu ändern." }
      ],
      narr: "Fasse zusammen: Säuren geben Protonen ab, Basen nehmen sie auf. Der pH-Wert beschreibt die Stärke. Neutralisation bildet Salz und Wasser. Und Katalysatoren senken die Aktivierungsenergie, ohne die Energiebilanz zu verändern."
    },
    {
      id: "s14", theme: "green", type: "outro", section: "Weiterlernen",
      kicker: "CHEMIELAB",
      titleLines: ["Jetzt du."],
      sub: "pH-Wert, Indikatoren, Neutralisation und Energieprofile – interaktiv üben.",
      chips: ["pH-Wert", "Neutralisation", "Katalyse"],
      cta: "ChemieLab · Klasse 9",
      narr: "Willst du pH-Werte und Neutralisation selbst üben? Auf ChemieLab findest du interaktive Erklärseiten, ein Labor mit Indikatoren und Quizfragen mit Sofort-Feedback. Starte mit Säuren und Basen."
    }
  ]
};
