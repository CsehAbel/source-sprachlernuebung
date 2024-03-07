const sectionT_1 = [
  {
    s: "Was waren die Unterschiede zwischen dem Zertifikats-Erneuerungserinnerung-Notification-Module und der ISMS-Sicherheitsvorfälle-Reporting?",
    t: "Mik voltak a különbségek a tanúsítvány-megújítási emlékeztető értesítési modul és az ISMS biztonsági incidensek jelentése között?",
    vocabulary: [
      {
        s: "Was waren die Unterschiede",
        t: "Mik voltak a különbségek",
        pos: "pronoun, verb, article, noun",
      },
      { s: "zwischen", t: "között", pos: "preposition" },
      {
        s: "dem Zertifikats-Erneuerungserinnerung-Notification-Module",
        t: "a tanúsítvány-megújítási emlékeztető értesítési modul",
        pos: "article, compound noun",
      },
      { s: "und", t: "és", pos: "conjunction" },
      {
        s: "der ISMS-Sicherheitsvorfälle-Reporting",
        t: "az ISMS biztonsági incidensek jelentése",
        pos: "article, compound noun",
      },
    ],
    tags: [
      "Zertifikats-Erneuerung",
      "Notification-Module",
      "ISMS",
      "Sicherheitsvorfälle",
      "Reporting",
    ],
  },
  {
    s: "Unterschied: Empfänger",
    t: "Különbség: Címzettek",
    vocabulary: [
      { s: "Unterschied", t: "Különbség", pos: "noun" },
      { s: "Empfänger", t: "Címzettek", pos: "noun" },
    ],
    tags: ["Unterschied", "Empfänger"],
  },
  {
    s: "Zertifikatserneurung-NotificationModul: Es ermöglichte das Erstellen eines Notification Topics, wofür dann die Benutzer subscriben konnten.",
    t: "Zertifikatserneurung-NotificationModul: Lehetővé tette egy Értesítési Téma létrehozását, amire a felhasználók feliratkozhattak.",
    vocabulary: [
      {
        s: "Zertifikatserneurung-NotificationModul",
        t: "Zertifikatserneurung-NotificationModul",
        pos: "noun",
      },
      {
        s: "Es ermöglichte das Erstellen eines Notification Topics, wofür dann die Benutzer subscriben konnten",
        t: "Lehetővé tette egy Értesítési Téma létrehozását, amire a felhasználók feliratkozhattak",
        pos: "pronoun, verb, article, noun, article, noun, conjunction, article, noun, verb",
      },
    ],
    tags: [
      "Zertifikatserneuerung",
      "NotificationModul",
      "Notification Topic",
      "Subscribe",
    ],
  },
  {
    s: "Es erforderte eine Berechtigungserteilung, bevor der User das Topic abonnieren konnte. Die Benachrichtigungen wurden dann an die E-Mail-Adressen verschickt, die diesem User hinterlegt wurden.",
    t: "Egy jogosultsági engedélyezést igényelt, mielőtt a felhasználó feliratkozhatott volna a témára. Az értesítések aztán azokra az e-mail címekre lettek elküldve, amelyeket ennek a felhasználónak rögzítettek.",
    vocabulary: [
      {
        s: "Es erforderte eine Berechtigungserteilung",
        t: "Egy jogosultsági engedélyezést igényelt",
        pos: "pronoun, verb, article, noun",
      },
      {
        s: "bevor der User das Topic abonnieren konnte",
        t: "mielőtt a felhasználó feliratkozhatott volna a témára",
        pos: "conjunction, article, noun, article, noun, verb",
      },
      {
        s: "Die Benachrichtigungen wurden dann an die E-Mail-Adressen verschickt",
        t: "Az értesítések aztán azokra az e-mail címekre lettek elküldve",
        pos: "article, noun, verb, preposition, article, noun, verb",
      },
      {
        s: "die diesem User hinterlegt wurden",
        t: "amelyeket ennek a felhasználónak rögzítettek",
        pos: "article, article, noun, verb, verb",
      },
    ],
    tags: [
      "Berechtigungserteilung",
      "Topic",
      "Abonnieren",
      "Benachrichtigung",
      "E-Mail-Adresse",
    ],
  },
  {
    s: "ISMS-Reporting: Hier ging es darum, die Reports an vordefinierte E-Mail-Adressen zu verschicken. Diese E-Mail-Adressen wurden dann hardcoded in der Jar Datei.",
    t: "ISMS-Reporting: Itt arról volt szó, hogy a jelentéseket előre meghatározott e-mail címekre kell elküldeni. Ezeket az e-mail címeket aztán beépítették a Jar fájlba.",
    vocabulary: [
      {
        s: "ISMS-Reporting",
        t: "ISMS-Reporting",
        pos: "noun",
      },
      {
        s: "Hier ging es darum, die Reports an vordefinierte E-Mail-Adressen zu verschicken",
        t: "Itt arról volt szó, hogy a jelentéseket előre meghatározott e-mail címekre kell elküldeni",
        pos: "adverb, verb, preposition, article, noun, preposition, adjective, noun, verb",
      },
      {
        s: "Diese E-Mail-Adressen wurden dann hardcoded in der Jar Datei",
        t: "Ezeket az e-mail címeket aztán beépítették a Jar fájlba",
        pos: "article, noun, verb, adverb, verb, preposition, article, noun",
      },
    ],
    tags: [
      "ISMS-Reporting",
      "Report",
      "E-Mail-Adresse",
      "Hardcoded",
      "Jar Datei",
    ],
  },
];
const sectionT_2 = [
  {
    s: "Unterschied: Scheduling",
    t: "Különbség: Ütemezés",
    vocabulary: [
      { s: "Unterschied", t: "Különbség", pos: "noun" },
      { s: "Scheduling", t: "Ütemezés", pos: "noun" },
    ],
    tags: ["Unterschied", "Scheduling"],
  },
  {
    s: "Zertifikats-Erneurungs-Erinnerung-Notification-Module: Die Terminplanung von Vorgängen war hier stark eingeschränkt. Man konnte nur den Wochentag und dann die Uhrzeit angeben.",
    t: "Tanúsítvány-megújítás-értesítési modul: Az események ütemezése itt nagyon korlátozott volt. Csak a hét napját és az időpontot lehetett megadni.",
    vocabulary: [
      {
        s: "Zertifikats-Erneurungs-Erinnerung-Notification-Module",
        t: "Tanúsítvány-megújítás-értesítési modul",
        pos: "compound noun",
      },
      {
        s: "Die Terminplanung von Vorgängen",
        t: "Az események ütemezése",
        pos: "article, noun, preposition, noun",
      },
      {
        s: "war hier stark eingeschränkt",
        t: "itt nagyon korlátozott volt",
        pos: "verb, adverb, adjective",
      },
      { s: "Man konnte nur", t: "Csak", pos: "pronoun, verb, adverb" },
      {
        s: "den Wochentag und dann die Uhrzeit",
        t: "a hét napját és az időpontot",
        pos: "article, noun, conjunction, article, noun",
      },
    ],
    tags: [
      "Zertifikatserneuerung",
      "Erinnerung",
      "Notification",
      "Modul",
      "Terminplanung",
      "Einschränkung",
      "Wochentag",
      "Uhrzeit",
    ],
  },
  {
    s: "ISMS-Sicherheitsvorfälle-Reporting: In diesem Fall konnte man viel flexibler den zeitlichen Ablauf der Benachrichtigung bestimmen. Innerhalb des Kron-Moduls konnte man ein Cron-Expression mit einem Groovy-Skript verknüpfen.",
    t: "ISMS-Reporting: Abban az esetben sokkal rugalmasabban lehetett meghatározni az értesítés időbeli menetét. A Kron modulon belül egy Cron kifejezést lehetett egy Groovy szkripttel összekapcsolni.",
    vocabulary: [
      {
        s: "ISMS-Sicherheitsvorfälle-Reporting",
        t: "ISMS-Reporting",
        pos: "noun",
      },
      {
        s: "In diesem Fall konnte man viel flexibler den zeitlichen Ablauf der Benachrichtigung bestimmen",
        t: "Abban az esetben sokkal rugalmasabban lehetett meghatározni az értesítés időbeli menetét",
        pos: "preposition, article, adjective, noun, verb, adverb, adjective, article, adjective, noun, verb",
      },
      {
        s: "Innerhalb des Kron-Moduls konnte man ein Cron-Expression mit einem Groovy-Skript verknüpfen",
        t: "A Kron modulon belül egy Cron kifejezést lehetett egy Groovy szkripttel összekapcsolni",
        pos: "preposition, article, noun, verb, article, noun, preposition, article, noun, verb",
      },
    ],
    tags: [
      "ISMS-Reporting",
      "Scheduling",
      "Kron-Modul",
      "Cron-Expression",
      "Groovy-Skript",
    ],
  },
];

