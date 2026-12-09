export default {
  id: "atombau",
  episode: 1,
  title: "Atombau, Periodensystem & Isotope",
  subtitle: "Der Bauplan der Welt – vom Kern bis zum PSE.",
  duration: "ca. 3:40",
  accent: "#0e9f6e",
  topic: "atombau",
  scenes: [
    {
      id: "s1", theme: "ink", type: "hero", section: "Einstieg",
      kicker: "CHEMIELAB · LERNVIDEO 01",
      titleLines: ["Das <em>Atom</em>", "Der Bauplan der Welt."],
      sub: "Kern, Hülle, Ordnungszahl, Periodensystem und Isotope – in vier Minuten.",
      tags: ["Klasse 9 · G9", "Atombau", "Folge 01 / 05"],
      art: { kind: "atom", el: "Na", shells: [2, 8, 1], caption: "Natrium · 11 p⁺ · 12 n · 11 e⁻" },
      narr: "Alles, was du anfassen kannst, besteht aus Atomen. Sie sind so klein, dass eine Million von ihnen nebeneinander nur etwa null Komma eins Millimeter lang wären. In den nächsten vier Minuten lernst du, wie ein Atom aufgebaut ist, was Isotope sind und wie das Periodensystem funktioniert."
    },
    {
      id: "s2", theme: "cream", type: "statement", section: "Größenordnung",
      kicker: "UNVORSTELLBAR KLEIN",
      value: "0,1 mm",
      valueNote: "so lang wären eine Million Atome",
      sub: "Ein Atom besteht aus noch kleineren Bausteinen: Protonen, Neutronen und Elektronen. Sie haben eine Ladung, eine Masse – und sie erklären fast die gesamte Chemie.",
      narr: "Ein Atom ist unvorstellbar klein. Trotzdem besteht es aus noch kleineren Bausteinen: Protonen, Neutronen und Elektronen. Diese drei Teilchen erklären fast alles, was du in der Chemie brauchst. Und obwohl sie winzig sind, haben sie eine Ladung und eine Masse, die man messen kann."
    },
    {
      id: "s3", theme: "cream", type: "diagram", section: "Kern und Hülle",
      kicker: "DER AUFBAU",
      title: "Kern und Hülle",
      art: { kind: "atom", el: "Na", shells: [2, 8, 1], caption: "Der Kern trägt die Masse, die Hülle das Volumen." },
      note: "Nach außen ist das Atom elektrisch neutral.",
      narr: "Im Zentrum sitzt der Atomkern. Dort stecken die positiv geladenen Protonen und die neutralen Neutronen. Außen kreisen die negativ geladenen Elektronen in der Elektronenhülle. Der Kern trägt fast die gesamte Masse, die Hülle fast das gesamte Volumen."
    },
    {
      id: "s4", theme: "cream", type: "table", section: "Elementarteilchen",
      kicker: "DIE DREI BAUSTEINE",
      title: "Proton, Neutron, Elektron",
      head: ["Teilchen", "Ladung", "Masse", "Ort"],
      rows: [
        ["Proton p⁺", "positiv", "1 u", "Atomkern"],
        ["Neutron n", "neutral", "1 u", "Atomkern"],
        ["Elektron e⁻", "negativ", "1/1836 u", "Elektronenhülle"]
      ],
      note: "Protonen und Neutronen sind rund 1836-mal schwerer als ein Elektron.",
      narr: "Protonen sind positiv, Elektronen negativ, Neutronen neutral. Weil sich die Ladungen ausgleichen, ist ein Atom nach außen elektrisch neutral. Die Masse eines Elektrons ist im Vergleich zu einem Proton fast vernachlässigbar. Deshalb rechnet man beim Kern mit Protonen und Neutronen."
    },
    {
      id: "s5", theme: "ink", type: "formula", section: "Ordnungszahl",
      kicker: "DIE ZWEI WICHTIGSTEN ZAHLEN",
      title: "Z und A",
      lines: ["Z = Protonen = Elektronen", "A = Protonen + Neutronen"],
      note: "Kohlenstoff: Z = 6, A = 12 → 6 p⁺, 6 n, 6 e⁻",
      narr: "Zwei Zahlen beschreiben jedes Atom. Die Ordnungszahl Z zählt die Protonen und legt das Element fest. Die Massenzahl A ist die Summe aus Protonen und Neutronen. Kohlenstoff hat Z gleich sechs und A gleich zwölf, also sechs Protonen, sechs Neutronen und sechs Elektronen."
    },
    {
      id: "s6", theme: "cream", type: "diagram", section: "Schalenmodell",
      kicker: "SCHALENMODELL",
      title: "2 – 8 – 8",
      art: { kind: "atom", el: "Na", shells: [2, 8, 1], caption: "Natrium: 2 Elektronen auf K, 8 auf L, 1 auf M." },
      note: "Die äußerste Schale entscheidet über die Reaktivität.",
      narr: "Elektronen halten sich in Schalen auf. Von innen nach außen gilt für Klasse neun meist zwei, acht, acht. Natrium mit elf Elektronen hat also zwei auf der K-Schale, acht auf der L-Schale und ein Valenzelektron auf der M-Schale."
    },
    {
      id: "s7", theme: "cream", type: "cards", section: "Valenzelektronen",
      kicker: "EDELGASREGEL",
      title: "Warum Atome reagieren",
      cards: [
        { tag: "1 Valenzelektron", title: "gibt ab", text: "Alkalimetalle wie Natrium werden positiv.", tone: "coral" },
        { tag: "7 Valenzelektronen", title: "nimmt auf", text: "Halogene wie Chlor werden negativ.", tone: "" },
        { tag: "8 Valenzelektronen", title: "ist voll", text: "Edelgase reagieren kaum.", tone: "lime" }
      ],
      note: "Atome streben eine volle Außenschale an.",
      narr: "Die Elektronen auf der äußersten Schale heißen Valenzelektronen. Sie bestimmen das chemische Verhalten. Atome mit einem Valenzelektron geben es leicht ab. Atome mit sieben nehmen eines auf. Edelgase haben bereits acht und reagieren deshalb kaum."
    },
    {
      id: "s8", theme: "cream", type: "diagram", section: "Periodensystem",
      kicker: "DIE LANDKARTE",
      title: "Perioden und Hauptgruppen",
      art: { kind: "pse" },
      note: "Perioden = Schalen · Hauptgruppen = Valenzelektronen",
      narr: "Im Periodensystem stehen alle Elemente nach ihrer Ordnungszahl. Die Perioden, also die Zeilen, entsprechen der Zahl der besetzten Schalen. Die Hauptgruppen, also die Spalten, entsprechen der Zahl der Valenzelektronen."
    },
    {
      id: "s9", theme: "cream", type: "cards", section: "Hauptgruppen",
      kicker: "VIER WICHTIGE GRUPPEN",
      title: "Verwandte reagieren ähnlich",
      cards: [
        { tag: "Gruppe 1", title: "Alkalimetalle", text: "Li, Na, K – ein Valenzelektron", tone: "" },
        { tag: "Gruppe 2", title: "Erdalkalimetalle", text: "Mg, Ca – zwei Valenzelektronen", tone: "" },
        { tag: "Gruppe 7", title: "Halogene", text: "F, Cl, Br – sieben Valenzelektronen", tone: "coral" },
        { tag: "Gruppe 8", title: "Edelgase", text: "He, Ne, Ar – volle Außenschale", tone: "lime" }
      ],
      note: "Links stehen Metalle, rechts die Nichtmetalle.",
      narr: "Elemente einer Hauptgruppe haben gleich viele Valenzelektronen und reagieren ähnlich. In der ersten Hauptgruppe stehen die Alkalimetalle, in der zweiten die Erdalkalimetalle. Rechts findest du die Halogene und ganz außen die Edelgase."
    },
    {
      id: "s10", theme: "cream", type: "statement", section: "Metalle",
      kicker: "METALLE UND NICHTMETALLE",
      value: "links · rechts",
      valueNote: "Metalle, Halbmetalle, Nichtmetalle",
      sub: "Links im PSE geben Atome Elektronen eher ab. Rechts nehmen sie Elektronen eher auf. Dazwischen liegt die Treppe der Halbmetalle, zum Beispiel Silicium.",
      narr: "Links im Periodensystem stehen die Metalle, rechts die Nichtmetalle. Dazwischen verläuft eine Treppe aus Halbmetallen wie Silicium. Metalle geben Elektronen eher ab, Nichtmetalle nehmen sie eher auf."
    },
    {
      id: "s11", theme: "ink", type: "diagram", section: "Isotope",
      kicker: "GLEICHES ELEMENT, ANDERE MASSE",
      title: "Isotope",
      art: { kind: "isotopes" },
      note: "Gleiche Protonenzahl – unterschiedliche Neutronenzahl.",
      narr: "Jetzt zu den Isotopen. Isotope sind Atome desselben Elements mit gleicher Protonenzahl, aber unterschiedlicher Neutronenzahl. Wasserstoff hat drei Isotope: Protium ohne Neutron, Deuterium mit einem und Tritium mit zwei Neutronen."
    },
    {
      id: "s12", theme: "cream", type: "diagram", section: "Atommasse",
      kicker: "WARUM 35,5?",
      title: "Der gewichtete Mittelwert",
      art: { kind: "chlorine" },
      note: "75 % ³⁵Cl + 25 % ³⁷Cl → 35,5 u",
      narr: "Auch Chlor hat zwei wichtige Isotope. Chlor fünfunddreißig kommt zu etwa fünfundsiebzig Prozent vor, Chlor siebenunddreißig zu etwa fünfundzwanzig Prozent. Deshalb steht im Periodensystem nicht fünfunddreißig, sondern der gewichtete Mittelwert fünfunddreißigeinhalb."
    },
    {
      id: "s13", theme: "cream", type: "cards", section: "Anwendung",
      kicker: "WOFÜR BRAUCHT MAN DAS?",
      title: "Isotope im Alltag",
      cards: [
        { tag: "Einheit", title: "1 u", text: "1/12 der Masse von Kohlenstoff-12", tone: "lime" },
        { tag: "Archäologie", title: "C-14", text: "Altersbestimmung organischer Funde", tone: "" },
        { tag: "Medizin", title: "Tracer", text: "radioaktive Isotope machen Krankheiten sichtbar", tone: "" }
      ],
      note: "Nicht alle Isotope sind stabil – manche zerfallen radioaktiv.",
      narr: "Die atomare Masseneinheit u ist über das Kohlenstoffisotop zwölf festgelegt. Manche Isotope sind instabil und zerfallen radioaktiv. Kohlenstoff vierzehn nutzt man zur Altersbestimmung, andere Isotope in der Medizin."
    },
    {
      id: "s14", theme: "lime", type: "recap", section: "Zusammenfassung",
      kicker: "DAS WICHTIGSTE",
      title: "Drei Sätze, die sitzen müssen",
      items: [
        { k: "01", title: "Protonen bestimmen das Element", text: "Z = Protonen = Elektronen im neutralen Atom." },
        { k: "02", title: "Valenzelektronen bestimmen die Reaktivität", text: "Die äußerste Schale entscheidet über Abgabe oder Aufnahme." },
        { k: "03", title: "Isotope unterscheiden sich in Neutronen", text: "Gleiches Element, andere Masse, gleiche Chemie." }
      ],
      narr: "Fasse zusammen: Protonen bestimmen das Element, die Massenzahl zählt Protonen und Neutronen. Valenzelektronen bestimmen die Reaktivität. Und Isotope unterscheiden sich nur in der Neutronenzahl. Damit kannst du das Periodensystem lesen wie eine Landkarte."
    },
    {
      id: "s15", theme: "green", type: "outro", section: "Weiterlernen",
      kicker: "CHEMIELAB",
      titleLines: ["Jetzt du."],
      sub: "Interaktive Lektionen, Periodensystem mit Schalenmodell und Quizfragen mit Sofort-Feedback.",
      chips: ["Atombau üben", "PSE entdecken", "Isotope verstehen"],
      cta: "ChemieLab · Klasse 9",
      narr: "Du willst das selbst testen? Auf ChemieLab warten interaktive Lektionen, ein Periodensystem mit Schalenmodell und Quizfragen mit Sofort-Feedback. Starte jetzt mit Atombau. Viel Erfolg!"
    }
  ]
};
