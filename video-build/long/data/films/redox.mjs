export default {
  id: "redox",
  episode: 3,
  title: "Redox & Elektrochemie",
  subtitle: "Elektronen wandern – vom Feuer bis zur Batterie.",
  duration: "ca. 3:50",
  accent: "#e0562f",
  topic: "redox",
  scenes: [
    {
      id: "s1", theme: "ink", type: "hero", section: "Einstieg",
      kicker: "CHEMIELAB · LERNVIDEO 03",
      titleLines: ["Elektronen", "<em>wandern.</em>"],
      sub: "Oxidation, Reduktion, Oxidationszahlen, Batterie und Elektrolyse – in vier Minuten.",
      tags: ["Klasse 9 · G9", "Redox & Elektro", "Folge 03 / 05"],
      art: { kind: "redox", from: "Mg", to: "O", electrons: "2 e⁻" },
      narr: "Feuer, Rost, Fotosynthese und jede Batterie haben eines gemeinsam: Elektronen wandern. Solche Reaktionen heißen Redoxreaktionen. In den nächsten vier Minuten lernst du, wie du Oxidation und Reduktion erkennst, wie du Redoxgleichungen aufstellst und wie daraus Strom wird."
    },
    {
      id: "s2", theme: "cream", type: "split", section: "Grundbegriff",
      kicker: "DIE DOPPELTE BUCHFÜHRUNG",
      title: "Abgeben oder aufnehmen",
      panels: [
        { label: "Oxidation", big: "e⁻ abgeben", text: "Die Oxidationszahl wird größer. Zum Beispiel: Mg → Mg²⁺.", tone: "coral" },
        { label: "Reduktion", big: "e⁻ aufnehmen", text: "Die Oxidationszahl wird kleiner. Zum Beispiel: O + 2 e⁻ → O²⁻.", tone: "blue" }
      ],
      note: "Beides läuft immer gleichzeitig ab.",
      narr: "Oxidation bedeutet Elektronenabgabe. Reduktion bedeutet Elektronenaufnahme. Klingt paradox, ist aber die offizielle Definition. Wichtig: Die abgegebenen Elektronen müssen irgendwohin. Deshalb laufen Oxidation und Reduktion immer gleichzeitig ab."
    },
    {
      id: "s3", theme: "cream", type: "diagram", section: "Beispiel",
      kicker: "MAGNESIUM VERBRENNT",
      title: "Ein Elektronenübergang",
      art: { kind: "redox", from: "Mg", to: "O", electrons: "2 e⁻" },
      note: "Mg → Mg²⁺ + 2 e⁻ | O + 2 e⁻ → O²⁻",
      narr: "Verbrennt Magnesium an der Luft, gibt jedes Magnesiumatom zwei Elektronen an Sauerstoff ab. Magnesium wird oxidiert, Sauerstoff wird reduziert. Es entsteht Magnesiumoxid. Die freiwerdende Energie siehst du als grelles weißes Licht."
    },
    {
      id: "s4", theme: "ink", type: "formula", section: "Teilgleichungen",
      kicker: "SO SCHREIBST DU ES AUF",
      title: "Zwei Teilreaktionen",
      lines: ["Mg → Mg²⁺ + 2 e⁻", "O + 2 e⁻ → O²⁻", "Mg + O → MgO"],
      note: "Elektronen kürzen sich beim Addieren heraus.",
      narr: "In der Chemie schreibst du die beiden Vorgänge getrennt als Teilgleichungen. Oben steht die Oxidation, darunter die Reduktion. Addierst du beide und kürzt die Elektronen, erhältst du die Gesamtgleichung. Am Ende müssen alle Atome und Ladungen stimmen."
    },
    {
      id: "s5", theme: "cream", type: "cards", section: "Alltag",
      kicker: "REDOX IST ÜBERALL",
      title: "Vier Beispiele",
      cards: [
        { tag: "schnell", title: "Feuer", text: "Verbrennung ist eine schnelle Oxidation.", tone: "coral" },
        { tag: "langsam", title: "Rost", text: "Eisen reagiert mit Sauerstoff und Wasser.", tone: "" },
        { tag: "kontrolliert", title: "Akku", text: "Elektronen fließen durch einen Draht.", tone: "lime" },
        { tag: "grün", title: "Fotosynthese", text: "Pflanzen übertragen Elektronen mit Licht.", tone: "" }
      ],
      note: "Sauerstoff muss nicht immer beteiligt sein.",
      narr: "Redoxreaktionen begegnen dir ständig. Feuer ist eine schnelle Oxidation, Rost eine langsame. In einem Akku wird die Reaktion kontrolliert, damit Elektronen durch einen Draht fließen. Und sogar die Fotosynthese ist eine Redoxreaktion, angetrieben durch Licht."
    },
    {
      id: "s6", theme: "cream", type: "table", section: "Oxidationszahlen",
      kicker: "HILFSMITTEL FÜR ALLE FÄLLE",
      title: "Regeln für Oxidationszahlen",
      head: ["Teilchen", "Oxidationszahl"],
      rows: [
        ["Atom im Element", "0"],
        ["Einatomiges Ion", "entspricht der Ladung"],
        ["Sauerstoff", "meist −2"],
        ["Wasserstoff", "meist +1"],
        ["Summe im Teilchen", "entspricht der Ladung"]
      ],
      note: "OZ steigt → Oxidation · OZ sinkt → Reduktion",
      narr: "Nicht jede Redoxreaktion lässt sich einfach über Ionen beschreiben. Deshalb gibt es Oxidationszahlen. Atome im Element haben null. Einatomige Ionen tragen ihre Ladung. Sauerstoff ist meist minus zwei, Wasserstoff meist plus eins. Die Summe entspricht der Ladung des Teilchens."
    },
    {
      id: "s7", theme: "cream", type: "example", section: "Rechnen",
      kicker: "BEISPIEL H₂SO₄",
      title: "Oxidationszahl von Schwefel",
      steps: [
        "Wasserstoff: 2 · (+1) = +2",
        "Sauerstoff: 4 · (−2) = −8",
        "Neutral: +2 + x − 8 = 0",
        "x = +6"
      ],
      result: "Schwefel hat in H₂SO₄ die Oxidationszahl +6.",
      narr: "Rechnen wir das an Schwefelsäure durch. Zwei Wasserstoffatome ergeben plus zwei. Vier Sauerstoffatome ergeben minus acht. Das Molekül ist neutral, also muss Schwefel plus sechs haben. Steigt oder sinkt die Oxidationszahl, erkennst du Oxidation und Reduktion."
    },
    {
      id: "s8", theme: "ink", type: "steps", section: "Gleichung",
      kicker: "ALUMINIUM + SAUERSTOFF",
      title: "Redoxgleichung in vier Schritten",
      steps: [
        { n: "01", title: "Teilgleichungen", text: "Al → Al³⁺ + 3 e⁻ und O₂ + 4 e⁻ → 2 O²⁻" },
        { n: "02", title: "Elektronen ausgleichen", text: "kgV 12: Oxidation mal vier, Reduktion mal drei" },
        { n: "03", title: "Addieren", text: "4 Al + 3 O₂ → 2 Al₂O₃" },
        { n: "04", title: "Prüfen", text: "Atome und Ladungen stimmen." }
      ],
      note: "Die Zahl der abgegebenen und aufgenommenen Elektronen ist gleich.",
      narr: "So stellst du eine Redoxgleichung auf. Erst die Teilgleichungen, dann die Elektronen ausgleichen. Aluminium gibt drei Elektronen ab, Sauerstoff nimmt vier auf. Das kleinste gemeinsame Vielfache ist zwölf. Also viermal Aluminium und dreimal Sauerstoff. Addiert ergibt das vier Aluminium plus drei Sauerstoff zu zwei Aluminiumoxid."
    },
    {
      id: "s9", theme: "cream", type: "split", section: "Begriffe",
      kicker: "WER MACHT WAS?",
      title: "Mittel und Mittelchen",
      panels: [
        { label: "Reduktionsmittel", big: "gibt e⁻ ab", text: "Es wird selbst oxidiert, zum Beispiel Magnesium.", tone: "coral" },
        { label: "Oxidationsmittel", big: "nimmt e⁻ auf", text: "Es wird selbst reduziert, zum Beispiel Sauerstoff.", tone: "blue" }
      ],
      note: "Das Mittel bewirkt die Reaktion beim anderen.",
      narr: "Der Stoff, der Elektronen abgibt, heißt Reduktionsmittel. Er wird dabei selbst oxidiert. Der Stoff, der Elektronen aufnimmt, heißt Oxidationsmittel. Er wird selbst reduziert. Achtung, die Namen sind verdreht. Merke dir: Das Mittel bewirkt die Reaktion beim anderen."
    },
    {
      id: "s10", theme: "cream", type: "diagram", section: "Galvanische Zelle",
      kicker: "AUS REDOX WIRD STROM",
      title: "Das Daniell-Element",
      art: { kind: "cell" },
      note: "Anode: Oxidation (Zink) · Kathode: Reduktion (Kupfer)",
      narr: "Jetzt machen wir aus einer Redoxreaktion Strom. Im Daniell-Element tauchen Zink und Kupfer in Salzlösungen. Zink ist unedler und gibt Elektronen ab. Die Elektronen fließen über einen Draht zum Kupfer. Dort nehmen Kupfer-Ionen sie auf und werden zu Kupfer."
    },
    {
      id: "s11", theme: "ink", type: "formula", section: "Spannung",
      kicker: "WIE VIEL SPANNUNG?",
      title: "1,10 Volt",
      lines: ["U = E(Kathode) − E(Anode)", "U = 0,34 V − (−0,76 V)", "U = 1,10 V"],
      note: "Zink −0,76 V · Kupfer +0,34 V",
      narr: "Die Spannung ergibt sich aus den Standardpotenzialen. Kupfer hat plus null Komma drei vier Volt, Zink minus null Komma sieben sechs Volt. Die Differenz ist eins Komma eins null Volt. Je größer der Unterschied, desto mehr Spannung liefert die Zelle."
    },
    {
      id: "s12", theme: "cream", type: "diagram", section: "Elektrolyse",
      kicker: "DIE UMKEHRUNG",
      title: "Mit Strom gegen den Berg",
      art: { kind: "electrolysis" },
      note: "2 H₂O → 2 H₂ + O₂ · Verhältnis 2 : 1",
      narr: "Bei der Elektrolyse wird die Redoxreaktion mit Strom erzwungen. Sie ist die Umkehrung der galvanischen Zelle. Legst du Spannung an Wasser an, entsteht am Minuspol Wasserstoff und am Pluspol Sauerstoff, im Volumenverhältnis zwei zu eins. Elektrolyse braucht Energie."
    },
    {
      id: "s13", theme: "cream", type: "cards", section: "Anwendung",
      kicker: "WOFÜR?",
      title: "Elektrochemie im Alltag",
      cards: [
        { tag: "Energie", title: "Wasserstoff", text: "Strom aus Wind wird chemisch gespeichert.", tone: "lime" },
        { tag: "Technik", title: "Galvanisieren", text: "Eine Metallschicht schützt vor Korrosion.", tone: "" },
        { tag: "Industrie", title: "Aluminium", text: "Strom macht aus Aluminiumoxid reines Metall.", tone: "" }
      ],
      note: "Jede Batterie und jeder Akku nutzt dieses Prinzip.",
      narr: "Elektrochemie ist Technik von morgen. Mit überschüssigem Windstrom lässt sich Wasserstoff erzeugen und später wieder in Energie umwandeln. Beim Galvanisieren schützt eine dünne Metallschicht vor Rost. Und Aluminium wird erst durch Elektrolyse wirtschaftlich gewinnbar."
    },
    {
      id: "s14", theme: "lime", type: "recap", section: "Zusammenfassung",
      kicker: "DAS WICHTIGSTE",
      title: "Redox in drei Sätzen",
      items: [
        { k: "01", title: "Oxidation = Abgabe", text: "Reduktion = Aufnahme. Immer gleichzeitig." },
        { k: "02", title: "Oxidationszahlen zeigen es", text: "Steigt die Zahl, wurde oxidiert." },
        { k: "03", title: "Strom ist kontrolliertes Redox", text: "Galvanische Zelle liefert, Elektrolyse verbraucht Strom." }
      ],
      narr: "Fasse zusammen: Oxidation ist Elektronenabgabe, Reduktion ist Elektronenaufnahme. Oxidationszahlen helfen beim Aufstellen der Gleichung. Und Strom entsteht, wenn man die Redoxreaktion kontrolliert ablaufen lässt. Umgekehrt erzwingt die Elektrolyse sie mit Energie."
    },
    {
      id: "s15", theme: "green", type: "outro", section: "Weiterlernen",
      kicker: "CHEMIELAB",
      titleLines: ["Jetzt du."],
      sub: "Redoxgleichungen, Oxidationszahlen und Elektrochemie – mit interaktiven Übungen.",
      chips: ["Redox üben", "OZ bestimmen", "Batterie verstehen"],
      cta: "ChemieLab · Klasse 9",
      narr: "Willst du Redoxgleichungen selbst aufstellen? Auf ChemieLab findest du Schritt-für-Schritt-Beispiele, Quizfragen und ein Experimentlabor mit Elektrolyse. Starte mit den Redoxreaktionen."
    }
  ]
};