const sectionT_3 = [
  {
    s: "Unterschied: andere Bauteilen",
    t: "Különbség: más alkotóelemek",
    vocabulary: [
      { s: "Unterschied", t: "Különbség", pos: "noun" },
      { s: "andere Bauteilen", t: "más alkotóelemek", pos: "adjective, noun" },
    ],
    tags: ["Unterschied", "Bauteilen"],
  },
  {
    s: "ISMS-Reporting: Zwei verschiedenen Templating-Systems kamen zum Einsatz. Für die E-Mail und für den Anhang. Ein Report besteht aus einer JAR-Datei und einem Namen und einem Eingabefeld für das Hochladen von Excel-Dateien, die dann später als E-Mail-Anhang dienen.",
    t: "ISMS-Reporting: Két különböző sablonrendszert használtak. Az e-mailhez és a csatolmányhoz. Egy jelentés egy JAR-fájlból, egy névből és egy beviteli mezőből állt az Excel-fájlok feltöltéséhez, amelyek később e-mail csatolmányként szolgáltak.",
    vocabulary: [
      {
        s: "ISMS-Reporting",
        t: "ISMS-Reporting",
        pos: "noun",
      },
      {
        s: "Zwei verschiedenen Templating-Systems kamen zum Einsatz",
        t: "Két különböző sablonrendszert használtak",
        pos: "number, adjective, noun, verb, preposition, noun",
      },
      {
        s: "Für die E-Mail und für den Anhang",
        t: "Az e-mailhez és a csatolmányhoz",
        pos: "preposition, article, noun, conjunction, preposition, article, noun",
      },
      {
        s: "Ein Report besteht aus einer JAR-Datei und einem Namen und ein Eingabefeld für das Hochladen von Excel-Dateien, die dann später als E-Mail-Anhang dienen",
        t: "Egy jelentés egy JAR-fájlból, egy névből és egy beviteli mezőből állt az Excel-fájlok feltöltéséhez, amelyek később e-mail csatolmányként szolgáltak",
        pos: "article, noun, verb, preposition, article, noun, conjunction, article, noun, conjunction, article, noun, preposition, article, noun, preposition, noun, article, then, adverb, preposition, article, noun",
      },
    ],
    tags: [
      "ISMS-Reporting",
      "Templating-System",
      "E-Mail",
      "Anhang",
      "JAR-Datei",
      "Excel-Dateien",
    ],
  },
];

export { sectionT_1, sectionT_2, sectionT_3 };
