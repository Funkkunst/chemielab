/* =========================================================
   ChemieLab – Inhalte für Klasse 9 (G9)
   Alle Erklärungen, Übungen, Experimente und Video-Skripte
   sind hier zentral gepflegt.
   ========================================================= */

window.CHEMIE = {

  meta: {
    title: "ChemieLab",
    grade: "Klasse 9 · G9",
    tagline: "Chemie verstehen, nicht auswendig lernen.",
    version: "1.0"
  },

  areas: {
    stoffe:   { name: "Stoffe & Teilchen",  color: "#0e9f6e", hint: "Atome, Ionen, Bindungen" },
    reaktion: { name: "Reaktionen",        color: "#e0562f", hint: "Redox, Energie, Elektro" },
    saeuren:  { name: "Säuren & Basen",    color: "#6d4df6", hint: "pH, Neutralisation" },
    organik:  { name: "Organische Chemie", color: "#c2410c", hint: "Alkane, Alkene, Alkohole" },
    rechnen:  { name: "Rechnen & Modelle", color: "#2b46f5", hint: "Mol, Masse, Konzentration" }
  },

  topics: [

    /* ================= 1. ATOMBAU ================= */
    {
      id: "atombau",
      title: "Atombau & Periodensystem",
      short: "Was ist ein Atom? Warum steht Natrium in der ersten Hauptgruppe? Hier lernst du das Kern-Hülle-Modell, das Schalenmodell und den Aufbau des PSE.",
      area: "stoffe",
      icon: "atom",
      level: 1,
      minutes: 38,
      intro: "Alles, was du in der Chemie erklären willst – von der Flamme über Rost bis zum Salz – beginnt bei den Atomen. Wenn du ihren Aufbau verstehst, wird das Periodensystem vom Auswendiglern-Zettel zu einer Landkarte.",
      goals: [
        "Die drei Elementarteilchen und ihre Ladungen nennen",
        "Ordnungszahl und Massenzahl sicher bestimmen",
        "Elektronen mit dem Schalenmodell verteilen",
        "Perioden und Hauptgruppen im PSE erklären",
        "Isotope von einem „normalen“ Atom unterscheiden"
      ],
      lessons: [
        {
          id: "kern-huelle",
          title: "Das Kern-Hülle-Modell",
          minutes: 9,
          summary: "Protonen, Neutronen, Elektronen – und wo sie im Atom sitzen.",
          blocks: [
            { t: "p", text: "Ein Atom ist unvorstellbar klein: Würde man eine Million Atome nebeneinanderlegen, wären sie etwa 0,1 Millimeter lang. Trotzdem besteht jedes Atom aus noch kleineren Bausteinen – den <b>Elementarteilchen</b>." },
            { t: "def", term: "Atom", text: "Ein Atom ist das kleinste Teilchen eines Elements, das noch dessen chemische Eigenschaften besitzt." },
            { t: "table", head: ["Teilchen", "Ladung", "Masse", "Ort"], rows: [
              ["Proton <b>p⁺</b>", "positiv (+1)", "1 u", "Atomkern"],
              ["Neutron <b>n</b>", "neutral (0)", "1 u", "Atomkern"],
              ["Elektron <b>e⁻</b>", "negativ (−1)", "≈ 1/1836 u", "Elektronenhülle"]
            ]},
            { t: "figure", kind: "atom", caption: "Kern-Hülle-Modell am Beispiel Natrium: Der Kern trägt die Masse, die Hülle das Volumen." },
            { t: "note", label: "Merke", text: "Der Atomkern macht fast die gesamte <b>Masse</b> aus, die Elektronenhülle fast das gesamte <b>Volumen</b>. Ein Atom ist nach außen elektrisch neutral, weil sich positive und negative Ladung aufheben." },
            { t: "p", text: "Für jedes Atom gibt es zwei wichtige Zahlen. Die <b>Ordnungszahl Z</b> entspricht der Zahl der Protonen. Im neutralen Atom ist sie genauso groß wie die Zahl der Elektronen. Die <b>Massenzahl A</b> ist die Summe aus Protonen und Neutronen." },
            { t: "formula", lines: ["Z = Anzahl der Protonen = Anzahl der Elektronen", "A = Protonen + Neutronen"], caption: "Ordnungs- und Massenzahl" },
            { t: "example", title: "Ein Kohlenstoffatom hat Z = 6 und A = 12.", steps: [
              "Protonen: Z = 6",
              "Elektronen im neutralen Atom: 6",
              "Neutronen: A − Z = 12 − 6 = 6"
            ], result: "6 p⁺, 6 n, 6 e⁻" },
            { t: "p", text: "Die Zahl der Neutronen ist nicht bei jedem Atom eines Elements gleich – dazu später mehr bei den Isotopen." }
          ],
          quiz: [
            { q: "Welche Teilchen bestimmen die Ordnungszahl eines Elements?", options: ["die Protonen", "die Neutronen", "die Elektronen", "Protonen und Neutronen zusammen"], correct: 0, e: "Die Ordnungszahl Z ist die Anzahl der Protonen im Kern – das ist sozusagen der Ausweis des Elements." },
            { q: "Wo befindet sich fast die gesamte Masse eines Atoms?", options: ["in der Elektronenhülle", "im Atomkern", "gleichmäßig verteilt", "zwischen Kern und Hülle"], correct: 1, e: "Protonen und Neutronen sind rund 1836-mal schwerer als ein Elektron. Deshalb sitzt die Masse im Kern." },
            { q: "Ein Atom hat 11 Protonen und 12 Neutronen. Wie groß ist seine Massenzahl?", options: ["11", "12", "23", "24"], correct: 2, e: "A = Protonen + Neutronen = 11 + 12 = 23. Es handelt sich um Natrium." }
          ]
        },
        {
          id: "schalenmodell",
          title: "Schalenmodell & Valenzelektronen",
          minutes: 10,
          summary: "Wie Elektronen im Atom „wohnen“ – und warum die äußerste Schale entscheidend ist.",
          blocks: [
            { t: "p", text: "Elektronen bewegen sich nicht auf festen Bahnen, sondern halten sich in bestimmten Bereichen auf. Im <b>Schalenmodell</b> stellst du dir diese Bereiche als Schalen um den Kern vor. Jede Schale bietet Platz für eine begrenzte Zahl an Elektronen." },
            { t: "table", head: ["Schale", "K", "L", "M", "N"], rows: [
              ["max. Elektronen", "2", "8", "18", "32"]
            ]},
            { t: "note", label: "Merke", text: "Die Schalen werden von innen nach außen gefüllt. Für Klasse 9 reicht meist die Reihenfolge <b>2 – 8 – 8</b>: K-Schale 2, L-Schale 8, M-Schale 8 Elektronen." },
            { t: "figure", kind: "shells", caption: "Natrium (Z = 11): 2 Elektronen auf K, 8 auf L und 1 auf M." },
            { t: "p", text: "Die Elektronen auf der äußersten Schale heißen <b>Valenzelektronen</b>. Sie entscheiden darüber, wie ein Atom reagiert. Atome „wollen“ eine volle Außenschale erreichen – das ist die sogenannte <b>Edelgasregel</b>." },
            { t: "list", items: [
              "<b>1 Valenzelektron</b> (z. B. Natrium): gibt es leicht ab → positiv geladenes Ion.",
              "<b>7 Valenzelektronen</b> (z. B. Chlor): nimmt eines auf → negativ geladenes Ion.",
              "<b>8 Valenzelektronen</b> (Edelgase): schon voll – reagieren kaum."
            ]},
            { t: "example", title: "Chlor (Z = 17) im Schalenmodell", steps: [
              "K-Schale: 2 Elektronen",
              "L-Schale: 8 Elektronen",
              "M-Schale: die restlichen 7 Elektronen"
            ], result: "2 / 8 / 7 – Chlor hat 7 Valenzelektronen und nimmt gern ein Elektron auf." }
          ],
          quiz: [
            { q: "Wie viele Elektronen passen höchstens auf die L-Schale?", options: ["2", "8", "18", "32"], correct: 1, e: "Die L-Schale fasst maximal 8 Elektronen. Die K-Schale fasst 2." },
            { q: "Wie viele Valenzelektronen hat ein Sauerstoffatom (Z = 8)?", options: ["2", "4", "6", "8"], correct: 2, e: "Sauerstoff: 2 / 6. Auf der äußeren Schale sitzen 6 Valenzelektronen." },
            { q: "Warum reagieren Edelgase fast gar nicht?", options: ["Ihr Kern ist zu schwer", "Ihre Außenschale ist voll besetzt", "Sie haben keine Elektronen", "Sie sind immer flüssig"], correct: 1, e: "Mit 8 Valenzelektronen (Helium: 2) ist die Außenschale voll – es fehlt kein Elektron und es ist keines übrig." }
          ]
        },
        {
          id: "pse",
          title: "Aufbau des Periodensystems",
          minutes: 10,
          summary: "Perioden, Hauptgruppen und warum das PSE wie ein Stadtplan funktioniert.",
          blocks: [
            { t: "p", text: "Das <b>Periodensystem der Elemente (PSE)</b> ordnet alle Elemente nach ihrer Ordnungszahl. Dmitri Mendelejew erkannte 1869, dass sich die Eigenschaften in einem Muster wiederholen – daher der Name „periodisch“." },
            { t: "p", text: "Die <b>Perioden</b> (waagerechte Zeilen) entsprechen der Anzahl der besetzten Schalen. Die <b>Hauptgruppen</b> (senkrechte Spalten) entsprechen der Anzahl der Valenzelektronen." },
            { t: "table", head: ["Hauptgruppe", "Name", "Valenzelektronen", "Beispiele"], rows: [
              ["1", "Alkalimetalle", "1", "Li, Na, K"],
              ["2", "Erdalkalimetalle", "2", "Mg, Ca"],
              ["7", "Halogene", "7", "F, Cl, Br"],
              ["8", "Edelgase", "8 (He: 2)", "He, Ne, Ar"]
            ]},
            { t: "note", label: "Merke", text: "Elemente einer Hauptgruppe haben die gleiche Anzahl Valenzelektronen – deshalb ähneln sie sich chemisch stark. Natrium und Kalium reagieren beide heftig mit Wasser." },
            { t: "p", text: "Links im PSE stehen die Metalle, rechts die Nichtmetalle. Dazwischen verläuft eine Treppe aus Halbmetallen wie Silicium. Metalle geben Elektronen eher ab, Nichtmetalle nehmen sie eher auf." },
            { t: "p", text: "Ein Blick auf das PSE verrät dir also: Wie viele Schalen hat das Atom? Wie viele Valenzelektronen? Ist es eher Metall oder Nichtmetall?" }
          ],
          quiz: [
            { q: "Was entspricht einer Periode im PSE?", options: ["der Anzahl der Neutronen", "der Anzahl der besetzten Schalen", "der Anzahl der Valenzelektronen", "der Atommasse"], correct: 1, e: "Eine Periode entspricht einer besetzten Schale. Natrium steht in der 3. Periode, weil es 3 Schalen hat." },
            { q: "Wie viele Valenzelektronen haben Elemente der 2. Hauptgruppe?", options: ["1", "2", "6", "8"], correct: 1, e: "Die Hauptgruppennummer entspricht der Anzahl der Valenzelektronen: 2. Hauptgruppe = 2 Valenzelektronen." },
            { q: "Welche Elemente stehen in der 7. Hauptgruppe?", options: ["Alkalimetalle", "Erdalkalimetalle", "Halogene", "Edelgase"], correct: 2, e: "Die 7. Hauptgruppe sind die Halogene: Fluor, Chlor, Brom, Iod." }
          ]
        },
        {
          id: "isotope",
          title: "Isotope & Atommasse",
          minutes: 9,
          summary: "Gleiches Element, andere Neutronenzahl – und was „u“ bedeutet.",
          blocks: [
            { t: "p", text: "Atome eines Elements haben immer gleich viele Protonen. Die Zahl der Neutronen kann sich aber unterscheiden. Solche Varianten heißen <b>Isotope</b>." },
            { t: "def", term: "Isotope", text: "Isotope sind Atome desselben Elements mit gleicher Protonenzahl, aber unterschiedlicher Neutronenzahl." },
            { t: "example", title: "Die Isotope des Wasserstoffs", steps: [
              "Protium: 1 Proton, 0 Neutronen (¹H)",
              "Deuterium: 1 Proton, 1 Neutron (²H)",
              "Tritium: 1 Proton, 2 Neutronen (³H)"
            ], result: "Alle drei sind Wasserstoff – aber unterschiedlich schwer." },
            { t: "p", text: "In der Natur kommen Isotope meist in festen Anteilen vor. Chlor besteht zu etwa 75 % aus ³⁵Cl und zu 25 % aus ³⁷Cl. Deshalb steht im PSE die <b>mittlere Atommasse</b> 35,5 u." },
            { t: "note", label: "Merke", text: "Die Einheit <b>u</b> (atomare Masseneinheit) ist über das Kohlenstoff-Isotop ¹²C festgelegt: 1 u = 1/12 der Masse eines ¹²C-Atoms." },
            { t: "p", text: "Manche Isotope sind instabil und zerfallen radioaktiv, zum Beispiel ¹⁴C. Das nutzt man in der Archäologie zur Altersbestimmung." }
          ],
          quiz: [
            { q: "Worin unterscheiden sich Isotope eines Elements?", options: ["in der Protonenzahl", "in der Elektronenzahl", "in der Neutronenzahl", "in der Ladung"], correct: 2, e: "Isotope haben gleich viele Protonen, aber unterschiedlich viele Neutronen." },
            { q: "Warum steht bei Chlor im PSE 35,5 u und nicht 35 u?", options: ["Chlor hat 35,5 Protonen", "Es ist der gewichtete Mittelwert der natürlichen Isotope", "Rundungsfehler", "Chlor hat immer 18 Neutronen"], correct: 1, e: "Das PSE gibt die mittlere Atommasse an – ein gewichtetes Mittel aus ³⁵Cl und ³⁷Cl." },
            { q: "Wie viele Neutronen hat ein ¹²C-Atom?", options: ["6", "12", "18", "0"], correct: 0, e: "A = 12, Z = 6, also Neutronen = 12 − 6 = 6." }
          ]
        }
      ]
    },

    /* ================= 2. BINDUNG ================= */
    {
      id: "bindung",
      title: "Chemische Bindung",
      short: "Warum ist Salz hart und spröde, Wasser flüssig und Kupfer leitfähig? Die Antwort liegt in drei Bindungstypen.",
      area: "stoffe",
      icon: "bond",
      level: 1,
      minutes: 34,
      intro: "Atome sind selten allein. Sie verbinden sich zu Salzen, Molekülen oder Metallen – und dabei entstehen völlig neue Eigenschaften. Hier lernst du, welche Bindung wann entsteht und wie du sie auseinanderhältst.",
      goals: [
        "Ionenbildung aus Atomen erklären",
        "Eigenschaften von Salzen mit dem Ionengitter begründen",
        "Elektronenpaarbindung und Strukturformel zeichnen",
        "Metallbindung und Elektronengas beschreiben",
        "Die drei Bindungstypen vergleichen"
      ],
      lessons: [
        {
          id: "ionenbindung",
          title: "Ionenbindung & Salze",
          minutes: 12,
          summary: "Vom Atom zum Ion – und wie daraus ein Salzkristall wird.",
          blocks: [
            { t: "p", text: "Natrium hat ein Valenzelektron, Chlor sieben. Beide erreichen eine volle Außenschale besonders einfach, wenn Natrium sein Elektron an Chlor abgibt. Aus neutralen Atomen werden geladene Teilchen – <b>Ionen</b>." },
            { t: "figure", kind: "ionic", caption: "Elektronenübergang von Natrium zu Chlor: Na⁺ und Cl⁻ ziehen sich an." },
            { t: "formula", lines: ["Na → Na⁺ + e⁻", "Cl + e⁻ → Cl⁻", "Na⁺ + Cl⁻ → NaCl"], caption: "Ionenbildung am Beispiel Kochsalz" },
            { t: "def", term: "Ionen", text: "Ionen sind elektrisch geladene Teilchen. Kationen sind positiv geladen (Metalle geben Elektronen ab), Anionen negativ (Nichtmetalle nehmen Elektronen auf)." },
            { t: "p", text: "Die entgegengesetzten Ladungen ziehen sich an. Es entsteht kein einzelnes NaCl-Molekül, sondern ein <b>Ionengitter</b>: Jedes Na⁺ ist von sechs Cl⁻ umgeben – und umgekehrt. Die Summenformel NaCl gibt nur das Verhältnis 1 : 1 an." },
            { t: "note", label: "Merke", text: "Salze bilden Ionengitter. Deshalb haben sie <b>hohe Schmelz- und Siedetemperaturen</b>, sind <b>spröde</b> und leiten <b>nur gelöst oder geschmolzen</b> Strom – im festen Gitter sind die Ionen unbeweglich." },
            { t: "table", head: ["Ion", "Ladung", "Entstehung"], rows: [
              ["Na⁺", "+1", "gibt 1 e⁻ ab"],
              ["Mg²⁺", "+2", "gibt 2 e⁻ ab"],
              ["Cl⁻", "−1", "nimmt 1 e⁻ auf"],
              ["O²⁻", "−2", "nimmt 2 e⁻ auf"]
            ]},
            { t: "example", title: "Magnesiumoxid: Welche Formel entsteht?", steps: [
              "Mg gibt 2 Elektronen ab → Mg²⁺",
              "O nimmt 2 Elektronen auf → O²⁻",
              "Die Ladungen +2 und −2 gleichen sich aus"
            ], result: "Summenformel: MgO (Verhältnis 1 : 1)" }
          ],
          quiz: [
            { q: "Wie entsteht ein Chlorid-Ion (Cl⁻)?", options: ["Chlor gibt ein Proton ab", "Chlor nimmt ein Elektron auf", "Chlor gibt ein Neutron ab", "Chlor nimmt ein Proton auf"], correct: 1, e: "Chlor hat 7 Valenzelektronen und nimmt ein Elektron auf, um die volle Außenschale zu erreichen." },
            { q: "Warum leitet festes Kochsalz keinen Strom?", options: ["Es enthält keine Ladungen", "Die Ionen sind im Gitter unbeweglich", "Es ist ein Metall", "Die Elektronen fehlen"], correct: 1, e: "Im festen Ionengitter sitzen die Ionen auf festen Plätzen. Erst geschmolzen oder gelöst können sie wandern." },
            { q: "Welche Summenformel hat Calciumchlorid?", options: ["CaCl", "CaCl₂", "Ca₂Cl", "CaCl₃"], correct: 1, e: "Ca²⁺ und Cl⁻: Es braucht zwei Chlorid-Ionen, um die +2-Ladung auszugleichen → CaCl₂." }
          ]
        },
        {
          id: "molekuelbindung",
          title: "Elektronenpaarbindung",
          minutes: 11,
          summary: "Wie Nichtmetalle Elektronen teilen – das Geheimnis von Wasser, Sauerstoff und CO₂.",
          blocks: [
            { t: "p", text: "Zwei Chloratome könnten einander kein Elektron schenken – beide wollen ja eines aufnehmen. Stattdessen <b>teilen</b> sie ein Elektronenpaar. So entsteht eine <b>Elektronenpaarbindung</b> (Atombindung)." },
            { t: "def", term: "Elektronenpaarbindung", text: "Bei einer Elektronenpaarbindung teilen sich zwei Atome ein oder mehrere Elektronenpaare. Das gemeinsame Paar hält die Atome zusammen." },
            { t: "figure", kind: "molecule", caption: "Wasser (H₂O): Sauerstoff teilt mit jedem Wasserstoff ein Elektronenpaar. Zusätzlich hat O zwei freie Elektronenpaare." },
            { t: "p", text: "In der <b>Strukturformel</b> zeichnest du jedes bindende Elektronenpaar als Strich. Freie Elektronenpaare („einsame Paare“) werden oft als Punkte dargestellt." },
            { t: "formula", lines: ["H–H", "Cl–Cl", "O=O", "H–O–H", "O=C=O"], caption: "Strukturformeln einfacher Moleküle" },
            { t: "p", text: "Die Zahl der Bindungen ergibt sich aus der Edelgasregel: Wasserstoff braucht 2 Elektronen (1 Bindung), Sauerstoff 8 (2 Bindungen), Stickstoff 3, Kohlenstoff 4." },
            { t: "note", label: "Merke", text: "Moleküle sind nach außen neutral und bestehen aus Nichtmetallen. Zwischen ihnen wirken schwache Kräfte – deshalb sind viele Molekülstoffe flüchtig und haben niedrige Schmelzpunkte (z. B. Wasser, CO₂, Ethanol)." },
            { t: "p", text: "Teilen sich Atome die Elektronen nicht gleichmäßig, entsteht eine <b>polare Bindung</b>. Sauerstoff zieht Elektronen stärker an als Wasserstoff – deshalb ist Wasser ein Dipol und löst so gut Salze und Zucker." }
          ],
          quiz: [
            { q: "Wie viele Bindungen bildet ein Kohlenstoffatom in der Regel?", options: ["1", "2", "3", "4"], correct: 3, e: "Kohlenstoff hat 4 Valenzelektronen und braucht 4 weitere – also 4 Bindungen (z. B. CH₄)." },
            { q: "Was hält zwei Atome in einem Molekül zusammen?", options: ["ein gemeinsames Elektronenpaar", "ein Protonenaustausch", "die Schwerkraft", "freie Neutronen"], correct: 0, e: "Die Elektronenpaarbindung beruht auf dem gemeinsamen Elektronenpaar beider Atome." },
            { q: "Welche Strukturformel gehört zu Kohlendioxid (CO₂)?", options: ["O–C–O", "O=C=O", "C=O–O", "O–O–C"], correct: 1, e: "Kohlenstoff bildet 4 Bindungen, jedes Sauerstoffatom 2 – also O=C=O." }
          ]
        },
        {
          id: "metallbindung",
          title: "Metallbindung & Legierungen",
          minutes: 9,
          summary: "Warum Metalle glänzen, Strom leiten und sich verbiegen lassen.",
          blocks: [
            { t: "p", text: "Metallatome geben ihre Valenzelektronen leicht ab. Im Metallgitter bleiben die positiv geladenen Atomrümpfe zurück, während sich die Elektronen frei zwischen ihnen bewegen – das <b>Elektronengas</b>." },
            { t: "figure", kind: "metal", caption: "Metallgitter: positive Atomrümpfe in gleichmäßiger Anordnung, dazwischen frei bewegliche Elektronen." },
            { t: "def", term: "Metallbindung", text: "Die Anziehung zwischen den positiv geladenen Atomrümpfen und den frei beweglichen Elektronen im Metallgitter." },
            { t: "list", items: [
              "<b>Leitfähigkeit:</b> Die freien Elektronen transportieren Strom und Wärme.",
              "<b>Glanz:</b> Elektronen absorbieren und reflektieren Licht.",
              "<b>Verformbarkeit:</b> Die Atomschichten lassen sich verschieben, ohne dass die Bindung bricht.",
              "<b>Schmelzpunkt:</b> Je stärker die Anziehung, desto höher – Wolfram schmilzt erst bei 3422 °C."
            ]},
            { t: "p", text: "Mischt man Metalle im flüssigen Zustand, entsteht eine <b>Legierung</b>. Stahl ist Eisen mit Kohlenstoff, Messing ist Kupfer mit Zink, Bronze Kupfer mit Zinn. Legierungen sind oft härter und korrosionsbeständiger als reine Metalle." },
            { t: "note", label: "Merke", text: "Metalle leiten Strom <b>im festen Zustand</b> – Salze erst geschmolzen oder gelöst. Das ist ein sicherer Test zur Unterscheidung der Bindungstypen." }
          ],
          quiz: [
            { q: "Was ist das „Elektronengas“ im Metall?", options: ["Sauerstoff im Metall", "frei bewegliche Valenzelektronen", "geschmolzenes Metall", "ein Edelgas"], correct: 1, e: "Die Valenzelektronen sind nicht fest an einzelne Atome gebunden, sondern können sich im Gitter frei bewegen." },
            { q: "Warum lassen sich Metalle verbiegen?", options: ["Ihre Atomschichten sind verschiebbar", "Sie schmelzen bei Berührung", "Sie enthalten Wasser", "Ihre Ionen sind unbeweglich"], correct: 0, e: "Beim Verformen gleiten Atomschichten aneinander vorbei; die Metallbindung bleibt dabei erhalten." },
            { q: "Was ist Messing?", options: ["Eisen und Kohlenstoff", "Kupfer und Zink", "Kupfer und Zinn", "Aluminium und Magnesium"], correct: 1, e: "Messing ist eine Legierung aus Kupfer und Zink. Kupfer und Zinn ergeben Bronze." }
          ]
        }
      ]
    },
    /* ================= 3. REDOX ================= */
    {
      id: "redox",
      title: "Redoxreaktionen",
      short: "Elektronen wandern: Warum Magnesium grell brennt, Eisen rostet und eine Batterie Strom liefert.",
      area: "reaktion",
      icon: "redox",
      level: 2,
      minutes: 36,
      intro: "Redoxreaktionen sind die wichtigsten Reaktionen überhaupt: Verbrennung, Rost, Photosynthese und jede Batterie gehören dazu. Der rote Faden ist immer derselbe – Elektronen wechseln den Besitzer.",
      goals: [
        "Oxidation und Reduktion über den Elektronenübergang definieren",
        "Oxidationszahlen bestimmen und zuordnen",
        "Redoxgleichungen Schritt für Schritt aufstellen",
        "Oxidations- und Reduktionsmittel benennen",
        "Redoxreaktionen im Alltag wiedererkennen"
      ],
      lessons: [
        {
          id: "oxidation-reduktion",
          title: "Oxidation & Reduktion",
          minutes: 12,
          summary: "Die doppelte Buchführung der Elektronen.",
          blocks: [
            { t: "p", text: "Verbrennt Magnesium an der Luft, entsteht ein weißes Pulver: Magnesiumoxid. Was auf Teilchenebene passiert, ist ein <b>Elektronenübergang</b>." },
            { t: "def", term: "Oxidation", text: "Oxidation ist die Abgabe von Elektronen." },
            { t: "def", term: "Reduktion", text: "Reduktion ist die Aufnahme von Elektronen." },
            { t: "figure", kind: "redox", caption: "Magnesium gibt zwei Elektronen an Sauerstoff ab. Beide Vorgänge laufen gleichzeitig ab." },
            { t: "formula", lines: ["Mg → Mg²⁺ + 2 e⁻   (Oxidation)", "O + 2 e⁻ → O²⁻   (Reduktion)", "Mg + O → MgO"], caption: "Teilreaktionen der Magnesiumverbrennung" },
            { t: "note", label: "Merke", text: "Es gibt keine Oxidation ohne Reduktion. Beide zusammen heißen <b>Redoxreaktion</b>. Entscheidend ist der Elektronenübergang – Sauerstoff muss nicht beteiligt sein." },
            { t: "p", text: "Der Stoff, der Elektronen abgibt, ist das <b>Reduktionsmittel</b> (er wird selbst oxidiert). Der Stoff, der Elektronen aufnimmt, ist das <b>Oxidationsmittel</b> (er wird selbst reduziert). Das klingt verdreht – merke dir: Das Mittel bewirkt die Reaktion beim anderen." },
            { t: "table", head: ["Vorgang", "Elektronen", "Oxidationszahl", "Beispiel"], rows: [
              ["Oxidation", "Abgabe", "wird größer", "Mg → Mg²⁺"],
              ["Reduktion", "Aufnahme", "wird kleiner", "O → O²⁻"]
            ]},
            { t: "example", title: "Eisen rostet", steps: [
              "Eisen gibt Elektronen ab: Fe → Fe²⁺ + 2 e⁻ (Oxidation)",
              "Sauerstoff nimmt Elektronen auf: O₂ + 4 e⁻ → 2 O²⁻ (Reduktion)",
              "Es entsteht Eisen(II)-oxid, das mit Wasser zu Rost weiterreagiert"
            ], result: "Rost ist eine langsame Redoxreaktion – Feuer ist eine schnelle." }
          ],
          quiz: [
            { q: "Was bedeutet Oxidation nach dem Elektronenübergang?", options: ["Aufnahme von Elektronen", "Abgabe von Elektronen", "Aufnahme von Protonen", "Abgabe von Neutronen"], correct: 1, e: "Oxidation = Elektronenabgabe. Wer Elektronen abgibt, wird oxidiert." },
            { q: "Welche Aussage ist richtig?", options: ["Oxidation und Reduktion laufen nacheinander ab", "Es gibt Oxidation ohne Reduktion", "Oxidation und Reduktion laufen gleichzeitig ab", "Reduktion ist immer eine Verbrennung"], correct: 2, e: "Die abgegebenen Elektronen müssen irgendwohin – beide Teilvorgänge laufen gleichzeitig ab." },
            { q: "Magnesium gibt bei der Verbrennung Elektronen ab. Es ist …", options: ["das Oxidationsmittel", "das Reduktionsmittel", "weder noch", "das Produkt"], correct: 1, e: "Magnesium gibt Elektronen ab und wird oxidiert – es wirkt als Reduktionsmittel." }
          ]
        },
        {
          id: "oxidationszahlen",
          title: "Oxidationszahlen",
          minutes: 11,
          summary: "Ein Buchhaltungstrick für Elektronen – auch ohne Ionen.",
          blocks: [
            { t: "p", text: "Nicht jede Redoxreaktion lässt sich so einfach über Ionen beschreiben, zum Beispiel die Reaktion von Methan mit Sauerstoff. Hier hilft die <b>Oxidationszahl</b> (OZ): eine gedachte Ladung, die ein Atom hätte, wenn alle Bindungen ionisch wären." },
            { t: "table", head: ["Regel", "Beispiel"], rows: [
              ["Atome im Element: OZ = 0", "O₂, Fe, H₂ → 0"],
              ["Einatomige Ionen: OZ = Ladung", "Na⁺ → +1, Cl⁻ → −1"],
              ["Sauerstoff: meist −2", "H₂O, CO₂"],
              ["Wasserstoff: meist +1", "H₂O, HCl"],
              ["Summe aller OZ = Ladung des Teilchens", "H₂O: 2·(+1) + (−2) = 0"]
            ]},
            { t: "example", title: "Oxidationszahlen in Schwefelsäure (H₂SO₄)", steps: [
              "H: 2 · (+1) = +2",
              "O: 4 · (−2) = −8",
              "Das Molekül ist neutral: +2 + x − 8 = 0",
              "x = +6"
            ], result: "Schwefel hat in H₂SO₄ die Oxidationszahl +6." },
            { t: "note", label: "Merke", text: "Wird die Oxidationszahl <b>größer</b>, fand eine Oxidation statt. Wird sie <b>kleiner</b>, eine Reduktion. Das funktioniert auch ohne Sauerstoff – zum Beispiel bei der Reaktion von Natrium mit Chlor." },
            { t: "p", text: "Mit Oxidationszahlen kannst du auch überprüfen, ob eine Gleichung überhaupt eine Redoxreaktion ist: Ändert sich bei irgendeinem Element die Oxidationszahl, werden Elektronen übertragen." }
          ],
          quiz: [
            { q: "Welche Oxidationszahl hat Sauerstoff in den meisten Verbindungen?", options: ["+2", "−2", "0", "+1"], correct: 1, e: "Sauerstoff hat fast immer die Oxidationszahl −2. Ausnahmen sind z. B. Peroxide." },
            { q: "Welche Oxidationszahl hat Mangan in KMnO₄?", options: ["+2", "+5", "+7", "−1"], correct: 2, e: "K⁺ = +1, 4·O = −8. Für Neutralität: +1 + x − 8 = 0 → x = +7." },
            { q: "Eine Oxidation erkennst du daran, dass die Oxidationszahl …", options: ["kleiner wird", "gleich bleibt", "größer wird", "negativ wird"], correct: 2, e: "Oxidation bedeutet Elektronenabgabe – die Oxidationszahl steigt." }
          ]
        },
        {
          id: "redoxgleichungen",
          title: "Redoxgleichungen aufstellen",
          minutes: 13,
          summary: "Das Rezept, mit dem Gleichungen am Ende wirklich stimmen.",
          blocks: [
            { t: "p", text: "Bei einer Redoxgleichung müssen am Ende <b>alle Atome</b> und <b>alle Ladungen</b> stimmen. Mit diesem Fünf-Schritte-Rezept gelingt es zuverlässig." },
            { t: "list", items: [
              "<b>1. Wortgleichung</b> aufstellen und die Stoffe als Formeln notieren.",
              "<b>2. Oxidationszahlen</b> der beteiligten Atome bestimmen.",
              "<b>3. Teilgleichungen</b> für Oxidation und Reduktion formulieren.",
              "<b>4. Elektronen ausgleichen</b> – beide Teilgleichungen mit passenden Faktoren multiplizieren.",
              "<b>5. Addieren</b> und die Elektronen herauskürzen."
            ]},
            { t: "example", title: "Aluminium reagiert mit Sauerstoff zu Aluminiumoxid (Al₂O₃)", steps: [
              "Oxidation: Al → Al³⁺ + 3 e⁻  | · 4",
              "Reduktion: O₂ + 4 e⁻ → 2 O²⁻  | · 3",
              "4 Al → 4 Al³⁺ + 12 e⁻",
              "3 O₂ + 12 e⁻ → 6 O²⁻",
              "Addieren: 4 Al + 3 O₂ → 2 Al₂O₃"
            ], result: "4 Al + 3 O₂ → 2 Al₂O₃ – Atome und Ladungen stimmen." },
            { t: "note", label: "Merke", text: "Die Zahl der abgegebenen Elektronen muss gleich der Zahl der aufgenommenen sein. Prüfe am Ende immer: Stimmen die Atommengen auf beiden Seiten?" },
            { t: "p", text: "Für die Schule reicht oft die Überlegung über die Oxidationszahlen: Suche das Element, dessen OZ steigt, und das, dessen OZ sinkt. Bestimme die Differenz, gleiche sie aus und setze die Koeffizienten ein." }
          ],
          quiz: [
            { q: "Was muss bei einer Redoxgleichung am Ende immer ausgeglichen sein?", options: ["nur die Atome", "nur die Ladungen", "Atome und Elektronen", "nur die Masse"], correct: 2, e: "Sowohl die Anzahl der Atome jeder Sorte als auch die Zahl der übertragenen Elektronen muss übereinstimmen." },
            { q: "Aluminium gibt 3 Elektronen ab, Sauerstoff nimmt 2 auf. Welches kleinste gemeinsame Vielfache der Elektronen brauchst du?", options: ["3", "4", "6", "12"], correct: 2, e: "kgV von 3 und 2 ist 6: 2 Al-Atome geben 6 e⁻ ab, 3 O-Atome nehmen 6 e⁻ auf." },
            { q: "Wie lautet die korrekte Gleichung für die Magnesiumverbrennung?", options: ["Mg + O → MgO", "2 Mg + O₂ → 2 MgO", "Mg₂ + O → MgO", "Mg + O₂ → MgO₂"], correct: 1, e: "Sauerstoff liegt als O₂ vor. Ausgeglichen: 2 Mg + O₂ → 2 MgO." }
          ]
        }
      ]
    },

    /* ================= 4. SÄUREN & BASEN ================= */
    {
      id: "saeuren-basen",
      title: "Säuren & Basen",
      short: "Vom Zitronensaft bis zur Natronlauge: Wie Säuren und Basen wirken, was der pH-Wert verrät und wie Neutralisation funktioniert.",
      area: "saeuren",
      icon: "flask",
      level: 2,
      minutes: 36,
      intro: "Säuren und Basen begegnen dir jeden Tag: im Essig, im Mineralwasser, in der Seife und im Magen. Mit dem pH-Wert kannst du ihre Stärke messen – und mit einer Neutralisation wieder aufheben.",
      goals: [
        "Säuren und Basen anhand ihrer Eigenschaften erkennen",
        "Indikatoren und ihre Farben benennen",
        "Den pH-Wert einordnen und seine Logarithmik erklären",
        "Neutralisationsgleichungen aufstellen",
        "Säuren und Basen im Alltag sicher einordnen"
      ],
      lessons: [
        {
          id: "eigenschaften",
          title: "Säuren und Basen erkennen",
          minutes: 11,
          summary: "Saure und basische Lösungen – und wie man sie sicher unterscheidet.",
          blocks: [
            { t: "p", text: "Säuren wie Salzsäure oder Essigsäure schmecken sauer – aber im Labor wird <b>niemals</b> probiert. Sicher erkennst du sie mit Indikatoren oder dem pH-Wert." },
            { t: "table", head: ["Indikator", "in Säure", "neutral", "in Base"], rows: [
              ["Lackmus", "rot", "violett", "blau"],
              ["Phenolphthalein", "farblos", "farblos", "rot/pink"],
              ["Universalindikator", "rot bis orange", "grün", "blau bis violett"]
            ]},
            { t: "def", term: "Säure (Brønsted)", text: "Eine Säure ist ein Protonendonator: Sie gibt H⁺-Ionen (Protonen) ab. In Wasser entstehen dabei Oxonium-Ionen H₃O⁺." },
            { t: "def", term: "Base (Brønsted)", text: "Eine Base ist ein Protonenakzeptor: Sie nimmt H⁺-Ionen auf. In Wasser entstehen Hydroxid-Ionen OH⁻." },
            { t: "formula", lines: ["HCl + H₂O → H₃O⁺ + Cl⁻", "NaOH → Na⁺ + OH⁻"], caption: "Salzsäure reagiert sauer, Natronlauge basisch" },
            { t: "p", text: "Wichtige Säuren sind Salzsäure (HCl), Schwefelsäure (H₂SO₄), Salpetersäure (HNO₃) und Essigsäure (CH₃COOH). Wichtige Basen sind Natriumhydroxid (NaOH), Calciumhydroxid (Ca(OH)₂) und Ammoniak (NH₃)." },
            { t: "note", label: "Sicherheit", text: "Konzentrierte Säuren und Basen sind <b>ätzend</b>. Immer Schutzbrille tragen, Säure nie ins Wasser geben (umgekehrt: Wasser langsam zur Säure), und beim Verdünnen Wärme beachten." },
            { t: "p", text: "Säuren greifen viele Metalle an und bilden dabei Wasserstoff. Basen fühlen sich seifig an, weil sie Fette auf der Haut angreifen – auch das ist ein Grund, sie nicht anzufassen." }
          ],
          quiz: [
            { q: "Welche Farbe zeigt Lackmus in einer sauren Lösung?", options: ["blau", "rot", "grün", "farblos"], correct: 1, e: "Lackmus wird in Säuren rot, in Basen blau. In neutraler Lösung bleibt es violett." },
            { q: "Was gibt eine Säure nach Brønsted ab?", options: ["Elektronen", "Protonen (H⁺)", "Neutronen", "OH⁻-Ionen"], correct: 1, e: "Säuren sind Protonendonatoren: Sie geben H⁺-Ionen ab, die in Wasser H₃O⁺ bilden." },
            { q: "Wie entsteht aus Natriumhydroxid eine basische Lösung?", options: ["NaOH gibt H⁺ ab", "NaOH bildet OH⁻-Ionen", "NaOH nimmt Elektronen auf", "NaOH zerfällt zu Natrium und Wasser"], correct: 1, e: "NaOH dissoziiert in Na⁺ und OH⁻. Die Hydroxid-Ionen machen die Lösung basisch." }
          ]
        },
        {
          id: "ph-wert",
          title: "Der pH-Wert",
          minutes: 12,
          summary: "Eine Zahl zwischen 0 und 14 – und warum sie logarithmisch ist.",
          blocks: [
            { t: "p", text: "Der <b>pH-Wert</b> gibt an, wie sauer oder basisch eine Lösung ist. Er hängt von der Konzentration der Oxonium-Ionen ab: Je mehr H₃O⁺, desto saurer." },
            { t: "figure", kind: "ph", caption: "Die pH-Skala von 0 (sehr sauer) bis 14 (sehr basisch). pH 7 ist neutral." },
            { t: "formula", lines: ["pH = −log₁₀ c(H₃O⁺)", "c in mol/L"], caption: "Zusammenhang zwischen Konzentration und pH-Wert" },
            { t: "table", head: ["Lösung", "pH-Wert", "Einordnung"], rows: [
              ["Magensäure", "1 – 2", "stark sauer"],
              ["Zitronensaft", "≈ 2,4", "sauer"],
              ["Essig", "≈ 3", "sauer"],
              ["Kaffee", "≈ 5", "schwach sauer"],
              ["Reines Wasser", "7", "neutral"],
              ["Seife", "≈ 9", "schwach basisch"],
              ["Natronlauge", "13 – 14", "stark basisch"]
            ]},
            { t: "note", label: "Merke", text: "Die pH-Skala ist <b>logarithmisch</b>: Ein pH-Wert von 3 bedeutet zehnmal so viele H₃O⁺-Ionen wie pH 4 und hundertmal so viele wie pH 5. Ein Unterschied von 1 ist also ein Faktor 10." },
            { t: "p", text: "Misst man den pH-Wert, nutzt man Universalindikatorpapier oder ein pH-Meter. Für genaue Messungen wird das pH-Meter vorher mit Pufferlösungen kalibriert." },
            { t: "p", text: "Beim Verdünnen einer Säure mit Wasser steigt der pH-Wert in Richtung 7 – aber er erreicht 7 nie ganz, solange noch Säure vorhanden ist." }
          ],
          quiz: [
            { q: "Welcher pH-Wert ist neutral?", options: ["0", "7", "10", "14"], correct: 1, e: "pH 7 ist neutral – zum Beispiel reines Wasser bei 25 °C." },
            { q: "Wie viel mehr H₃O⁺ hat eine Lösung mit pH 2 gegenüber pH 4?", options: ["2-mal", "10-mal", "100-mal", "1000-mal"], correct: 2, e: "Zwei pH-Stufen entsprechen dem Faktor 10² = 100." },
            { q: "Welche Lösung ist basisch?", options: ["Zitronensaft (pH 2,4)", "Kaffee (pH 5)", "Seife (pH 9)", "Essig (pH 3)"], correct: 2, e: "Alles über pH 7 ist basisch. Seife liegt mit pH 9 im basischen Bereich." }
          ]
        },
        {
          id: "neutralisation",
          title: "Neutralisation & Salzbildung",
          minutes: 13,
          summary: "Säure trifft Base: Es entsteht Salz und Wasser.",
          blocks: [
            { t: "p", text: "Gibt man zu einer Säure eine Base, verschwinden die typischen Eigenschaften beider. Es entsteht ein <b>Salz</b> und <b>Wasser</b> – die Lösung wird neutraler. Dieser Vorgang heißt <b>Neutralisation</b>." },
            { t: "formula", lines: ["Säure + Base → Salz + Wasser", "HCl + NaOH → NaCl + H₂O", "H₃O⁺ + OH⁻ → 2 H₂O"], caption: "Neutralisation am Beispiel Salzsäure und Natronlauge" },
            { t: "figure", kind: "neutral", caption: "Die Oxonium-Ionen der Säure und die Hydroxid-Ionen der Base bilden Wasser. Die übrigen Ionen bilden das Salz." },
            { t: "p", text: "Welches Salz entsteht, verrät die Kombination: Salzsäure + Natronlauge → Natriumchlorid. Schwefelsäure + Calciumhydroxid → Calciumsulfat. Die Namen setzen sich aus dem Metall der Base und dem Säurerest zusammen." },
            { t: "table", head: ["Säure", "Base", "Salz"], rows: [
              ["HCl", "NaOH", "NaCl (Natriumchlorid)"],
              ["H₂SO₄", "Ca(OH)₂", "CaSO₄ (Calciumsulfat)"],
              ["HNO₃", "KOH", "KNO₃ (Kaliumnitrat)"],
              ["CH₃COOH", "NaOH", "CH₃COONa (Natriumacetat)"]
            ]},
            { t: "note", label: "Merke", text: "Neutralisation ist eine exotherme Reaktion – die Lösung erwärmt sich. Der Punkt, an dem Säure und Base genau vollständig reagiert haben, heißt <b>Äquivalenzpunkt</b> (pH 7)." },
            { t: "p", text: "Im Alltag begegnet dir die Neutralisation ständig: Sodbrennen wird mit basischen Tabletten behandelt, Zahnpasta neutralisiert Säuren im Mund, und Kalk wird mit Säure entfernt. Auch saurer Regen wird teilweise durch basische Böden neutralisiert." }
          ],
          quiz: [
            { q: "Was entsteht bei der Neutralisation von Salzsäure und Natronlauge?", options: ["Natriumchlorid und Wasser", "Natrium und Chlor", "Nur Wasser", "Natriumoxid"], correct: 0, e: "HCl + NaOH → NaCl + H₂O: Es entstehen Kochsalz und Wasser." },
            { q: "Welches Salz bildet sich aus Schwefelsäure und Kaliumhydroxid?", options: ["Kaliumchlorid", "Kaliumsulfat", "Kaliumnitrat", "Calciumsulfat"], correct: 1, e: "H₂SO₄ + 2 KOH → K₂SO₄ + 2 H₂O. Es entsteht Kaliumsulfat." },
            { q: "Warum hilft eine basische Tablette bei Sodbrennen?", options: ["Sie kühlt den Magen", "Sie neutralisiert überschüssige Magensäure", "Sie tötet Bakterien", "Sie bildet mehr Säure"], correct: 1, e: "Die Base reagiert mit der überschüssigen Säure im Magen und neutralisiert sie." }
          ]
        }
      ]
    },

    /* ================= 5. ENERGIE ================= */
    {
      id: "energie",
      title: "Energie & Katalyse",
      short: "Warum wird eine Lösung warm, eine andere kalt? Und wie schafft es ein Katalysator, Reaktionen anzukurbeln?",
      area: "reaktion",
      icon: "energy",
      level: 2,
      minutes: 24,
      intro: "Keine Reaktion läuft ohne Energieänderung ab. Manche setzen Energie frei, andere brauchen sie. Und fast jede Reaktion beginnt mit einer Hürde – der Aktivierungsenergie.",
      goals: [
        "Exotherme und endotherme Reaktionen unterscheiden",
        "Energieprofile lesen",
        "Die Rolle der Aktivierungsenergie erklären",
        "Die Wirkung eines Katalysators beschreiben"
      ],
      lessons: [
        {
          id: "exotherm-endotherm",
          title: "Exotherm & endotherm",
          minutes: 12,
          summary: "Energie rein oder raus – das entscheidet über die Temperatur.",
          blocks: [
            { t: "p", text: "Bei chemischen Reaktionen wird Energie umgesetzt. Gibt eine Reaktion Energie an die Umgebung ab, wird sie <b>exotherm</b> genannt. Nimmt sie Energie auf, ist sie <b>endotherm</b>." },
            { t: "figure", kind: "energy", caption: "Exotherm: Die Produkte liegen energetisch tiefer als die Edukte. Die Differenz wird als Wärme frei." },
            { t: "def", term: "Exotherm", text: "Eine Reaktion, bei der Energie freigesetzt wird. Die Umgebung erwärmt sich. ΔH ist negativ." },
            { t: "def", term: "Endotherm", text: "Eine Reaktion, bei der Energie aufgenommen wird. Die Umgebung kühlt ab. ΔH ist positiv." },
            { t: "table", head: ["Reaktion", "Typ", "Beobachtung"], rows: [
              ["Verbrennung von Holz", "exotherm", "wird heiß, leuchtet"],
              ["Neutralisation", "exotherm", "Lösung erwärmt sich"],
              ["Photosynthese", "endotherm", "braucht Lichtenergie"],
              ["Elektrolyse von Wasser", "endotherm", "braucht elektrische Energie"],
              ["Lösen von Ammoniumnitrat", "endotherm", "Lösung kühlt ab"]
            ]},
            { t: "note", label: "Merke", text: "Die <b>Enthalpie</b> ΔH beschreibt die Energieänderung. Negatives ΔH bedeutet exotherm (Energie wird frei), positives ΔH bedeutet endotherm (Energie wird aufgenommen)." },
            { t: "p", text: "Viele Reaktionen brauchen zunächst Energie, um überhaupt in Gang zu kommen – zum Beispiel das Anzünden eines Streichholzes. Diese Startenergie heißt Aktivierungsenergie." }
          ],
          quiz: [
            { q: "Wie nennt man eine Reaktion, die Wärme an die Umgebung abgibt?", options: ["endotherm", "exotherm", "isotherm", "neutral"], correct: 1, e: "Exotherm bedeutet „Energie nach außen“. Die Umgebung erwärmt sich." },
            { q: "Welche Reaktion ist endotherm?", options: ["Verbrennung von Magnesium", "Neutralisation", "Photosynthese", "Rosten von Eisen"], correct: 2, e: "Die Photosynthese braucht Lichtenergie, um Zucker aufzubauen – sie ist endotherm." },
            { q: "Was bedeutet ein negatives ΔH?", options: ["Energie wird aufgenommen", "Energie wird frei", "Die Reaktion läuft nicht ab", "Es entsteht Wasser"], correct: 1, e: "Negatives ΔH zeigt: Die Produkte haben weniger Energie als die Edukte – die Differenz wird frei." }
          ]
        },
        {
          id: "katalyse",
          title: "Aktivierungsenergie & Katalysator",
          minutes: 12,
          summary: "Die Hürde vor der Reaktion – und wie man sie senkt.",
          blocks: [
            { t: "p", text: "Damit eine Reaktion startet, müssen sich Teilchen mit ausreichender Energie treffen. Die Energie, die mindestens nötig ist, heißt <b>Aktivierungsenergie</b>. Sie ist wie eine Hürde auf dem Weg vom Edukt zum Produkt." },
            { t: "figure", kind: "catalyst", caption: "Der Katalysator senkt die Aktivierungsenergie. Die Energiebilanz der Reaktion bleibt gleich." },
            { t: "def", term: "Katalysator", text: "Ein Katalysator beschleunigt eine Reaktion, indem er die Aktivierungsenergie herabsetzt. Er wird dabei nicht verbraucht und verändert die Lage des Gleichgewichts nicht." },
            { t: "p", text: "Katalysatoren sind in Technik und Natur allgegenwärtig: Der Katalysator im Auto wandelt Schadstoffe um, Enzyme im Körper spalten Nährstoffe, und bei der Haber-Bosch-Synthese entsteht mit Eisenkatalysator Ammoniak für Düngemittel." },
            { t: "note", label: "Merke", text: "Ein Katalysator macht eine Reaktion <b>schneller</b>, aber nicht <b>ergiebiger</b>. Er senkt nur die Hürde – die Energie, die insgesamt frei wird oder nötig ist, bleibt gleich." },
            { t: "p", text: "In der Natur arbeiten Enzyme oft hochspezifisch: Das Enzym Katalase baut Wasserstoffperoxid extrem schnell ab. Schon eine kleine Menge reicht, weil der Katalysator nach der Reaktion wieder unverändert vorliegt." }
          ],
          quiz: [
            { q: "Was senkt ein Katalysator?", options: ["die Produktmenge", "die Aktivierungsenergie", "die Temperatur", "die Atomzahl"], correct: 1, e: "Er bietet einen leichteren Weg über die Energiehürde – die Aktivierungsenergie sinkt." },
            { q: "Wird ein Katalysator bei der Reaktion verbraucht?", options: ["Ja, vollständig", "Nein, er bleibt erhalten", "Nur bei großer Hitze", "Nur bei Gasen"], correct: 1, e: "Ein Katalysator wird nicht verbraucht; er kann die Reaktion immer wieder ermöglichen." },
            { q: "Welche Aussage über Katalysatoren ist falsch?", options: ["Sie beschleunigen Reaktionen", "Sie senken die Aktivierungsenergie", "Sie erhöhen die Energieausbeute", "Sie können in der Natur vorkommen (Enzyme)"], correct: 2, e: "Die Energieausbeute bleibt gleich. Der Katalysator ändert nur den Weg, nicht das energetische Ergebnis." }
          ]
        }
      ]
    },
    /* ================= 6. ORGANIK ================= */
    {
      id: "organik",
      title: "Organische Chemie",
      short: "Kohlenstoff kann Ketten, Ringe und Verzweigungen bilden – die Grundlage von Erdgas, Benzin, Kunststoffen und Alkohol.",
      area: "organik",
      icon: "chain",
      level: 2,
      minutes: 34,
      intro: "Rund 40 Millionen bekannte Verbindungen – und fast alle enthalten Kohlenstoff. Warum das so ist und wie Alkane, Alkene und Alkohole aufgebaut sind, lernst du hier.",
      goals: [
        "Alkane benennen und ihre Summenformel angeben",
        "Die homologe Reihe der Alkane erklären",
        "Alkene an der Doppelbindung erkennen",
        "Alkohole und die OH-Gruppe beschreiben",
        "Eine einfache Nomenklatur anwenden"
      ],
      lessons: [
        {
          id: "alkane",
          title: "Alkane – gesättigte Kohlenwasserstoffe",
          minutes: 12,
          summary: "Methan, Ethan, Propan: die einfachste Familie der organischen Chemie.",
          blocks: [
            { t: "p", text: "Verbindungen aus Kohlenstoff und Wasserstoff heißen <b>Kohlenwasserstoffe</b>. Enthalten sie nur Einfachbindungen, sind es <b>Alkane</b> – sie sind „gesättigt“, weil jedes Kohlenstoffatom vier Bindungen hat und kein weiteres Atom mehr aufnehmen kann." },
            { t: "figure", kind: "alkane", caption: "Methan (CH₄), Ethan (C₂H₆) und Propan (C₃H₈) – Kohlenstoffketten mit Einfachbindungen." },
            { t: "table", head: ["Name", "Summenformel", "Struktur", "Verwendung"], rows: [
              ["Methan", "CH₄", "CH₄", "Erdgas"],
              ["Ethan", "C₂H₆", "CH₃–CH₃", "Brenngas"],
              ["Propan", "C₃H₈", "CH₃–CH₂–CH₃", "Gasgrill, Camping"],
              ["Butan", "C₄H₁₀", "CH₃–CH₂–CH₂–CH₃", "Feuerzeug"]
            ]},
            { t: "formula", lines: ["CₙH₂ₙ₊₂"], caption: "Allgemeine Summenformel der Alkane (homologe Reihe)" },
            { t: "p", text: "Jedes weitere Glied der Reihe hat ein Kohlenstoffatom und zwei Wasserstoffatome mehr. Diese systematische Abfolge heißt <b>homologe Reihe</b>. Die Vorsilben Meth-, Eth-, Prop-, But- geben die Anzahl der Kohlenstoffatome an, die Endung <b>-an</b> steht für Alkane." },
            { t: "note", label: "Merke", text: "Alkane sind unpolar, lösen sich kaum in Wasser und brennen zu CO₂ und H₂O. Mit steigender Kettenlänge steigen Siedepunkt und Viskosität: Methan ist gasförmig, Octan flüssig, Paraffin fest." },
            { t: "p", text: "Bei mehr als drei Kohlenstoffatomen gibt es Verzweigungen – Isomere. Butan und 2-Methylpropan haben beide die Formel C₄H₁₀, aber unterschiedliche Strukturen und Eigenschaften." }
          ],
          quiz: [
            { q: "Welche Summenformel hat Propan?", options: ["CH₄", "C₂H₆", "C₃H₈", "C₄H₁₀"], correct: 2, e: "Propan hat drei Kohlenstoffatome: C₃H₂·₃₊₂ = C₃H₈." },
            { q: "Was bedeutet „gesättigt“ bei Alkanen?", options: ["Es sind nur Einfachbindungen vorhanden", "Sie sind mit Wasser gesättigt", "Sie enthalten Sauerstoff", "Sie sind immer gasförmig"], correct: 0, e: "Gesättigt heißt: Alle Bindungen sind Einfachbindungen; es können keine Atome mehr addiert werden." },
            { q: "Welche allgemeine Formel gilt für Alkane?", options: ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙHₙ", "CₙH₂ₙ₋₂"], correct: 1, e: "Alkane folgen CₙH₂ₙ₊₂ – zum Beispiel C₃H₈ für Propan." }
          ]
        },
        {
          id: "alkene",
          title: "Alkene – mit Doppelbindung",
          minutes: 10,
          summary: "Eine Doppelbindung macht Moleküle reaktionsfreudig.",
          blocks: [
            { t: "p", text: "Enthält ein Kohlenwasserstoff eine <b>Doppelbindung</b>, spricht man von einem <b>Alken</b>. Es ist „ungesättigt“, weil weitere Atome an die Doppelbindung addiert werden können." },
            { t: "table", head: ["Name", "Summenformel", "Struktur"], rows: [
              ["Ethen", "C₂H₄", "CH₂=CH₂"],
              ["Propen", "C₃H₆", "CH₂=CH–CH₃"],
              ["Buten", "C₄H₈", "CH₂=CH–CH₂–CH₃"]
            ]},
            { t: "formula", lines: ["CₙH₂ₙ"], caption: "Allgemeine Summenformel der Alkene mit einer Doppelbindung" },
            { t: "p", text: "Die Doppelbindung ist die reaktive Stelle des Moleküls. Bei einer <b>Addition</b> wird sie geöffnet: Ethen reagiert mit Wasserstoff zu Ethan, mit Brom zu 1,2-Dibromethan." },
            { t: "formula", lines: ["CH₂=CH₂ + H₂ → CH₃–CH₃", "CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br"], caption: "Addition an die Doppelbindung" },
            { t: "note", label: "Nachweis", text: "Bromwasser ist braun-orange. Gibt man es zu einem Alken, wird es <b>entfärbt</b> – ein typischer Nachweis für Doppelbindungen. Alkane entfärben Bromwasser nicht." },
            { t: "p", text: "Ethen ist ein wichtiger Rohstoff: Aus ihm entsteht Polyethylen (PE), der Kunststoff für Folien und Flaschen. Bei der Polymerisation verbinden sich viele Ethen-Moleküle zu einer langen Kette." }
          ],
          quiz: [
            { q: "Welche Bindung ist typisch für Alkene?", options: ["Dreifachbindung", "Doppelbindung", "nur Einfachbindungen", "Ionenbindung"], correct: 1, e: "Alkene enthalten mindestens eine C=C-Doppelbindung und sind dadurch ungesättigt." },
            { q: "Welche Summenformel hat Ethen?", options: ["C₂H₆", "C₂H₄", "C₃H₈", "CH₄"], correct: 1, e: "Ethen ist C₂H₄ – zwei Kohlenstoffatome mit einer Doppelbindung." },
            { q: "Woran erkennst du eine Doppelbindung im Experiment?", options: ["Bromwasser wird entfärbt", "Lackmus wird rot", "Es entsteht Wasserstoff", "Die Lösung wird blau"], correct: 0, e: "Die Addition von Brom an die Doppelbindung entfärbt das braune Bromwasser." }
          ]
        },
        {
          id: "alkohole",
          title: "Alkohole & die OH-Gruppe",
          minutes: 12,
          summary: "Ethanol, Gärung und warum Alkohole anders riechen und sieden.",
          blocks: [
            { t: "p", text: "Ersetzt man in einem Alkan ein Wasserstoffatom durch eine <b>Hydroxylgruppe (–OH)</b>, entsteht ein <b>Alkohol</b>. Die OH-Gruppe ist die funktionelle Gruppe – sie bestimmt die typischen Eigenschaften." },
            { t: "table", head: ["Name", "Formel", "Besonderheit"], rows: [
              ["Methanol", "CH₃OH", "sehr giftig, Brennspiritus"],
              ["Ethanol", "C₂H₅OH", "Trinkalkohol, Desinfektion"],
              ["Propanol", "C₃H₇OH", "Lösungsmittel"],
              ["Glycerin", "C₃H₅(OH)₃", "drei OH-Gruppen, feuchtigkeitsspendend"]
            ]},
            { t: "figure", kind: "alcohol", caption: "Ethanol: Die OH-Gruppe ist polar und bildet Wasserstoffbrücken – deshalb ist Ethanol mit Wasser mischbar." },
            { t: "p", text: "Ethanol entsteht bei der <b>alkoholischen Gärung</b>: Hefe wandelt Zucker in Ethanol und Kohlenstoffdioxid um. Durch <b>Destillation</b> wird der Alkohol vom Wasser getrennt – so entsteht Branntwein oder Spiritus." },
            { t: "formula", lines: ["C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂"], caption: "Alkoholische Gärung (vereinfacht)" },
            { t: "note", label: "Merke", text: "Alkohole sieden deutlich höher als vergleichbare Alkane, weil die OH-Gruppen <b>Wasserstoffbrücken</b> ausbilden. Ethanol siedet bei 78 °C, Ethan dagegen bei −89 °C." },
            { t: "p", text: "Ethanol ist ein Lösungsmittel für viele Stoffe, aber auch ein Nervengift. Methanol ist bereits in kleinen Mengen lebensgefährlich – deshalb niemals unbekannte Flüssigkeiten trinken." }
          ],
          quiz: [
            { q: "Welche funktionelle Gruppe kennzeichnet einen Alkohol?", options: ["–COOH", "–OH", "–NH₂", "C=C"], correct: 1, e: "Die Hydroxylgruppe –OH macht aus einem Alkan einen Alkohol." },
            { q: "Was entsteht bei der alkoholischen Gärung aus Glucose?", options: ["Ethanol und CO₂", "Essig und Wasser", "Methan und Wasserstoff", "Nur Wasser"], correct: 0, e: "Hefe vergärt Zucker zu Ethanol und Kohlenstoffdioxid." },
            { q: "Warum siedet Ethanol höher als Ethan?", options: ["Ethanol ist schwerer", "OH-Gruppen bilden Wasserstoffbrücken", "Ethanol ist unpolar", "Ethan hat mehr Atome"], correct: 1, e: "Wasserstoffbrücken zwischen den OH-Gruppen müssen beim Sieden überwunden werden – das kostet mehr Energie." }
          ]
        }
      ]
    },

    /* ================= 7. RECHNEN ================= */
    {
      id: "rechnen",
      title: "Chemisches Rechnen",
      short: "Mol, molare Masse und Konzentration: die Mathematik hinter jeder Reaktion – Schritt für Schritt erklärt.",
      area: "rechnen",
      icon: "calc",
      level: 3,
      minutes: 36,
      intro: "Chemiker zählen nicht einzelne Atome – sie wiegen Stoffportionen. Mit der Stoffmenge, der molaren Masse und der Konzentration kannst du berechnen, wie viel von einem Stoff reagiert.",
      goals: [
        "Die Stoffmenge n und die Avogadro-Konstante erklären",
        "Die molare Masse aus dem PSE berechnen",
        "Masse, Stoffmenge und Teilchenzahl ineinander umrechnen",
        "Konzentrationen berechnen und Lösungen herstellen",
        "Mengen aus Reaktionsgleichungen bestimmen"
      ],
      lessons: [
        {
          id: "mol",
          title: "Die Stoffmenge mol",
          minutes: 11,
          summary: "Ein Dutzend für Teilchen – nur deutlich größer.",
          blocks: [
            { t: "p", text: "Ein einzelnes Atom wiegt fast nichts. Deshalb rechnet man in der Chemie mit einer festen Portion: dem <b>Mol</b>. Ein Mol enthält immer die gleiche Anzahl an Teilchen, egal um welchen Stoff es sich handelt." },
            { t: "def", term: "Stoffmenge n", text: "Die Stoffmenge gibt an, wie viele Teilchen einer Portion enthalten sind. Ihre Einheit ist mol." },
            { t: "formula", lines: ["1 mol = 6,022 · 10²³ Teilchen", "N = n · N_A"], caption: "Avogadro-Konstante N_A = 6,022 · 10²³ mol⁻¹" },
            { t: "note", label: "Merke", text: "6,022 · 10²³ ist eine unfassbar große Zahl – ungefähr so viele Sandkörner, wie es auf der Erde Strände gibt. Man nennt sie <b>Avogadro-Konstante</b>." },
            { t: "example", title: "Wie viele Teilchen sind in 0,5 mol Wasser?", steps: [
              "N = n · N_A",
              "N = 0,5 mol · 6,022 · 10²³ mol⁻¹",
              "N ≈ 3,011 · 10²³ Teilchen"
            ], result: "Etwa 3 · 10²³ Wasser-Teilchen." },
            { t: "p", text: "Die Stoffmenge ist die Brücke zwischen der unsichtbaren Teilchenebene und der messbaren Masse im Labor." }
          ],
          quiz: [
            { q: "Wie viele Teilchen enthält 1 mol eines Stoffes?", options: ["6,022 · 10²³", "6,022 · 10²²", "1 · 10²³", "1000"], correct: 0, e: "Ein Mol enthält immer 6,022 · 10²³ Teilchen – die Avogadro-Konstante." },
            { q: "Welche Einheit hat die Stoffmenge n?", options: ["g", "mol", "u", "L"], correct: 1, e: "Die Stoffmenge wird in mol angegeben." },
            { q: "Wie viele Teilchen sind in 2 mol enthalten?", options: ["6,022 · 10²³", "1,2044 · 10²⁴", "3,011 · 10²³", "12,044 · 10²³"], correct: 1, e: "2 · 6,022 · 10²³ = 1,2044 · 10²⁴ Teilchen." }
          ]
        },
        {
          id: "molare-masse",
          title: "Molare Masse",
          minutes: 12,
          summary: "Vom PSE direkt zur Waage: Wie schwer ist ein Mol?",
          blocks: [
            { t: "p", text: "Die <b>molare Masse M</b> gibt an, wie viel ein Mol eines Stoffes wiegt. Sie wird in g/mol angegeben. Praktischerweise entspricht sie bei Atomen fast genau der Atommasse aus dem PSE in u." },
            { t: "formula", lines: ["M = m / n", "n = m / M", "m = n · M"], caption: "Der Zusammenhang zwischen Masse, Stoffmenge und molarer Masse" },
            { t: "example", title: "Molare Masse von Wasser (H₂O)", steps: [
              "M(H) = 1 g/mol, zwei Wasserstoffatome: 2 g/mol",
              "M(O) = 16 g/mol",
              "M(H₂O) = 2 + 16 = 18 g/mol"
            ], result: "1 mol Wasser wiegt 18 g." },
            { t: "table", head: ["Stoff", "M in g/mol", "1 mol wiegt"], rows: [
              ["H₂O", "18", "18 g"],
              ["NaCl", "23 + 35,5 = 58,5", "58,5 g"],
              ["CO₂", "12 + 2·16 = 44", "44 g"],
              ["C₆H₁₂O₆", "6·12 + 12·1 + 6·16 = 180", "180 g"]
            ]},
            { t: "note", label: "Merke", text: "Berechne die molare Masse, indem du alle Atommassen aus dem PSE addierst. Die Zahlen stehen meist unter dem Elementsymbol." },
            { t: "p", text: "Mit M kannst du jede Masse in eine Stoffmenge umrechnen. Wiegen kannst du im Labor mit einer Waage – zählen kannst du Atome nicht." }
          ],
          quiz: [
            { q: "Wie groß ist die molare Masse von CO₂?", options: ["28 g/mol", "44 g/mol", "32 g/mol", "12 g/mol"], correct: 1, e: "C = 12 g/mol, O = 16 g/mol: 12 + 2·16 = 44 g/mol." },
            { q: "Wie viel wiegen 2 mol Wasser (M = 18 g/mol)?", options: ["9 g", "18 g", "36 g", "180 g"], correct: 2, e: "m = n · M = 2 mol · 18 g/mol = 36 g." },
            { q: "Wie rechnest du von Masse auf Stoffmenge um?", options: ["n = m · M", "n = m / M", "n = M / m", "n = m + M"], correct: 1, e: "n = m / M – Masse geteilt durch molare Masse ergibt die Stoffmenge." }
          ]
        },
        {
          id: "konzentration",
          title: "Konzentration & Reaktionsgleichungen",
          minutes: 13,
          summary: "Wie viel Stoff steckt in einem Liter – und wie viel Produkt entsteht?",
          blocks: [
            { t: "p", text: "In der Laborpraxis arbeitet man mit Lösungen. Die <b>Konzentration c</b> gibt an, wie viel Stoffmenge in einem Liter Lösung steckt." },
            { t: "formula", lines: ["c = n / V", "n = c · V"], caption: "Stoffmengenkonzentration in mol/L" },
            { t: "example", title: "500 mL einer 0,2-mol/L-Lösung herstellen", steps: [
              "V = 0,5 L, c = 0,2 mol/L",
              "n = c · V = 0,2 · 0,5 = 0,1 mol",
              "m = n · M – für NaCl: 0,1 mol · 58,5 g/mol = 5,85 g"
            ], result: "5,85 g NaCl einwiegen und mit Wasser auf 500 mL auffüllen." },
            { t: "p", text: "Reaktionsgleichungen liefern das Mengenverhältnis. Die Koeffizienten sagen, in welchem Verhältnis Teilchen – und damit auch Stoffmengen – reagieren." },
            { t: "example", title: "Wie viel Wasser entsteht aus 4 g Wasserstoff?", steps: [
              "2 H₂ + O₂ → 2 H₂O",
              "n(H₂) = m / M = 4 g / 2 g/mol = 2 mol",
              "Verhältnis H₂ : H₂O = 2 : 2 = 1 : 1",
              "n(H₂O) = 2 mol, m(H₂O) = 2 mol · 18 g/mol = 36 g"
            ], result: "Aus 4 g Wasserstoff entstehen 36 g Wasser." },
            { t: "note", label: "Merke", text: "Der Weg ist immer gleich: <b>Masse → Stoffmenge → Verhältnis aus der Gleichung → Stoffmenge → Masse</b>. Die Reaktionsgleichung ist dein Rezept." }
          ],
          quiz: [
            { q: "Welche Einheit hat die Stoffmengenkonzentration?", options: ["g/L", "mol/L", "mol", "L/mol"], correct: 1, e: "Die Konzentration c wird in mol/L angegeben." },
            { q: "Wie viel Stoff sind in 2 L einer 0,5-mol/L-Lösung?", options: ["0,25 mol", "0,5 mol", "1 mol", "2 mol"], correct: 2, e: "n = c · V = 0,5 mol/L · 2 L = 1 mol." },
            { q: "2 H₂ + O₂ → 2 H₂O. Wie viel mol Wasser entstehen aus 4 mol H₂?", options: ["2 mol", "4 mol", "8 mol", "1 mol"], correct: 1, e: "Das Verhältnis H₂ : H₂O ist 2 : 2, also 1 : 1. Aus 4 mol H₂ entstehen 4 mol H₂O." }
          ]
        }
      ]
    },

    /* ================= 8. ELEKTROCHEMIE ================= */
    {
      id: "elektrochemie",
      title: "Elektrochemie",
      short: "Wie aus einer Redoxreaktion Strom wird – und wie man mit Strom umgekehrt Stoffe zerlegt.",
      area: "reaktion",
      icon: "battery",
      level: 3,
      minutes: 24,
      intro: "Jede Batterie ist eine kontrollierte Redoxreaktion. Und jede Elektrolyse ist eine Redoxreaktion, die mit Strom erzwungen wird. Hier siehst du beide Richtungen.",
      goals: [
        "Aufbau einer galvanischen Zelle beschreiben",
        "Anode und Kathode richtig zuordnen",
        "Die Spannung aus den Standardpotenzialen abschätzen",
        "Die Elektrolyse als Umkehrung erklären",
        "Anwendungen im Alltag nennen"
      ],
      lessons: [
        {
          id: "galvanische-zelle",
          title: "Die galvanische Zelle",
          minutes: 12,
          summary: "Zink und Kupfer in einer Lösung – und plötzlich fließt Strom.",
          blocks: [
            { t: "p", text: "Taucht man Zink und Kupfer in geeignete Salzlösungen und verbindet sie, fließen Elektronen vom unedleren Zink zum edleren Kupfer. Eine <b>galvanische Zelle</b> wandelt chemische Energie in elektrische Energie um." },
            { t: "figure", kind: "cell", caption: "Daniell-Element: Zink gibt Elektronen ab (Anode), Kupfer nimmt sie auf (Kathode). Die Salzbrücke schließt den Stromkreis." },
            { t: "formula", lines: ["Zn → Zn²⁺ + 2 e⁻   (Oxidation, Anode)", "Cu²⁺ + 2 e⁻ → Cu   (Reduktion, Kathode)"], caption: "Die Teilreaktionen im Daniell-Element" },
            { t: "note", label: "Merke", text: "An der <b>Anode</b> findet die <b>Oxidation</b> statt, an der <b>Kathode</b> die <b>Reduktion</b>. Im Daniell-Element ist Zink die Anode (Minuspol), Kupfer die Kathode (Pluspol)." },
            { t: "table", head: ["Halbzelle", "Standardpotenzial", "Rolle"], rows: [
              ["Zn/Zn²⁺", "−0,76 V", "Anode (Elektronenabgabe)"],
              ["Cu/Cu²⁺", "+0,34 V", "Kathode (Elektronenaufnahme)"]
            ]},
            { t: "p", text: "Die Zellspannung ergibt sich aus der Differenz der Potenziale: 0,34 V − (−0,76 V) = 1,10 V. Je größer der Unterschied, desto mehr Spannung liefert die Zelle." },
            { t: "p", text: "Batterien und Akkus nutzen dasselbe Prinzip. Ein Akku ist umkehrbar: Beim Laden wird die Reaktion mit Strom rückwärts angetrieben." }
          ],
          quiz: [
            { q: "Wo findet die Oxidation statt?", options: ["an der Kathode", "an der Anode", "in der Salzbrücke", "am Pluspol"], correct: 1, e: "Oxidation an der Anode – dort werden Elektronen abgegeben." },
            { q: "Welche Spannung liefert das Daniell-Element ungefähr?", options: ["0,34 V", "0,76 V", "1,10 V", "2,00 V"], correct: 2, e: "0,34 V − (−0,76 V) = 1,10 V." },
            { q: "Was macht die Salzbrücke?", options: ["Sie transportiert Elektronen", "Sie schließt den Stromkreis und gleicht Ladungen aus", "Sie kühlt die Zelle", "Sie erzeugt Kupfer"], correct: 1, e: "Die Salzbrücke ermöglicht den Ionenfluss und verhindert, dass sich Ladungen aufbauen." }
          ]
        },
        {
          id: "elektrolyse",
          title: "Elektrolyse",
          minutes: 12,
          summary: "Mit Strom gegen den Berg: Wasserstoff, Galvanisieren und Aluminium.",
          blocks: [
            { t: "p", text: "Bei der <b>Elektrolyse</b> wird eine Redoxreaktion mit elektrischer Energie erzwungen. Sie ist die Umkehrung der galvanischen Zelle: Statt Strom zu liefern, wird Strom verbraucht." },
            { t: "figure", kind: "electrolysis", caption: "Elektrolyse von Wasser: Am Minuspol entsteht Wasserstoff, am Pluspol Sauerstoff – im Volumenverhältnis 2 : 1." },
            { t: "formula", lines: ["2 H₂O → 2 H₂ + O₂"], caption: "Elektrolyse von Wasser (endotherm)" },
            { t: "p", text: "Der Minuspol (Kathode) zieht positiv geladene Ionen an – dort entsteht Wasserstoff. Am Pluspol (Anode) entsteht Sauerstoff. Weil Wasserstoff das doppelte Volumen einnimmt, sieht man das Verhältnis 2 : 1 direkt im Versuch." },
            { t: "note", label: "Merke", text: "Elektrolyse braucht <b>elektrische Energie</b> und ist endotherm. An der Kathode läuft die Reduktion, an der Anode die Oxidation – genau wie bei der galvanischen Zelle." },
            { t: "table", head: ["Anwendung", "Was passiert?"], rows: [
              ["Wasserstoffherstellung", "Wasser wird in H₂ und O₂ zerlegt"],
              ["Galvanisieren", "Metallschicht wird auf einen Gegenstand abgeschieden"],
              ["Aluminiumgewinnung", "Al₂O₃ wird mit Strom zu Aluminium reduziert"],
              ["Akku laden", "Die Entladereaktion wird umgekehrt"]
            ]},
            { t: "p", text: "Elektrolyse ist der Schlüssel zur Speicherung von Strom aus Sonne und Wind: Mit überschüssigem Strom lässt sich Wasserstoff erzeugen, der später wieder Energie liefert." }
          ],
          quiz: [
            { q: "Was ist die Elektrolyse?", options: ["Eine Reaktion, die Strom liefert", "Eine mit Strom erzwungene Redoxreaktion", "Eine Neutralisation", "Eine Destillation"], correct: 1, e: "Bei der Elektrolyse wird elektrische Energie eingesetzt, um eine Redoxreaktion ablaufen zu lassen." },
            { q: "In welchem Volumenverhältnis entstehen H₂ und O₂ bei der Wasser-Elektrolyse?", options: ["1 : 1", "2 : 1", "1 : 2", "3 : 1"], correct: 1, e: "Zwei Volumenteile Wasserstoff und ein Volumenteil Sauerstoff – passend zu 2 H₂O → 2 H₂ + O₂." },
            { q: "Wo entsteht bei der Elektrolyse von Wasser Wasserstoff?", options: ["am Minuspol (Kathode)", "am Pluspol (Anode)", "in der Mitte", "gar nicht"], correct: 0, e: "Am Minuspol werden positive Ionen angezogen; dort entsteht Wasserstoff." }
          ]
        }
      ]
    },
  ],

  elements: [
    { z: 1, sym: "H", name: "Wasserstoff", mass: 1.008, group: 1, period: 1, cat: "nichtmetall", shells: [1], info: "Häufigstes Element im Universum. Bildet mit Sauerstoff Wasser.", use: "Brennstoff, Ammoniaksynthese, Raketenantrieb" },
    { z: 2, sym: "He", name: "Helium", mass: 4.003, group: 18, period: 1, cat: "edelgas", shells: [2], info: "Zweithäufigstes Element im Universum, sehr leicht und reaktionsträge.", use: "Ballons, Kühlung, Atemgas" },
    { z: 3, sym: "Li", name: "Lithium", mass: 6.94, group: 1, period: 2, cat: "alcali", shells: [2, 1], info: "Leichtestes Metall. Reagiert heftig mit Wasser.", use: "Akkus, Legierungen, Medikamente" },
    { z: 4, sym: "Be", name: "Beryllium", mass: 9.012, group: 2, period: 2, cat: "erdalkali", shells: [2, 2], info: "Sehr leichtes, hartes Metall, aber giftig.", use: "Leichtbau, Röntgenfenster" },
    { z: 5, sym: "B", name: "Bor", mass: 10.81, group: 13, period: 2, cat: "halbmetall", shells: [2, 3], info: "Halbmetall, kommt in Borax und Borsäure vor.", use: "Glas, Keramik, Reinigungsmittel" },
    { z: 6, sym: "C", name: "Kohlenstoff", mass: 12.011, group: 14, period: 2, cat: "nichtmetall", shells: [2, 4], info: "Bildet Ketten, Ringe und Millionen Verbindungen – Grundlage des Lebens.", use: "Brennstoffe, Stahl, Kunststoffe, Diamant" },
    { z: 7, sym: "N", name: "Stickstoff", mass: 14.007, group: 15, period: 2, cat: "nichtmetall", shells: [2, 5], info: "Macht 78 % der Luft aus. Als N₂ sehr reaktionsträge.", use: "Düngemittel, Kühlung, Schutzgas" },
    { z: 8, sym: "O", name: "Sauerstoff", mass: 15.999, group: 16, period: 2, cat: "nichtmetall", shells: [2, 6], info: "Ermöglicht die Verbrennung und die Atmung der meisten Lebewesen.", use: "Atemgas, Verbrennung, Medizin" },
    { z: 9, sym: "F", name: "Fluor", mass: 18.998, group: 17, period: 2, cat: "halogen", shells: [2, 7], info: "Das reaktivste Element überhaupt.", use: "Zahnpasta, Teflon, Kältemittel" },
    { z: 10, sym: "Ne", name: "Neon", mass: 20.180, group: 18, period: 2, cat: "edelgas", shells: [2, 8], info: "Leuchtet rot-orange, wenn es Strom ausgesetzt wird.", use: "Leuchtreklame, Laser" },
    { z: 11, sym: "Na", name: "Natrium", mass: 22.990, group: 1, period: 3, cat: "alcali", shells: [2, 8, 1], info: "Weiches Alkalimetall, reagiert heftig mit Wasser zu Natronlauge und Wasserstoff.", use: "Kochsalz, Seifen, Straßenlampen" },
    { z: 12, sym: "Mg", name: "Magnesium", mass: 24.305, group: 2, period: 3, cat: "erdalkali", shells: [2, 8, 2], info: "Brennt mit grellweißem Licht zu Magnesiumoxid.", use: "Leichtbau, Feuerwerk, Medizin" },
    { z: 13, sym: "Al", name: "Aluminium", mass: 26.982, group: 13, period: 3, cat: "metall", shells: [2, 8, 3], info: "Leichtes, korrosionsbeständiges Metall mit Schutzoxidschicht.", use: "Folien, Flugzeuge, Getränkedosen" },
    { z: 14, sym: "Si", name: "Silicium", mass: 28.085, group: 14, period: 3, cat: "halbmetall", shells: [2, 8, 4], info: "Zweithäufigstes Element der Erdkruste, Grundstoff der Chips.", use: "Halbleiter, Glas, Beton" },
    { z: 15, sym: "P", name: "Phosphor", mass: 30.974, group: 15, period: 3, cat: "nichtmetall", shells: [2, 8, 5], info: "Weißer Phosphor leuchtet im Dunkeln und ist leicht entzündlich.", use: "Düngemittel, Zündhölzer, DNA" },
    { z: 16, sym: "S", name: "Schwefel", mass: 32.06, group: 16, period: 3, cat: "nichtmetall", shells: [2, 8, 6], info: "Gelber Feststoff, Bestandteil von Schwefelsäure und Proteinen.", use: "Schwefelsäure, Vulkanisation, Medizin" },
    { z: 17, sym: "Cl", name: "Chlor", mass: 35.45, group: 17, period: 3, cat: "halogen", shells: [2, 8, 7], info: "Gelbgrünes, giftiges Gas. Bildet mit Natrium Kochsalz.", use: "Desinfektion, PVC, Kochsalz" },
    { z: 18, sym: "Ar", name: "Argon", mass: 39.948, group: 18, period: 3, cat: "edelgas", shells: [2, 8, 8], info: "Häufigstes Edelgas der Luft, sehr reaktionsträge.", use: "Schutzgas beim Schweißen, Glühlampen" },
    { z: 19, sym: "K", name: "Kalium", mass: 39.098, group: 1, period: 4, cat: "alcali", shells: [2, 8, 8, 1], info: "Sehr reaktionsfreudiges Alkalimetall, brennt violett.", use: "Düngemittel, Seifen, Lebensmittel" },
    { z: 20, sym: "Ca", name: "Calcium", mass: 40.078, group: 2, period: 4, cat: "erdalkali", shells: [2, 8, 8, 2], info: "Wichtig für Knochen und Zähne, Bestandteil von Kalk.", use: "Baustoffe, Knochen, Düngemittel" },
    { z: 26, sym: "Fe", name: "Eisen", mass: 55.845, group: 8, period: 4, cat: "uebergang", shells: [2, 8, 14, 2], info: "Das wichtigste Gebrauchsmetall. Rostet an feuchter Luft.", use: "Stahl, Bau, Werkzeuge, Blut" },
    { z: 29, sym: "Cu", name: "Kupfer", mass: 63.546, group: 11, period: 4, cat: "uebergang", shells: [2, 8, 18, 1], info: "Rötliches Metall, sehr guter Strom- und Wärmeleiter.", use: "Kabel, Rohre, Münzen, Legierungen" },
    { z: 30, sym: "Zn", name: "Zink", mass: 65.38, group: 12, period: 4, cat: "uebergang", shells: [2, 8, 18, 2], info: "Unedles Metall, schützt Eisen als Zinküberzug vor Rost.", use: "Verzinkung, Messing, Batterien" },
    { z: 35, sym: "Br", name: "Brom", mass: 79.904, group: 17, period: 4, cat: "halogen", shells: [2, 8, 18, 7], info: "Rotbraune, stechend riechende Flüssigkeit. Entfärbt sich bei Alkenen.", use: "Fotografie, Flammschutz, Medizin" },
    { z: 47, sym: "Ag", name: "Silber", mass: 107.868, group: 11, period: 5, cat: "uebergang", shells: [2, 8, 18, 18, 1], info: "Edelmetall mit der besten elektrischen Leitfähigkeit.", use: "Schmuck, Elektronik, Spiegel" },
    { z: 53, sym: "I", name: "Iod", mass: 126.904, group: 17, period: 5, cat: "halogen", shells: [2, 8, 18, 18, 7], info: "Violett schimmernder Feststoff, wichtig für die Schilddrüse.", use: "Desinfektion, Salzjodierung, Fotografie" },
    { z: 79, sym: "Au", name: "Gold", mass: 196.967, group: 11, period: 6, cat: "uebergang", shells: [2, 8, 18, 32, 18, 1], info: "Sehr edles, korrosionsbeständiges Metall.", use: "Schmuck, Elektronik, Währungsreserve" },
    { z: 80, sym: "Hg", name: "Quecksilber", mass: 200.592, group: 12, period: 6, cat: "uebergang", shells: [2, 8, 18, 32, 18, 2], info: "Einziges bei Raumtemperatur flüssiges Metall. Sehr giftig.", use: "Thermometer (früher), Leuchtstofflampen" },
    { z: 82, sym: "Pb", name: "Blei", mass: 207.2, group: 14, period: 6, cat: "metall", shells: [2, 8, 18, 32, 18, 4], info: "Schweres, weiches Metall, giftig.", use: "Akkus, Strahlenschutz, Legierungen" }
  ],

  videos: [
    {
      id: "atom",
      topic: "atombau",
      title: "Das Atom in 60 Sekunden",
      subtitle: "Kern, Hülle, Protonen, Neutronen – der komplette Überblick.",
      accent: "#0e9f6e",
      description: "Der perfekte Einstieg: Du lernst die drei Elementarteilchen kennen und siehst, wie ein Natriumatom aufgebaut ist.",
      scenes: [
        { label: "01 · Einleitung", title: "Alles besteht aus Atomen", duration: 9, narration: "Alles, was du anfassen kannst, besteht aus Atomen. Sie sind so klein, dass eine Million von ihnen nebeneinander nur etwa null Komma eins Millimeter lang wären.", visual: { type: "number", value: "0,1 mm", unit: "so lang wären eine Million Atome" } },
        { label: "02 · Aufbau", title: "Kern und Hülle", duration: 11, narration: "Ein Atom besteht aus einem winzigen Kern und einer großen Hülle. Im Kern sitzen Protonen und Neutronen. In der Hülle bewegen sich die Elektronen.", visual: { type: "atom", el: "Na", shells: [2, 8, 1], note: "Natrium: 11 Protonen, 11 Elektronen" } },
        { label: "03 · Ladungen", title: "Positiv, neutral, negativ", duration: 10, narration: "Protonen sind positiv geladen, Elektronen negativ, Neutronen neutral. Weil sich die Ladungen aufheben, ist das ganze Atom nach außen neutral.", visual: { type: "cards", items: [ { title: "Proton p⁺", text: "positiv, im Kern", color: "#e0562f" }, { title: "Neutron n", text: "neutral, im Kern", color: "#8a948c" }, { title: "Elektron e⁻", text: "negativ, in der Hülle", color: "#2b46f5" } ] } },
        { label: "04 · Zahlen", title: "Ordnungszahl & Massenzahl", duration: 11, narration: "Die Ordnungszahl zählt die Protonen. Sie bestimmt, um welches Element es sich handelt. Die Massenzahl ist die Summe aus Protonen und Neutronen.", visual: { type: "formula", lines: ["Z = Protonen = Elektronen", "A = Protonen + Neutronen"], note: "Kohlenstoff: Z = 6, A = 12" } },
        { label: "05 · Merken", title: "Drei Dinge zum Mitnehmen", duration: 9, narration: "Merke dir: Die Masse steckt im Kern, das Volumen in der Hülle. Die Protonenzahl bestimmt das Element. Und die äußerste Schale entscheidet über das chemische Verhalten.", visual: { type: "cards", items: [ { title: "Masse", text: "steckt im Kern", color: "#0e9f6e" }, { title: "Element", text: "bestimmt durch Protonen", color: "#6d4df6" }, { title: "Reaktivität", text: "bestimmt durch Valenzelektronen", color: "#e89a0c" } ] } }
      ]
    },
    {
      id: "ionen",
      topic: "bindung",
      title: "Wie ein Ion entsteht",
      subtitle: "Der Elektronenübergang von Natrium zu Chlor.",
      accent: "#0d7d8c",
      description: "Warum gibt Natrium ein Elektron ab und Chlor nimmt eines auf? Und warum hält das entstehende Salz so fest zusammen?",
      scenes: [
        { label: "01 · Ausgangslage", title: "Zwei Atome, ein Ziel", duration: 10, narration: "Natrium hat ein Valenzelektron, Chlor hat sieben. Beide wollen eine volle Außenschale. Der einfachste Weg: Natrium gibt sein Elektron an Chlor ab.", visual: { type: "compare", left: { title: "Na", text: "2 / 8 / 1 – ein Elektron zu viel", color: "#e0562f" }, right: { title: "Cl", text: "2 / 8 / 7 – ein Elektron fehlt", color: "#2b46f5" } } },
        { label: "02 · Elektronenübergang", title: "Aus Na wird Na⁺", duration: 10, narration: "Natrium gibt sein äußerstes Elektron ab. Zurück bleibt ein positiv geladenes Natrium-Ion. Es hat jetzt die volle L-Schale.", visual: { type: "atom", el: "Na⁺", shells: [2, 8], note: "Ein Elektron abgegeben → positive Ladung" } },
        { label: "03 · Aufnahme", title: "Aus Cl wird Cl⁻", duration: 10, narration: "Chlor nimmt das Elektron auf und wird zum negativ geladenen Chlorid-Ion. Jetzt ist auch seine Außenschale voll.", visual: { type: "atom", el: "Cl⁻", shells: [2, 8, 8], note: "Ein Elektron aufgenommen → negative Ladung" } },
        { label: "04 · Anziehung", title: "Ionen ziehen sich an", duration: 10, narration: "Die entgegengesetzten Ladungen ziehen sich an. Es entsteht ein Ionengitter, in dem jedes Natrium-Ion von sechs Chlorid-Ionen umgeben ist.", visual: { type: "lattice" } },
        { label: "05 · Merken", title: "Salze sind Ionengitter", duration: 9, narration: "Deshalb schmelzen Salze erst bei hohen Temperaturen, sind spröde und leiten Strom nur gelöst oder geschmolzen. Im festen Gitter sitzen die Ionen fest.", visual: { type: "cards", items: [ { title: "hart", text: "hohe Schmelzpunkte", color: "#0e9f6e" }, { title: "spröde", text: "Gitter bricht bei Druck", color: "#e0562f" }, { title: "leitfähig", text: "nur gelöst / geschmolzen", color: "#2b46f5" } ] } }
      ]
    },
    {
      id: "redox",
      topic: "redox",
      title: "Redox in 60 Sekunden",
      subtitle: "Elektronen wandern – das ist alles.",
      accent: "#e0562f",
      description: "Oxidation, Reduktion und der berühmte Elektronenübergang – anschaulich am Beispiel Magnesium.",
      scenes: [
        { label: "01 · Kernidee", title: "Elektronen wandern", duration: 8, narration: "Redoxreaktionen erkennst du an einem einzigen Merkmal: Elektronen wechseln von einem Atom zum anderen.", visual: { type: "number", value: "e⁻", unit: "das entscheidende Teilchen" } },
        { label: "02 · Oxidation", title: "Abgabe = Oxidation", duration: 10, narration: "Gibt ein Atom Elektronen ab, heißt das Oxidation. Magnesium gibt zwei Elektronen ab und wird zum Magnesium-Ion.", visual: { type: "formula", lines: ["Mg → Mg²⁺ + 2 e⁻"], note: "Oxidation: Elektronenabgabe" } },
        { label: "03 · Reduktion", title: "Aufnahme = Reduktion", duration: 9, narration: "Nimmt ein Atom Elektronen auf, heißt das Reduktion. Sauerstoff nimmt die beiden Elektronen auf und wird zum Oxid-Ion.", visual: { type: "formula", lines: ["O + 2 e⁻ → O²⁻"], note: "Reduktion: Elektronenaufnahme" } },
        { label: "04 · Gleichzeitig", title: "Beides passiert zusammen", duration: 10, narration: "Die abgegebenen Elektronen müssen irgendwohin. Deshalb laufen Oxidation und Reduktion immer gleichzeitig ab. Zusammen heißen sie Redoxreaktion.", visual: { type: "flow", steps: [ { t: "Reduktionsmittel", d: "gibt e⁻ ab, wird oxidiert" }, { t: "Elektronen", d: "wandern" }, { t: "Oxidationsmittel", d: "nimmt e⁻ auf, wird reduziert" } ] } },
        { label: "05 · Alltag", title: "Überall Redox", duration: 9, narration: "Verbrennung, Rost, Fotosynthese und jede Batterie sind Redoxreaktionen. Sauerstoff muss übrigens nicht immer beteiligt sein – entscheidend sind die Elektronen.", visual: { type: "cards", items: [ { title: "Feuer", text: "schnelle Oxidation", color: "#e0562f" }, { title: "Rost", text: "langsame Oxidation", color: "#c2410c" }, { title: "Akku", text: "kontrollierte Redox", color: "#2b46f5" } ] } }
      ]
    },
    {
      id: "ph",
      topic: "saeuren-basen",
      title: "Der pH-Wert einfach erklärt",
      subtitle: "Von Zitrone bis Natronlauge – die Skala von 0 bis 14.",
      accent: "#6d4df6",
      description: "Was bedeutet pH 3? Warum ist pH 7 neutral? Und warum ist die Skala logarithmisch? In 55 Sekunden verstanden.",
      scenes: [
        { label: "01 · Was ist pH?", title: "Eine Zahl für Säure", duration: 9, narration: "Der pH-Wert sagt dir, wie sauer oder basisch eine Lösung ist. Er hängt davon ab, wie viele Oxonium-Ionen enthalten sind.", visual: { type: "ph", value: 7, label: "neutral" } },
        { label: "02 · Sauer", title: "Kleine Zahl, viel Säure", duration: 9, narration: "Je kleiner der pH-Wert, desto saurer. Zitronensaft liegt bei etwa zwei Komma vier, Essig bei drei, Wasser bei sieben.", visual: { type: "ph", value: 2.4, label: "Zitronensaft" } },
        { label: "03 · Basisch", title: "Große Zahl, basisch", duration: 9, narration: "Über sieben wird es basisch. Seife liegt bei neun, Natronlauge bei dreizehn bis vierzehn. Solche Lösungen sind ätzend.", visual: { type: "ph", value: 13, label: "Natronlauge" } },
        { label: "04 · Logarithmus", title: "Jede Stufe ist Faktor 10", duration: 11, narration: "Die Skala ist logarithmisch. Zwischen pH drei und pH vier liegt der Faktor zehn. Eine Lösung mit pH drei hat also zehnmal so viele Oxonium-Ionen wie eine mit pH vier.", visual: { type: "formula", lines: ["pH = −log c(H₃O⁺)", "pH 3 → 10× mehr als pH 4", "pH 3 → 100× mehr als pH 5"], note: "c in mol/L" } },
        { label: "05 · Merken", title: "Sicher messen", duration: 9, narration: "Messen kannst du den pH-Wert mit Indikatorpapier oder einem pH-Meter. Und denk dran: Säuren und Basen nie probieren – Schutzbrille auf.", visual: { type: "cards", items: [ { title: "0 – 6", text: "sauer", color: "#e0562f" }, { title: "7", text: "neutral", color: "#0e9f6e" }, { title: "8 – 14", text: "basisch", color: "#6d4df6" } ] } }
      ]
    },
    {
      id: "energie",
      topic: "energie",
      title: "Exotherm oder endotherm?",
      subtitle: "Energieprofile und Katalyse in einer Minute.",
      accent: "#e89a0c",
      description: "Warum wird eine Reaktion warm, eine andere kalt – und was macht eigentlich ein Katalysator?",
      scenes: [
        { label: "01 · Energie", title: "Keine Reaktion ohne Energie", duration: 9, narration: "Bei jeder chemischen Reaktion ändert sich die Energie. Entweder wird Energie frei oder es muss Energie zugeführt werden.", visual: { type: "energy", mode: "exo" } },
        { label: "02 · Exotherm", title: "Energie wird frei", duration: 10, narration: "Gibt eine Reaktion Energie ab, ist sie exotherm. Die Produkte liegen energetisch tiefer als die Edukte. Du merkst das an der Wärme.", visual: { type: "compare", left: { title: "exotherm", text: "Energie wird frei, Umgebung erwärmt sich", color: "#e0562f" }, right: { title: "endotherm", text: "Energie wird aufgenommen, Umgebung kühlt", color: "#2b46f5" } } },
        { label: "03 · Endotherm", title: "Energie wird gebraucht", duration: 9, narration: "Endotherme Reaktionen brauchen Energie von außen – zum Beispiel die Fotosynthese oder die Elektrolyse von Wasser.", visual: { type: "energy", mode: "endo" } },
        { label: "04 · Hürde", title: "Aktivierungsenergie", duration: 9, narration: "Fast jede Reaktion muss erst eine Energiehürde überwinden. Diese Hürde heißt Aktivierungsenergie. Ein Streichholz musst du schließlich auch erst anzünden.", visual: { type: "energy", mode: "catalyst" } },
        { label: "05 · Katalysator", title: "Die Abkürzung", duration: 10, narration: "Ein Katalysator senkt die Aktivierungsenergie und macht die Reaktion schneller. Er wird dabei nicht verbraucht und ändert nichts an der Energiebilanz.", visual: { type: "cards", items: [ { title: "schneller", text: "senkt die Hürde", color: "#e89a0c" }, { title: "unverbraucht", text: "bleibt erhalten", color: "#0e9f6e" }, { title: "gleich", text: "Energiebilanz bleibt", color: "#6d4df6" } ] } }
      ]
    },
    {
      id: "alkane",
      topic: "organik",
      title: "Alkane – die Reihe",
      subtitle: "Methan, Ethan, Propan: Kohlenstoffketten verstehen.",
      accent: "#c2410c",
      description: "Die homologe Reihe der Alkane, ihre Formel und typische Vertreter – mit Strukturformeln zum Mitdenken.",
      scenes: [
        { label: "01 · Grundlage", title: "Kohlenstoff kann ketten", duration: 9, narration: "Kohlenstoff bildet bis zu vier Bindungen. Deshalb kann er lange Ketten und Ringe aufbauen – die Grundlage der organischen Chemie.", visual: { type: "molecule", atoms: [ { el: "C", x: 50, y: 52, r: 15 }, { el: "H", x: 27, y: 30, r: 9 }, { el: "H", x: 73, y: 30, r: 9 }, { el: "H", x: 27, y: 74, r: 9 }, { el: "H", x: 73, y: 74, r: 9 } ], bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1]], note: "Methan CH₄" } },
        { label: "02 · Alkane", title: "Nur Einfachbindungen", duration: 10, narration: "Enthalten Kohlenwasserstoffe nur Einfachbindungen, heißen sie Alkane. Sie sind gesättigt – jedes Kohlenstoffatom hat bereits vier Bindungen.", visual: { type: "molecule", atoms: [ { el: "C", x: 36, y: 52, r: 13 }, { el: "C", x: 64, y: 52, r: 13 }, { el: "H", x: 18, y: 34, r: 8 }, { el: "H", x: 18, y: 70, r: 8 }, { el: "H", x: 36, y: 26, r: 8 }, { el: "H", x: 64, y: 78, r: 8 }, { el: "H", x: 82, y: 34, r: 8 }, { el: "H", x: 82, y: 70, r: 8 } ], bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1],[1,6,1],[1,7,1]], note: "Ethan C₂H₆" } },
        { label: "03 · Formel", title: "CnH2n+2", duration: 10, narration: "Alle Alkane folgen derselben Formel: C n H zwei n plus zwei. Jedes Glied hat ein Kohlenstoffatom und zwei Wasserstoffatome mehr als das vorherige.", visual: { type: "formula", lines: ["CₙH₂ₙ₊₂"], note: "n = Anzahl der Kohlenstoffatome" } },
        { label: "04 · Reihe", title: "Methan bis Butan", duration: 10, narration: "Methan hat ein Kohlenstoffatom, Ethan zwei, Propan drei, Butan vier. Diese systematische Abfolge heißt homologe Reihe.", visual: { type: "table", head: ["Name", "Formel", "Verwendung"], rows: [["Methan", "CH₄", "Erdgas"], ["Ethan", "C₂H₆", "Brenngas"], ["Propan", "C₃H₈", "Gasgrill"], ["Butan", "C₄H₁₀", "Feuerzeug"]] } },
        { label: "05 · Merken", title: "Eigenschaften", duration: 9, narration: "Alkane sind unpolar, lösen sich kaum in Wasser und brennen zu Kohlendioxid und Wasser. Mit längerer Kette steigen Siedepunkt und Zähflüssigkeit.", visual: { type: "cards", items: [ { title: "unpolar", text: "kaum wasserlöslich", color: "#c2410c" }, { title: "brennbar", text: "CO₂ + H₂O", color: "#e0562f" }, { title: "gesättigt", text: "nur Einfachbindungen", color: "#0e9f6e" } ] } }
      ]
    },
    {
      id: "mol",
      topic: "rechnen",
      title: "Was ist ein Mol?",
      subtitle: "Die Stoffmenge in 55 Sekunden.",
      accent: "#2b46f5",
      description: "6,022 × 10²³ Teilchen – warum diese riesige Zahl die Chemie berechenbar macht.",
      scenes: [
        { label: "01 · Problem", title: "Atome kann man nicht zählen", duration: 9, narration: "Ein einzelnes Atom wiegt fast nichts. Im Labor kannst du nur wiegen. Deshalb braucht die Chemie eine Portionseinheit für Teilchen: das Mol.", visual: { type: "number", value: "1 mol", unit: "eine Portion Teilchen" } },
        { label: "02 · Avogadro", title: "6,022 · 10²³", duration: 11, narration: "Ein Mol enthält immer sechs Komma null zwei zwei mal zehn hoch dreiundzwanzig Teilchen. Diese Zahl heißt Avogadro-Konstante.", visual: { type: "number", value: "6,022 · 10²³", unit: "Teilchen pro Mol" } },
        { label: "03 · Masse", title: "Ein Mol wiegt etwas", duration: 10, narration: "Ein Mol Wasser wiegt achtzehn Gramm. Ein Mol Kochsalz achtundfünfzig Komma fünf Gramm. Die molare Masse steht im Periodensystem.", visual: { type: "table", head: ["Stoff", "M", "1 mol"], rows: [["H₂O", "18 g/mol", "18 g"], ["NaCl", "58,5 g/mol", "58,5 g"], ["CO₂", "44 g/mol", "44 g"]] } },
        { label: "04 · Rechnen", title: "n = m / M", duration: 10, narration: "Die Stoffmenge berechnest du, indem du die Masse durch die molare Masse teilst. Aus sechsunddreißig Gramm Wasser werden so zwei Mol.", visual: { type: "formula", lines: ["n = m / M", "c = n / V"], note: "n in mol, m in g, M in g/mol" } },
        { label: "05 · Merken", title: "Die Brücke", duration: 10, narration: "Das Mol verbindet die unsichtbare Teilchenebene mit der Waage im Labor. Damit kannst du Reaktionen genau planen – und vorhersagen, wie viel Produkt entsteht.", visual: { type: "flow", steps: [ { t: "Masse", d: "im Labor wiegen" }, { t: "Stoffmenge", d: "n = m / M" }, { t: "Teilchen", d: "N = n · N_A" } ] } }
      ]
    },
    {
      id: "elektrolyse",
      topic: "elektrochemie",
      title: "Elektrolyse einfach erklärt",
      subtitle: "Mit Strom Wasser zerlegen.",
      accent: "#0f766e",
      description: "Wie aus Wasser Wasserstoff und Sauerstoff werden – und warum das für die Energiewende wichtig ist.",
      scenes: [
        { label: "01 · Idee", title: "Strom erzwingt Chemie", duration: 9, narration: "Bei der Elektrolyse nutzt du elektrische Energie, um eine Reaktion ablaufen zu lassen, die von allein nicht ablaufen würde.", visual: { type: "number", value: "⚡", unit: "elektrische Energie treibt die Reaktion" } },
        { label: "02 · Wasser", title: "Zwei Gase aus einer Flüssigkeit", duration: 10, narration: "Legst du Spannung an Wasser an, entstehen an den Elektroden zwei Gase: Wasserstoff und Sauerstoff.", visual: { type: "flow", steps: [ { t: "Minuspol", d: "Wasserstoff H₂" }, { t: "Wasser", d: "H₂O" }, { t: "Pluspol", d: "Sauerstoff O₂" } ] } },
        { label: "03 · Verhältnis", title: "2 zu 1", duration: 10, narration: "Das Volumenverhältnis ist zwei zu eins. Für zwei Teile Wasserstoff entsteht ein Teil Sauerstoff – genau wie in der Gleichung.", visual: { type: "formula", lines: ["2 H₂O → 2 H₂ + O₂"], note: "Volumenverhältnis H₂ : O₂ = 2 : 1" } },
        { label: "04 · Pole", title: "Kathode und Anode", duration: 10, narration: "Am Minuspol, der Kathode, entsteht Wasserstoff. Am Pluspol, der Anode, Sauerstoff. An der Kathode läuft die Reduktion, an der Anode die Oxidation.", visual: { type: "compare", left: { title: "Kathode (−)", text: "Reduktion: 2 H₂O + 2 e⁻ → H₂ + 2 OH⁻", color: "#2b46f5" }, right: { title: "Anode (+)", text: "Oxidation: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻", color: "#e0562f" } } },
        { label: "05 · Nutzen", title: "Energie speichern", duration: 9, narration: "Mit überschüssigem Wind- und Sonnenstrom lässt sich Wasserstoff erzeugen. Er kann später Energie liefern – oder in Brennstoffzellen Strom machen.", visual: { type: "cards", items: [ { title: "Wasserstoff", text: "sauberer Energieträger", color: "#0e9f6e" }, { title: "Galvanisieren", text: "Metallschichten", color: "#6d4df6" }, { title: "Aluminium", text: "Strom für die Gewinnung", color: "#e89a0c" } ] } }
      ]
    }
  ],

  experiments: [
    {
      id: "natrium-wasser",
      title: "Natrium trifft Wasser",
      subtitle: "Ein Alkalimetall zeigt, was es kann.",
      educts: "Natrium + Wasser",
      equation: "2 Na + 2 H₂O → 2 NaOH + H₂",
      observation: "Das Natrium schmilzt zu einer Kugel, zischt über die Oberfläche, es entsteht Wasserstoff und die Flamme brennt orange.",
      explanation: "Natrium gibt sein Valenzelektron sehr leicht ab. Wasser wird dabei zu Natronlauge und Wasserstoff reduziert. Die Reaktion ist stark exotherm.",
      energy: "stark exotherm",
      safety: "Nur in kleinen Mengen unter Aufsicht. Natrium wird unter Paraffinöl gelagert und nie mit bloßen Händen angefasst.",
      type: "sodium",
      color: "#e0562f"
    },
    {
      id: "magnesium-sauerstoff",
      title: "Magnesium verbrennt",
      subtitle: "Grelles Licht und weißes Pulver.",
      educts: "Magnesium + Sauerstoff",
      equation: "2 Mg + O₂ → 2 MgO",
      observation: "Das Magnesiumband brennt mit blendend weißem Licht. Zurück bleibt ein weißes Pulver: Magnesiumoxid.",
      explanation: "Magnesium gibt zwei Elektronen an Sauerstoff ab – eine schnelle Redoxreaktion. Die freiwerdende Energie erzeugt das helle Licht.",
      energy: "exotherm",
      safety: "Blick nicht direkt in die Flamme – das Licht kann die Augen schädigen. Schutzbrille tragen.",
      type: "magnesium",
      color: "#e89a0c"
    },
    {
      id: "zink-saeure",
      title: "Zink in Salzsäure",
      subtitle: "Wasserstoff sprudelt aus dem Metall.",
      educts: "Zink + Salzsäure",
      equation: "Zn + 2 HCl → ZnCl₂ + H₂",
      observation: "Am Zinkstück bilden sich Bläschen, es entsteht ein brennbares Gas. Das Metall löst sich langsam auf.",
      explanation: "Zink ist unedler als Wasserstoff und gibt Elektronen ab. Die Säure liefert H⁺-Ionen, die zu Wasserstoff reduziert werden.",
      energy: "exotherm",
      safety: "Wasserstoff ist explosiv – offene Flammen fernhalten. Salzsäure ist ätzend, Schutzbrille tragen.",
      type: "bubbles",
      color: "#0e9f6e"
    },
    {
      id: "essig-natron",
      title: "Essig und Natron",
      subtitle: "Die klassische Küchenreaktion.",
      educts: "Essigsäure + Natriumhydrogencarbonat",
      equation: "CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂",
      observation: "Es schäumt heftig auf, Gas entweicht. Der Schaum ist Kohlendioxid, das aus der Lösung entweicht.",
      explanation: "Die Säure reagiert mit dem Hydrogencarbonat. Es entsteht Kohlendioxid, das die Bläschen bildet. Eine Neutralisation mit Gasbildung.",
      energy: "leicht exotherm",
      safety: "Ungefährlich im Haushaltsmaßstab. Nicht in geschlossene Gefäße geben – Druckaufbau durch CO₂.",
      type: "foam",
      color: "#6d4df6"
    },
    {
      id: "kupfer-sauerstoff",
      title: "Kupfer läuft an",
      subtitle: "Warum Kupfer mit der Zeit dunkel wird.",
      educts: "Kupfer + Sauerstoff",
      equation: "2 Cu + O₂ → 2 CuO",
      observation: "Glühendes Kupfer überzieht sich mit einer schwarzen Schicht. Es entsteht Kupfer(II)-oxid.",
      explanation: "Kupfer ist edler als Zink, reagiert aber beim Erhitzen mit Sauerstoff. Die schwarze Schicht ist Kupferoxid, kein Ruß.",
      energy: "exotherm",
      safety: "Erhitztes Metall nicht anfassen. Verbrennungsgase nicht einatmen.",
      type: "copper",
      color: "#c2410c"
    },
    {
      id: "eisenwolle",
      title: "Eisenwolle glüht",
      subtitle: "Rost einmal anders.",
      educts: "Eisen + Sauerstoff",
      equation: "4 Fe + 3 O₂ → 2 Fe₂O₃",
      observation: "Die Eisenwolle glüht auf und verbrennt zu einem braunroten Pulver. Sie ist danach schwerer als vorher.",
      explanation: "Eisen nimmt Sauerstoff auf. Die Masse nimmt zu, weil der Sauerstoff aus der Luft eingebaut wird – ein Beweis für die Reaktion.",
      energy: "exotherm",
      safety: "Sehr heiß – auf feuerfeste Unterlage legen. Nur mit Schutzbrille.",
      type: "spark",
      color: "#e0562f"
    },
    {
      id: "wasser-elektrolyse",
      title: "Wasser unter Strom",
      subtitle: "Zwei Gase aus einer Flüssigkeit.",
      educts: "Wasser + elektrische Energie",
      equation: "2 H₂O → 2 H₂ + O₂",
      observation: "An beiden Elektroden steigen Gasblasen auf. Am Minuspol entsteht doppelt so viel Gas wie am Pluspol.",
      explanation: "Die Elektrolyse erzwingt die Zerlegung von Wasser. Am Minuspol entsteht Wasserstoff, am Pluspol Sauerstoff – im Verhältnis 2 : 1.",
      energy: "endotherm (braucht Strom)",
      safety: "Wasserstoff-Sauerstoff-Gemische sind explosiv. Zündquellen fernhalten.",
      type: "electrolysis",
      color: "#2b46f5"
    },
    {
      id: "silberchlorid",
      title: "Weißer Niederschlag",
      subtitle: "Ein Nachweis für Chlorid-Ionen.",
      educts: "Silbernitrat + Natriumchlorid",
      equation: "AgNO₃ + NaCl → AgCl↓ + NaNO₃",
      observation: "Sofort bildet sich ein weißer, käsiger Niederschlag, der sich am Boden absetzt.",
      explanation: "Silber-Ionen und Chlorid-Ionen bilden schwer lösliches Silberchlorid. Es fällt aus der Lösung aus – ein klassischer Chlorid-Nachweis.",
      energy: "kaum merkbar",
      safety: "Silbernitrat verfärbt Haut und Kleidung. Handschuhe und Schutzbrille tragen.",
      type: "precipitate",
      color: "#8a948c"
    }
  ],

  glossary: [
    { t: "Atom", d: "Kleinstes Teilchen eines Elements, das noch dessen chemische Eigenschaften besitzt. Besteht aus Kern und Elektronenhülle.", topic: "atombau" },
    { t: "Element", d: "Reinstoff, der nur aus Atomen mit gleicher Protonenzahl besteht.", topic: "atombau" },
    { t: "Verbindung", d: "Stoff aus mindestens zwei verschiedenen Elementen, die chemisch miteinander verbunden sind.", topic: "atombau" },
    { t: "Ordnungszahl", d: "Anzahl der Protonen im Kern. Sie legt das Element eindeutig fest.", topic: "atombau" },
    { t: "Massenzahl", d: "Summe aus Protonen und Neutronen eines Atoms.", topic: "atombau" },
    { t: "Isotop", d: "Atom desselben Elements mit gleicher Protonen-, aber unterschiedlicher Neutronenzahl.", topic: "atombau" },
    { t: "Valenzelektronen", d: "Elektronen auf der äußersten Schale. Sie bestimmen das chemische Verhalten.", topic: "atombau" },
    { t: "Schalenmodell", d: "Modell, in dem Elektronen in Schalen um den Kern angeordnet werden (2 – 8 – 8 …).", topic: "atombau" },
    { t: "Ion", d: "Elektrisch geladenes Teilchen, das durch Elektronenabgabe oder -aufnahme entsteht.", topic: "bindung" },
    { t: "Kation", d: "Positiv geladenes Ion, meist ein Metall-Ion wie Na⁺ oder Mg²⁺.", topic: "bindung" },
    { t: "Anion", d: "Negativ geladenes Ion, meist ein Nichtmetall-Ion wie Cl⁻ oder O²⁻.", topic: "bindung" },
    { t: "Ionengitter", d: "Regelmäßige Anordnung positiver und negativer Ionen in einem Salzkristall.", topic: "bindung" },
    { t: "Elektronenpaarbindung", d: "Bindung, bei der sich zwei Atome ein oder mehrere Elektronenpaare teilen.", topic: "bindung" },
    { t: "Strukturformel", d: "Darstellung eines Moleküls, bei der bindende Elektronenpaare als Striche gezeichnet werden.", topic: "bindung" },
    { t: "Metallbindung", d: "Anziehung zwischen positiven Atomrümpfen und frei beweglichen Elektronen im Metallgitter.", topic: "bindung" },
    { t: "Legierung", d: "Mischung aus mindestens zwei Metallen, z. B. Messing (Kupfer + Zink).", topic: "bindung" },
    { t: "Oxidation", d: "Abgabe von Elektronen. Die Oxidationszahl wird größer.", topic: "redox" },
    { t: "Reduktion", d: "Aufnahme von Elektronen. Die Oxidationszahl wird kleiner.", topic: "redox" },
    { t: "Redoxreaktion", d: "Reaktion, bei der Elektronen übertragen werden – Oxidation und Reduktion laufen gleichzeitig ab.", topic: "redox" },
    { t: "Oxidationszahl", d: "Gedachte Ladung eines Atoms, wenn alle Bindungen ionisch wären. Hilft beim Aufstellen von Redoxgleichungen.", topic: "redox" },
    { t: "Reduktionsmittel", d: "Stoff, der Elektronen abgibt und dabei selbst oxidiert wird.", topic: "redox" },
    { t: "Oxidationsmittel", d: "Stoff, der Elektronen aufnimmt und dabei selbst reduziert wird.", topic: "redox" },
    { t: "Säure", d: "Protonendonator: gibt H⁺-Ionen ab. In Wasser entstehen Oxonium-Ionen.", topic: "saeuren-basen" },
    { t: "Base", d: "Protonenakzeptor: nimmt H⁺-Ionen auf. In Wasser entstehen Hydroxid-Ionen.", topic: "saeuren-basen" },
    { t: "Indikator", d: "Farbstoff, der seine Farbe je nach pH-Wert ändert, z. B. Lackmus oder Phenolphthalein.", topic: "saeuren-basen" },
    { t: "pH-Wert", d: "Maß für die Konzentration der Oxonium-Ionen. Skala von 0 (sauer) bis 14 (basisch), 7 ist neutral.", topic: "saeuren-basen" },
    { t: "Neutralisation", d: "Reaktion von Säure und Base zu Salz und Wasser.", topic: "saeuren-basen" },
    { t: "Katalysator", d: "Stoff, der die Aktivierungsenergie senkt und die Reaktion beschleunigt, ohne verbraucht zu werden.", topic: "energie" },
    { t: "Aktivierungsenergie", d: "Mindestenergie, die nötig ist, damit eine Reaktion startet.", topic: "energie" },
    { t: "exotherm", d: "Energie wird bei der Reaktion frei; die Umgebung erwärmt sich.", topic: "energie" },
    { t: "endotherm", d: "Energie wird bei der Reaktion aufgenommen; die Umgebung kühlt ab.", topic: "energie" },
    { t: "Stoffmenge", d: "Anzahl der Teilchen in einer Portion, angegeben in mol. 1 mol = 6,022 · 10²³ Teilchen.", topic: "rechnen" },
    { t: "molare Masse", d: "Masse eines Mols eines Stoffes in g/mol. Man addiert die Atommassen aus dem PSE.", topic: "rechnen" },
    { t: "Konzentration", d: "Stoffmenge pro Volumen, angegeben in mol/L.", topic: "rechnen" },
    { t: "Homologe Reihe", d: "Systematische Abfolge von Verbindungen, die sich jeweils um eine CH₂-Gruppe unterscheiden.", topic: "organik" },
    { t: "Alkane", d: "Gesättigte Kohlenwasserstoffe mit nur Einfachbindungen, Summenformel CₙH₂ₙ₊₂.", topic: "organik" },
    { t: "Alkene", d: "Ungesättigte Kohlenwasserstoffe mit mindestens einer C=C-Doppelbindung, Summenformel CₙH₂ₙ.", topic: "organik" },
    { t: "Alkohole", d: "Verbindungen mit einer oder mehreren Hydroxylgruppen (–OH), z. B. Ethanol.", topic: "organik" },
    { t: "Funktionelle Gruppe", d: "Atomgruppe, die die typischen Eigenschaften einer Verbindung bestimmt, z. B. –OH oder C=C.", topic: "organik" },
    { t: "Isomere", d: "Verbindungen mit gleicher Summenformel, aber unterschiedlicher Struktur.", topic: "organik" },
    { t: "Elektrolyse", d: "Zerlegung eines Stoffes mit elektrischer Energie. Umkehrung der galvanischen Zelle.", topic: "elektrochemie" },
    { t: "Galvanische Zelle", d: "Anordnung, die chemische Energie in elektrische Energie umwandelt, z. B. das Daniell-Element.", topic: "elektrochemie" },
    { t: "Anode", d: "Elektrode, an der die Oxidation stattfindet.", topic: "elektrochemie" },
    { t: "Kathode", d: "Elektrode, an der die Reduktion stattfindet.", topic: "elektrochemie" }
  ],

  exam: [
    {
      id: "a1", type: "mc", points: 3, topic: "atombau",
      q: "Ein Natriumatom hat die Ordnungszahl 11 und die Massenzahl 23. Wie viele Neutronen enthält der Kern?",
      options: ["11", "12", "23", "34"], correct: 1,
      solution: "A − Z = 23 − 11 = 12 Neutronen. Im Kern sitzen außerdem 11 Protonen; in der Hülle kreisen 11 Elektronen."
    },
    {
      id: "a2", type: "open", points: 4, topic: "atombau",
      q: "Erkläre mit dem Schalenmodell den Aufbau eines Chloratoms (Z = 17) und gib die Zahl der Valenzelektronen an.",
      hint: "Verteile 2 – 8 – 8 auf die Schalen K, L, M.",
      solution: "Chlor hat 17 Elektronen: 2 auf der K-Schale, 8 auf der L-Schale und 7 auf der M-Schale (2/8/7). Es hat also 7 Valenzelektronen und nimmt leicht ein weiteres Elektron auf, um die Edelgaskonfiguration zu erreichen.",
      checklist: ["2 Elektronen auf K", "8 Elektronen auf L", "7 Elektronen auf M", "7 Valenzelektronen genannt"]
    },
    {
      id: "a3", type: "mc", points: 3, topic: "bindung",
      q: "Warum leitet festes Natriumchlorid keinen elektrischen Strom?",
      options: ["Es enthält keine Ionen.", "Die Ionen sind im Gitter unbeweglich.", "Es ist ein Nichtmetall.", "Die Elektronen fehlen."], correct: 1,
      solution: "Im festen Ionengitter sitzen Na⁺- und Cl⁻-Ionen auf festen Plätzen. Erst beim Schmelzen oder Lösen werden sie beweglich und können Strom leiten."
    },
    {
      id: "a4", type: "open", points: 5, topic: "redox",
      q: "Aluminium reagiert mit Sauerstoff zu Aluminiumoxid. Stelle die Redoxgleichung mit Teilgleichungen auf.",
      hint: "Al gibt 3 e⁻ ab, O₂ nimmt 4 e⁻ auf. Bilde das kgV 12.",
      solution: "Oxidation: Al → Al³⁺ + 3 e⁻ | ·4. Reduktion: O₂ + 4 e⁻ → 2 O²⁻ | ·3. Addiert und gekürzt: 4 Al + 3 O₂ → 2 Al₂O₃.",
      checklist: ["Teilgleichung der Oxidation", "Teilgleichung der Reduktion", "Elektronen ausgeglichen (12)", "korrekte Summengleichung", "Atome stimmen"]
    },
    {
      id: "a5", type: "mc", points: 3, topic: "saeuren-basen",
      q: "Eine Lösung hat pH 2, eine andere pH 5. Wie viel mehr H₃O⁺ enthält die erste Lösung?",
      options: ["3-mal", "30-mal", "1000-mal", "10 000-mal"], correct: 2,
      solution: "Drei pH-Stufen bedeuten den Faktor 10³ = 1000. Die Lösung mit pH 2 hat also 1000-mal so viele Oxonium-Ionen."
    },
    {
      id: "a6", type: "open", points: 4, topic: "saeuren-basen",
      q: "Salzsäure reagiert mit Calciumhydroxid. Formuliere die Neutralisationsgleichung und benenne das entstehende Salz.",
      hint: "Ca²⁺ braucht zwei Cl⁻. Es entsteht außerdem Wasser.",
      solution: "2 HCl + Ca(OH)₂ → CaCl₂ + 2 H₂O. Das Salz heißt Calciumchlorid.",
      checklist: ["Gleichung mit 2 HCl", "Ca(OH)₂ als Base", "CaCl₂ als Salz", "2 H₂O ergänzt"]
    },
    {
      id: "a7", type: "mc", points: 3, topic: "organik",
      q: "Womit kannst du im Experiment eine C=C-Doppelbindung nachweisen?",
      options: ["mit Lackmus", "mit Bromwasser", "mit destilliertem Wasser", "mit Natronlauge"], correct: 1,
      solution: "Bromwasser wird von Alkenen entfärbt, weil Brom an die Doppelbindung addiert wird. Alkane entfärben es nicht."
    },
    {
      id: "a8", type: "open", points: 5, topic: "rechnen",
      q: "Wie viel Wasser entsteht, wenn 8 g Wasserstoff vollständig mit Sauerstoff reagieren? (M(H) = 1 g/mol, M(H₂O) = 18 g/mol)",
      hint: "2 H₂ + O₂ → 2 H₂O. Rechne zuerst n(H₂), dann über das Verhältnis.",
      solution: "n(H₂) = 8 g / 2 g/mol = 4 mol. Aus der Gleichung: 2 mol H₂ ergeben 2 mol H₂O, also entstehen 4 mol H₂O. m = 4 mol · 18 g/mol = 72 g Wasser.",
      checklist: ["n(H₂) = 4 mol", "Verhältnis 1 : 1 erkannt", "n(H₂O) = 4 mol", "m = 72 g"]
    }
  ]
};
