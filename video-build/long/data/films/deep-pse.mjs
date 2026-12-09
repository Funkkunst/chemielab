export default {
  id: "deep-pse",
  series: "deep",
  episode: 1,
  title: "Das Periodensystem lesen",
  subtitle: "Periode, Hauptgruppe, Valenzelektronen – in zwei Minuten.",
  duration: "ca. 2:00",
  accent: "#0e9f6e",
  topic: "atombau",
  scenes: [
    {
      id: "s1", theme: "ink", type: "hero", section: "Einstieg",
      kicker: "CHEMIELAB · PRÜFUNGSTRAINING 01",
      titleLines: ["Das PSE", "<em>lesen.</em>"],
      sub: "Nicht auswendig lernen – verstehen, wo ein Element steht und warum.",
      tags: ["Klasse 9 · G9", "Atombau", "Training 01 / 08"],
      art: { kind: "pse" },
      narr: "Das Periodensystem ist keine Liste zum Auswendiglernen. Es ist eine Landkarte. Wenn du weißt, wie man sie liest, kannst du die Eigenschaften eines Elements oft schon am Platz im PSE ablesen."
    },
    {
      id: "s2", theme: "cream", type: "diagram", section: "Grundraster",
      kicker: "ZEILEN UND SPALTEN",
      title: "Periode und Hauptgruppe",
      art: { kind: "pse" },
      note: "Periode = Schalen · Hauptgruppe = Valenzelektronen",
      narr: "Die Zeilen heißen Perioden. Sie entsprechen der Zahl der besetzten Schalen. Die Spalten heißen Hauptgruppen. Die Gruppennummer entspricht der Zahl der Valenzelektronen auf der äußersten Schale."
    },
    {
      id: "s3", theme: "cream", type: "example", section: "Beispiel",
      kicker: "NATRIUM EINORDNEN",
      title: "Z = 11 – wo steht es?",
      steps: [
        "11 Elektronen: 2 auf K, 8 auf L, 1 auf M",
        "Drei Schalen → dritte Periode",
        "Ein Valenzelektron → erste Hauptgruppe",
        " links im PSE → Metall"
      ],
      result: "Natrium: 3. Periode, 1. Hauptgruppe, 1 Valenzelektron.",
      narr: "Natrium hat die Ordnungszahl elf. Seine Elektronen verteilen sich auf drei Schalen. Also steht es in der dritten Periode. Auf der äußersten Schale bleibt ein Elektron. Also gehört es zur ersten Hauptgruppe – und ist ein Metall."
    },
    {
      id: "s4", theme: "cream", type: "cards", section: "Merkhilfe",
      kicker: "DREI BLICKE",
      title: "So liest du ein Element",
      cards: [
        { tag: "Zeile", title: "Periode", text: "Wie viele Schalen das Atom besitzt.", tone: "" },
        { tag: "Spalte", title: "Hauptgruppe", text: "Wie viele Valenzelektronen es hat.", tone: "lime" },
        { tag: "Position", title: "Metall oder Nichtmetall", text: "Links Metalle, rechts Nichtmetalle.", tone: "" }
      ],
      note: "Die Gruppennummer ist bei den Hauptgruppen die Zahl der Valenzelektronen.",
      narr: "Drei Blicke reichen. Erstens: In welcher Periode steht das Element? Das sagt dir die Zahl der Schalen. Zweitens: In welcher Hauptgruppe? Das sagt dir die Zahl der Valenzelektronen. Drittens: Steht es links oder rechts? Das sagt dir, ob es eher Metall oder Nichtmetall ist."
    },
    {
      id: "s5", theme: "cream", type: "table", section: "Hauptgruppen",
      kicker: "DIE WICHTIGSTEN GRUPPEN",
      title: "Verwandte reagieren ähnlich",
      head: ["Gruppe", "Name", "Valenzelektronen", "Beispiele"],
      rows: [
        ["1", "Alkalimetalle", "1", "Li, Na, K"],
        ["2", "Erdalkalimetalle", "2", "Mg, Ca"],
        ["7", "Halogene", "7", "F, Cl, Br"],
        ["8", "Edelgase", "8", "He, Ne, Ar"]
      ],
      note: "Gleiche Hauptgruppe → ähnliche chemische Eigenschaften.",
      narr: "Elemente einer Hauptgruppe haben gleich viele Valenzelektronen. Deshalb reagieren sie ähnlich. Alkalimetalle geben ein Elektron ab. Halogene nehmen eines auf. Edelgase haben bereits acht und reagieren kaum. Das ist der Kern des Periodensystems."
    },
    {
      id: "s6", theme: "ink", type: "statement", section: "Edelgasregel",
      kicker: "DAS ZIEL ALLER ATOME",
      value: "8 e⁻",
      valueNote: "volle Außenschale = stabil",
      sub: "Atome reagieren, um die Edelgaskonfiguration zu erreichen. Helium ist die Ausnahme mit zwei Elektronen.",
      narr: "Atome streben eine volle Außenschale an. Bei den meisten Elementen sind das acht Valenzelektronen. Helium ist die Ausnahme: Ihm reichen zwei. Diese Edelgasregel erklärt fast jede Reaktion im PSE."
    },
    {
      id: "s7", theme: "lime", type: "recap", section: "Zusammenfassung",
      kicker: "DAS WICHTIGSTE",
      title: "PSE in drei Sätzen",
      items: [
        { k: "01", title: "Periode = Schalen", text: "Die Zeile verrät den Schalenaufbau." },
        { k: "02", title: "Hauptgruppe = Valenzelektronen", text: "Die Spalte verrät die Reaktivität." },
        { k: "03", title: "Gleiche Gruppe, ähnliches Verhalten", text: "Deshalb steht Natrium unter Lithium." }
      ],
      narr: "Fasse zusammen: Die Periode entspricht den Schalen, die Hauptgruppe den Valenzelektronen. Elemente einer Gruppe reagieren ähnlich. Und die Edelgasregel erklärt, warum Atome überhaupt Bindungen eingehen."
    },
    {
      id: "s8", theme: "green", type: "outro", section: "Weiterlernen",
      kicker: "CHEMIELAB",
      titleLines: ["Jetzt du."],
      sub: "Periodensystem mit Schalenmodell und Steckbriefen – interaktiv auf ChemieLab.",
      chips: ["PSE öffnen", "Atombau üben", "Isotope"],
      cta: "ChemieLab · Klasse 9",
      narr: "Willst du das PSE selbst erkunden? Auf ChemieLab kannst du Elemente anklicken, Schalenmodelle sehen und dein Wissen im Quiz testen. Starte mit Atombau."
    }
  ]
};
