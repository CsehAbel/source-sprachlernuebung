const sectionsZertifikatserneuerung = [
  {
    s: "Das Feature bestand darin, Administratoren zu ermöglichen, ein Benachrichtigungsmodul zu erstellen, sodass Nutzer, die ein bestimmtes Benachrichtigungsmodul abonnieren, eine Erinnerung zugeschickt bekommen.",
    t: "A funkció abból állt, hogy az adminisztrátor számára lehetővé tegyük, hogy egy értesítési modult hozzon létre, hogy a felhasználók, akik egy adott értesítési modulra feliratkoznak, emlékeztetőt kaphassanak.",
    vocabulary: [
      { s: "Das Feature", t: "A funkció", pos: "article, noun" },
      {
        s: "Administratoren zu ermöglichen",
        t: "az adminisztrátor számára lehetővé tegyük",
        pos: "noun, verb",
      },
      {
        s: "ein Benachrichtigungsmodul zu erstellen",
        t: "egy értesítési modult hozzon létre",
        pos: "article, noun, verb",
      },
      {
        s: "sodass Nutzer die ein bestimmtes Benachrichtigungsmodul abonnieren",
        t: "hogy a felhasználók, akik egy adott értesítési modulra feliratkoznak",
        pos: "conjunction, noun, article, adjective, noun, verb",
      },
      {
        s: "eine Erinnerung zugeschickt bekommen",
        t: "emlékeztetőt kaphassanak",
        pos: "article, noun, verb",
      },
    ],
    tags: [
      "Feature",
      "Administrator",
      "Benachrichtigungsmodul",
      "Erinnerung",
      "Abonnement",
    ],
  },
  {
    s: "Entsprechend der Benachrichtigungskonfiguration in einem bestimmten Zeitintervall wird eine verknüpfte Methode ausgeführt.",
    t: "A beállított értesítési konfigurációnak megfelelően, egy meghatározott időintervallumban egy összekapcsolt metódus hajtódik végre.",
    vocabulary: [
      {
        s: "Entsprechend der Benachrichtigungskonfiguration",
        t: "A beállított értesítési konfigurációnak megfelelően",
        pos: "preposition, article, noun",
      },
      {
        s: "in einem bestimmten Zeitintervall",
        t: "egy meghatározott időintervallumban",
        pos: "preposition, article, adjective, noun",
      },
      {
        s: "wird eine verknüpfte Methode ausgeführt",
        t: "egy összekapcsolt metódus hajtódik végre",
        pos: "verb, article, adjective, noun",
      },
    ],
    tags: [
      "Benachrichtigungskonfiguration",
      "Zeitintervall",
      "Methode",
      "Ausführung",
    ],
  },
  {
    s: "Die Benachrichtigungskonfiguration ermöglicht es dem Benutzer, beim Anlegen des Benachrichtigungsthemas bestimmte Eingabefelder auszufüllen.",
    t: "Az értesítési konfiguráció lehetővé teszi a felhasználónak, hogy az értesítési téma létrehozásakor bizonyos beviteli mezőket töltse ki.",
    vocabulary: [
      {
        s: "Die Benachrichtigungskonfiguration",
        t: "Az értesítési konfiguráció",
        pos: "article, noun",
      },
      { s: "ermöglicht", t: "lehetővé teszi", pos: "verb" },
      { s: "dem Benutzer", t: "a felhasználónak", pos: "article, noun" },
      { s: "beim Anlegen", t: "létrehozásakor", pos: "preposition, verb" },
      {
        s: "des Benachrichtigungthemas",
        t: "az értesítési téma",
        pos: "article, noun",
      },
      {
        s: "bestimmte Eingabefelder",
        t: "bizonyos beviteli mezőket",
        pos: "adjective, noun",
      },
      { s: "auszufüllen", t: "töltse ki", pos: "verb" },
    ],
    tags: ["Anlegen", "Benachrichtigungsthema", "Eingabefelder"],
  },
  {
    s: "Aus den Eingabefeldern gewonnene Werte werden bei jeder Auslösung als Argumente an die verknüpfte Methode übergeben.",
    t: "A beviteli mezőkből származó értékek minden aktiváláskor argumentumként kerülnek átadásra a kapcsolódó módszernek.",
    vocabulary: [
      {
        s: "Aus den Eingabefeldern",
        t: "A beviteli mezőkből",
        pos: "preposition, noun",
      },
      { s: "gewonnene Werte", t: "származó értékek", pos: "verb, noun" },
      { s: "werden", t: "kerülnek", pos: "verb" },
      {
        s: "bei jeder Auslösung",
        t: "minden aktiváláskor",
        pos: "preposition, noun",
      },
      { s: "als Argumente", t: "argumentumként", pos: "as, noun" },
      {
        s: "an die verknüpfte Methode",
        t: "a kapcsolódó módszernek",
        pos: "preposition, adjective, noun",
      },
      { s: "übergeben", t: "átadásra", pos: "verb" },
    ],
    tags: ["Eingabefelder", "Werte", "Auslösung", "Argumente", "Methode"],
  },
];

