export default {
  id: "deep-energie",
  series: "deep",
  episode: 5,
  title: "Energieprofile & Katalyse",
  subtitle: "Exotherm, endotherm und die Hürde vor jeder Reaktion.",
  duration: "ca. 2:00",
  accent: "#e89a0c",
  topic: "energie",
  scenes: [
    {
      id: "s1", theme: "ink", type: "hero", section: "Einstieg",
      kicker: "CHEMIELAB · PRÜFUNGSTRAINING 05",
      titleLines: ["Energie", "<em>und Katalyse.</em>"],
      sub: "Warum eine Reaktion warm wird, eine andere kalt – und was ein Katalysator wirklich macht.",
      tags: ["Klasse 9 · G9", "Energie", "Training 05 / 08"],
      art: { kind: "energy", mode: "exo" },
      narr: "Manche Reaktionen werden heiß, andere kühlen ab. Und fast jede braucht eine Startenergie. In den nächsten zwei Minuten lernst du, Energieprofile zu lesen und die Rolle eines Katalysators sicher zu erklären."
    },
    {
      id: "s2", theme: "cream", type: "diagram", section: "Exotherm",
      kicker: "ENERGIE WIRD FREI",
      title: "Exotherm",
      art: { kind: "energy", mode: "exo" },
      note: "Produkte liegen energetisch tiefer · ΔH < 0",
      narr: "Bei einer exothermen Reaktion liegen die Produkte energetisch tiefer als die Edukte. Die Differenz wird als Wärme frei. Die Umgebung erwärmt sich. Im Energieprofil zeigt sich das als nach unten führender Kurvenverlauf."
    },
    {
      id: "s3", theme: "cream", type: "diagram", section: "Endotherm",
      kicker: "ENERGIE WIRD GEBRAUCHT",
      title: "Endotherm",
      art: { kind: "energy", mode: "endo" },
      note: "Produkte liegen höher · ΔH > 0",
      narr: "Bei einer endothermen Reaktion liegen die Produkte höher als die Edukte. Es muss Energie zugeführt werden. Die Umgebung kühlt ab. Fotosynthese und Elektrolyse sind typische Beispiele."
    },
    {
      id: "s4", theme: "cream", type: "diagram", section: "Katalyse",
      kicker: "DIE ABKÜRZUNG",
      title: "Katalysator",
      art: { kind: "energy", mode: "catalyst" },
      note: "Senkt die Aktivierungsenergie – wird nicht verbraucht.",
      narr: "Jede Reaktion muss eine Hürde überwinden: die Aktivierungsenergie. Ein Katalysator senkt diese Hürde. Er bietet einen leichteren Weg. Dadurch läuft die Reaktion schneller. Die Energiebilanz bleibt aber gleich, und der Katalysator wird nicht verbraucht."
    },
    {
      id: "s5", theme: "cream", type: "cards", section: "Anwendung",
      kicker: "KATALYSATOREN IM ALLTAG",
      title: "Beschleuniger",
      cards: [
        { tag: "Auto", title: "Abgaskatalysator", text: "Wandelt Schadstoffe in harmlose Gase um.", tone: "" },
        { tag: "Körper", title: "Enzyme", text: "Katalase baut Wasserstoffperoxid blitzschnell ab.", tone: "lime" },
        { tag: "Industrie", title: "Haber-Bosch", text: "Eisenkatalysator macht Ammoniak für Dünger.", tone: "" }
      ],
      note: "Katalysatoren machen Reaktionen schneller, nicht ergiebiger.",
      narr: "Katalysatoren sind überall. Der Katalysator im Auto wandelt Schadstoffe um. Enzyme im Körper spalten Nährstoffe. Und bei der Haber-Bosch-Synthese entsteht mit einem Eisenkatalysator Ammoniak für Düngemittel. Die Energieausbeute bleibt dabei gleich."
    },
    {
      id: "s6", theme: "cream", type: "split", section: "Merksatz",
      kicker: "ZWEI DINGE NICHT VERWECHSELN",
      title: "Hürde und Bilanz",
      panels: [
        { label: "Aktivierungsenergie", big: "Startenergie", text: "Sie wird durch den Katalysator gesenkt.", tone: "lime" },
        { label: "Enthalpie ΔH", big: "Energiebilanz", text: "Sie bleibt durch den Katalysator unverändert.", tone: "blue" }
      ],
      note: "Der Katalysator ändert den Weg, nicht das Ziel.",
      narr: "Verwechsle nicht Aktivierungsenergie und Energiebilanz. Die Aktivierungsenergie ist die Startenergie, die Hürde. Der Katalysator senkt sie. Die Enthalpie, also die Energiebilanz zwischen Edukten und Produkten, bleibt gleich. Der Katalysator ändert den Weg, nicht das Ziel."
    },
    {
      id: "s7", theme: "lime", type: "recap", section: "Zusammenfassung",
      kicker: "DAS WICHTIGSTE",
      title: "Energie in drei Sätzen",
      items: [
        { k: "01", title: "Exotherm gibt Energie ab", text: "Endotherm nimmt Energie auf." },
        { k: "02", title: "Die Hürde heißt Aktivierungsenergie", text: "Ohne sie startet fast keine Reaktion." },
        { k: "03", title: "Katalysatoren senken die Hürde", text: "Sie beschleunigen, ohne die Bilanz zu ändern." }
      ],
      narr: "Fasse zusammen: Exotherm bedeutet Energieabgabe, endotherm Energieaufnahme. Die Aktivierungsenergie ist die Hürde. Ein Katalysator senkt sie, beschleunigt die Reaktion und wird dabei nicht verbraucht."
    },
    {
      id: "s8", theme: "green", type: "outro", section: "Weiterlernen",
      kicker: "CHEMIELAB",
      titleLines: ["Jetzt du."],
      sub: "Energieprofile, exotherm/endotherm und Katalyse – auf ChemieLab üben.",
      chips: ["Energie", "Katalyse", "Klassenarbeit"],
      cta: "ChemieLab · Klasse 9",
      narr: "Willst du Energieprofile selbst lesen? Auf ChemieLab findest du Erklärseiten, Quizfragen und eine Klassenarbeitssimulation. Starte mit Energie und Katalyse."
    }
  ]
};
