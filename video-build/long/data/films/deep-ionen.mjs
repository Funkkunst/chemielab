export default {
  id: "deep-ionen",
  series: "deep",
  episode: 2,
  title: "Ionen & Salze verstehen",
  subtitle: "Elektronenübergang, Ionengitter, Schmelzpunkt – in zwei Minuten.",
  duration: "ca. 2:00",
  accent: "#0d7d8c",
  topic: "bindung",
  scenes: [
    {
      id: "s1", theme: "ink", type: "hero", section: "Einstieg",
      kicker: "CHEMIELAB · PRÜFUNGSTRAINING 02",
      titleLines: ["Ionen", "<em>und Salze.</em>"],
      sub: "Warum Kochsalz bei 801 °C schmilzt, spröde ist und Strom leitet – aber nur gelöst.",
      tags: ["Klasse 9 · G9", "Ionenbindung", "Training 02 / 08"],
      art: { kind: "transfer" },
      narr: "Kochsalz schmilzt erst bei achthundert Grad Celsius, ist spröde und leitet Strom nur gelöst. All das folgt aus einer einzigen Idee: Elektronen wandern von einem Atom zum anderen. Willkommen beim Prüfungstraining zur Ionenbindung."
    },
    {
      id: "s2", theme: "cream", type: "diagram", section: "Ionenbildung",
      kicker: "DER ELEKTRONENÜBERGANG",
      title: "Natrium trifft Chlor",
      art: { kind: "transfer" },
      note: "Na → Na⁺ + e⁻ · Cl + e⁻ → Cl⁻",
      narr: "Natrium hat ein Valenzelektron zu viel, Chlor eines zu wenig. Natrium gibt sein äußeres Elektron an Chlor ab. So entstehen zwei Ionen: positiv geladenes Natrium und negativ geladenes Chlorid."
    },
    {
      id: "s3", theme: "cream", type: "formula", section: "Ladungen",
      kicker: "KATIONEN UND ANIONEN",
      title: "Positiv und negativ",
      lines: ["Na → Na⁺ + e⁻", "Cl + e⁻ → Cl⁻", "Mg → Mg²⁺ + 2 e⁻", "O + 2 e⁻ → O²⁻"],
      note: "Metalle bilden Kationen, Nichtmetalle Anionen.",
      narr: "Positiv geladene Ionen heißen Kationen, negativ geladene Anionen. Metalle geben Elektronen ab und werden positiv. Nichtmetalle nehmen Elektronen auf und werden negativ. Magnesium gibt zwei Elektronen ab, Sauerstoff nimmt zwei auf."
    },
    {
      id: "s4", theme: "cream", type: "diagram", section: "Ionengitter",
      kicker: "KEIN EINZELNES MOLEKÜL",
      title: "Das Ionengitter",
      art: { kind: "lattice" },
      note: "Jedes Na⁺ ist von sechs Cl⁻ umgeben – und umgekehrt.",
      narr: "Die entgegengesetzten Ladungen ziehen sich an. Es entsteht ein Ionengitter: Jedes Natrium-Ion ist von sechs Chlorid-Ionen umgeben und umgekehrt. Die Formel NaCl zeigt nur das Verhältnis eins zu eins."
    },
    {
      id: "s5", theme: "cream", type: "cards", section: "Eigenschaften",
      kicker: "DARUM IST SALZ SO",
      title: "Drei Eigenschaften, ein Grund",
      cards: [
        { tag: "Schmelzpunkt", title: "sehr hoch", text: "Die elektrostatischen Kräfte im Gitter sind stark.", tone: "" },
        { tag: "Mechanik", title: "spröde", text: "Beim Verschieben stoßen gleich geladene Ionen ab.", tone: "coral" },
        { tag: "Strom", title: "nur beweglich", text: "Gelöst oder geschmolzen können Ionen wandern.", tone: "lime" }
      ],
      note: "Festes Salz leitet nicht – die Ionen sitzen fest.",
      narr: "Diese Struktur erklärt alles. Hoher Schmelzpunkt, weil das Gitter stark zusammenhält. Spröde, weil beim Verschieben gleich geladene Ionen aufeinandertreffen. Strom leitet Salz nur gelöst oder geschmolzen, wenn die Ionen beweglich sind."
    },
    {
      id: "s6", theme: "cream", type: "table", section: "Formeln",
      kicker: "LADUNGEN AUSGLEICHEN",
      title: "Welche Formel ist richtig?",
      head: ["Verbindung", "Ionen", "Summenformel"],
      rows: [
        ["Natriumchlorid", "Na⁺ + Cl⁻", "NaCl"],
        ["Magnesiumoxid", "Mg²⁺ + O²⁻", "MgO"],
        ["Calciumchlorid", "Ca²⁺ + 2 Cl⁻", "CaCl₂"],
        ["Aluminiumoxid", "2 Al³⁺ + 3 O²⁻", "Al₂O₃"]
      ],
      note: "Im Salz muss die Summe der Ladungen null sein.",
      narr: "Die Summenformel folgt aus dem Ladungsausgleich. Natrium plus und Chlorid minus ergeben eins zu eins. Calcium ist zweifach positiv, also braucht es zwei Chlorid-Ionen. Aluminiumoxid braucht zwei Aluminium und drei Sauerstoff-Ionen."
    },
    {
      id: "s7", theme: "lime", type: "recap", section: "Zusammenfassung",
      kicker: "DAS WICHTIGSTE",
      title: "Ionen in drei Sätzen",
      items: [
        { k: "01", title: "Elektronen wandern", text: "Metall gibt ab, Nichtmetall nimmt auf." },
        { k: "02", title: "Ionen bilden ein Gitter", text: "Nicht einzelne Moleküle, sondern ein Kristall." },
        { k: "03", title: "Eigenschaften folgen aus dem Gitter", text: "Hart, spröde, hoher Schmelzpunkt, leitfähig nur bewegt." }
      ],
      narr: "Fasse zusammen: Ionen entstehen durch Elektronenübergang. Sie bilden ein Gitter, kein einzelnes Molekül. Und daraus folgen die typischen Salzeigenschaften: hart, spröde, hoher Schmelzpunkt und Stromleitung nur im gelösten oder geschmolzenen Zustand."
    },
    {
      id: "s8", theme: "green", type: "outro", section: "Weiterlernen",
      kicker: "CHEMIELAB",
      titleLines: ["Jetzt du."],
      sub: "Ionenbildung, Gitter und Salzeigenschaften – interaktiv üben.",
      chips: ["Ionen üben", "Gitter verstehen", "Formeln"],
      cta: "ChemieLab · Klasse 9",
      narr: "Willst du Ionenformeln selbst üben? Auf ChemieLab findest du interaktive Beispiele, ein Salz-Quiz und das Experimentlabor. Starte mit der Ionenbindung."
    }
  ]
};