const sectionsZertifikatAnwendungsfall = [
  {
    s: "Ein Benachrichtigungsmodul, das Benutzern ermöglicht, sich für regelmäßige Updates zu einem bestimmten Thema anzumelden.",
    t: "Egy értesítési modul, amely lehetővé teszi a felhasználók számára, hogy rendszeres frissítéseket kapjanak egy meghatározott témában.",
    vocabulary: [
      {
        s: "Ein Benachrichtigungsmodul",
        t: "Egy értesítési modul",
        pos: "article, noun",
      },
      {
        s: "das Benutzern ermöglicht",
        t: "amely lehetővé teszi a felhasználók számára",
        pos: "pronoun, noun, verb",
      },
      {
        s: "sich für regelmäßige Updates anzumelden",
        t: "hogy rendszeres frissítéseket kapjanak",
        pos: "pronoun, preposition, adjective, noun, verb",
      },
      {
        s: "zu einem bestimmten Thema",
        t: "egy meghatározott témában",
        pos: "preposition, article, adjective, noun",
      },
    ],
    tags: [
      "Benachrichtigungsmodul",
      "Benutzer",
      "Updates",
      "Anmeldung",
      "Thema",
    ],
  },
  {
    s: "Abonnierte Benutzer erhalten wöchentlich mittwochs E-Mail-Benachrichtigungen.",
    t: "Az előfizető felhasználók hetente szerdánként e-mail értesítéseket kapnak.",
    vocabulary: [
      {
        s: "Abonnierte Benutzer",
        t: "Az előfizető felhasználók",
        pos: "adjective, noun",
      },
      {
        s: "wöchentlich mittwochs",
        t: "hetente szerdánként",
        pos: "adverb, noun",
      },
      {
        s: "E-Mail-Benachrichtigungen",
        t: "e-mail értesítéseket",
        pos: "noun",
      },
    ],
    tags: [
      "Abonnement",
      "Benutzer",
      "wöchentlich",
      "E-Mail-Benachrichtigungen",
    ],
  },
  {
    s: "Die Benachrichtigungen betreffen Objekte, deren Verfallsdatum vor einem bestimmten Stichtag liegt, nämlich vor dem Abfragezeitpunkt plus 1 Jahr.",
    t: "Az értesítések olyan objektumokra vonatkoznak, amelyek lejárati ideje egy bizonyos időn belül van, a lekérdezés időpontja plusz 1 év alatt van",
    vocabulary: [
      {
        s: "Die Benachrichtigungen",
        t: "Az értesítések",
        pos: "article, noun",
      },
      {
        s: "betreffen Objekte",
        t: "objektumokra vonatkoznak",
        pos: "verb, noun",
      },
      {
        s: "deren Verfallsdatum",
        t: "amelyek lejárati ideje",
        pos: "pronoun, noun",
      },
      {
        s: "vor einem bestimmten Stichtag liegt",
        t: "egy bizonyos időn belül van",
        pos: "preposition, article, adjective, noun, verb",
      },
      {
        s: "vor dem Abfragezeitpunkt plus 1 Jahr",
        t: "a lekérdezés időpontja plusz 1 év alatt van",
        pos: "preposition, article, noun, conjunction, noun",
      },
    ],
    tags: [
      "Benachrichtigungen",
      "Objekte",
      "Verfallsdatum",
      "Stichtag",
      "Abfragezeitpunkt",
    ],
  },
  {
    s: "Jede Benachrichtigung enthält nur Objekte, die seit der letzten Abfrage neu hinzugekommen sind.",
    t: "Minden értesítés csak azokat az objektumokat tartalmazza, amelyek az utolsó lekérdezés óta újonnan érkeztek.",
    vocabulary: [
      {
        s: "Jede Benachrichtigung",
        t: "Minden értesítés",
        pos: "article, noun",
      },
      {
        s: "enthält nur Objekte",
        t: "csak azokat az objektumokat tartalmazza",
        pos: "verb, adverb, noun",
      },
      {
        s: "seit der letzten Abfrage",
        t: "az utolsó lekérdezés óta",
        pos: "preposition, article, adjective, noun",
      },
      {
        s: "neu hinzugekommen sind",
        t: "újonnan érkeztek",
        pos: "adverb, verb",
      },
    ],
    tags: ["Benachrichtigung", "Ausschluss", "wiederholte Objekte", "Abfrage"],
  },
  {
    s: "Bei jeder Ausführung des Moduls wird das Zeitintervall für die neuen Abfragen im Vorfeld immer angepasst.",
    t: "A modul minden futtatásakor az új lekérdezések időintervalluma mindig előzetesen kiigazításra kerül.",
    vocabulary: [
      {
        s: "Bei jeder Ausführung des Moduls",
        t: "A modul minden futtatásakor",
        pos: "preposition, article, noun, preposition, noun",
      },
      {
        s: "wird das Zeitintervall angepasst",
        t: "az időintervallum kiigazításra kerül",
        pos: "verb, article, noun, verb",
      },
      {
        s: "für die neuen Abfragen",
        t: "az új lekérdezések",
        pos: "preposition, article, adjective, noun",
      },
      { s: "im Vorfeld", t: "előzetesen", pos: "adverb" },
    ],
    tags: ["Ausführung", "Modul", "Zeitintervall", "Abfragen", "Anpassung"],
  },
  {
    s: "Die Ausführungszeit wird bei jeder Ausführung gespeichert, so dass der Kontext der Ausführung später auf die letzte Ausführungszeit zugreifen kann und somit das Zeitfenster für die Abfrage bestimmen kann.",
    t: "A végrehajtás ideje minden egyes végrehajtáskor mentésre kerül, így a végrehajtás kontextusa később hozzáférhet az utolsó végrehajtás idejéhez, és ezáltal meghatározhatja az lekérdezés időablakát.",
    vocabulary: [
      {
        s: "Die Ausführungszeit",
        t: "A végrehajtás ideje",
        pos: "article, noun",
      },
      { s: "wird ... gespeichert", t: "mentésre kerül", pos: "verb" },
      {
        s: "bei jeder Ausführung",
        t: "minden egyes végrehajtáskor",
        pos: "preposition, noun",
      },
      { s: "so dass", t: "így", pos: "conjunction" },
      {
        s: "der Kontext der Ausführung",
        t: "a végrehajtás kontextusa",
        pos: "article, noun, noun",
      },
      { s: "später", t: "később", pos: "adverb" },
      {
        s: "auf die letzte Ausführungszeit zugreifen kann",
        t: "hozzáférhet az utolsó végrehajtás idejéhez",
        pos: "verb, article, noun",
      },
      { s: "und somit", t: "és ezáltal", pos: "conjunction" },
      {
        s: "das Zeitfenster für die Abfrage bestimmen kann",
        t: "meghatározhatja az lekérdezés időablakát",
        pos: "article, noun, preposition, noun, verb",
      },
    ],
    tags: [
      "Ausführungszeit",
      "Speicherung",
      "Kontext",
      "Zugriff",
      "Zeitfenster",
      "Abfrage",
    ],
  },
  {
    s: "Das Zeitfenster der Abfrage verschiebt sich bei jeder Ausführung. Die linke Kante des Zeitfensters basiert auf der Zeit der letzten Ausführung, während die rechte Kante entspricht dem Zeitpunkt der aktuellen Ausführung plus Vorlaufzeit.",
    t: "A lekérdezési időablak minden végrehajtásnál eltolódik. Az időablak bal oldala az utolsó végrehajtás idején alapul, míg a jobb oldala a jelenlegi végrehajtás időpontjának plusz az előkészítési időnek felel meg.",
    vocabulary: [
      {
        s: "Das Zeitfenster der Abfrage",
        t: "A lekérdezési időablak",
        pos: "article, noun, preposition",
      },
      { s: "verschiebt sich", t: "eltolódik", pos: "verb" },
      {
        s: "bei jeder Ausführung",
        t: "minden végrehajtásnál",
        pos: "preposition, article, noun",
      },
      {
        s: "Die linke Kante des Zeitfensters",
        t: "Az időablak bal oldala",
        pos: "article, adjective, noun, article, noun",
      },
      { s: "basierend auf", t: "alapul", pos: "preposition" },
      {
        s: "die rechte Kante",
        t: "a jobb oldala",
        pos: "article, adjective, noun",
      },
      { s: "entspricht", t: "felel meg", pos: "verb" },
      {
        s: "der aktuellen Ausführung plus Vorlaufzeit",
        t: "a jelenlegi végrehajtás időpontjának plusz az előkészítési idő",
        pos: "article, adjective, noun, conjunction, noun",
      },
    ],
    tags: ["Zeitfenster", "Verschiebung", "Ausführung", "Kanten"],
  },
  {
    s: "Die linke Kante des aktuellen Zeitfensters (das Zeitfenster der aktuellen Ausführung) ist identisch mit der rechten Kante des vorherigen Zeitfensters (Zeitfenster der vorherigen Abfrage). Dies stellt sicher, dass Benutzer aktuelle und relevante Informationen ohne Wiederholungen erhalten.",
    t: "Az aktuális időablak bal oldala (a jelenlegi végrehajtás időablaka) megegyezik az előző időablak jobb oldalával (az előző lekérdezés időablakával). Ez biztosítja, hogy a felhasználók aktuális és releváns információkat kapjanak ismétlések nélkül.",
    vocabulary: [
      {
        s: "Die linke Kante des aktuellen Zeitfensters",
        t: "Az aktuális időablak bal oldala",
        pos: "article, adjective, noun, article, adjective, noun",
      },
      { s: "ist identisch mit", t: "megegyezik", pos: "verb, preposition" },
      {
        s: "der rechten Kante des letzten Zeitfensters",
        t: "az előző időablak jobb oldalával",
        pos: "article, adjective, noun, article, adjective, noun",
      },
      { s: "stellt sicher", t: "biztosítja", pos: "verb" },
      {
        s: "dass Benutzer aktuelle und relevante Informationen erhalten",
        t: "hogy a felhasználók aktuális és releváns információkat kapjanak",
        pos: "conjunction, noun, adjective, conjunction, adjective, noun, verb",
      },
    ],
    tags: ["Zeitfenster", "Kontinuität", "Informationen", "Benutzer"],
  },
];
export { sectionsZertifikatserneuerung, sectionsZertifikatAnwendungsfall };
