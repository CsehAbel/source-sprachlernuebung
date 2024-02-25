const sectionsBewerbungsgespraech = [
  {
    s: "Als ich in der Firma anfing, befand sich mein Mentor in Elternzeit.",
    t: "Amikor kezdtem a cégnél, a mentorom még szülesi szabadsagon volt.",
    vocabulary: [
      { s: "Als", t: "Amikor", pos: "conjunction" },
      {
        s: "in der Firma",
        t: "cégnél",
        pos: "preposition, article, noun", //pos of the s expression
      },
      { s: "anfing", t: "kezdtem", pos: "verb" },
      { s: "befand sich", t: "volt", pos: "verb" },
      {
        s: "mein Mentor",
        t: "a mentorom",
        pos: "possessive pronoun, noun", //pos of the s expression
      },
      {
        s: "in Elternzeit",
        t: "szülési szabadságon",
        pos: "preposition, noun",
      },
    ],
  },
  {
    s: "Mein Mentor kam schon zurück aus seiner Elternzeit, aber er war oft aufgrund familiärer Verpflichtungen abwesend.",
    t: "A mentorom már visszajött a szülési szabadságáról, de gyakran távol volt családi kötelezettségek miatt.",
    vocabulary: [
      {
        s: "Mein Mentor",
        t: "A mentorom",
        pos: "possessive pronoun, noun",
      },
      { s: "kam zurück", t: "visszajött", pos: "verb" },
      {
        s: "aus seiner Elternzeit",
        t: "a szülési szabadságáról",
        pos: "preposition, possessive pronoun, noun",
      },
      { s: "aber", t: "de", pos: "conjunction" },
      {
        s: "er war",
        t: "gyakran távol volt",
        pos: "pronoun, verb",
      },
      { s: "oft", t: "gyakran", pos: "adverb" },
      { s: "aufgrund", t: "miatt", pos: "preposition" },
      {
        s: "familiärer Verpflichtungen",
        t: "családi kötelezettségek",
        pos: "adjective, noun",
      },
      { s: "abwesend", t: "távol", pos: "adjective" },
    ],

    tags: ["Mentor", "Elternzeit", "Abwesenheit", "familiäre Verpflichtungen"],
  },
  {
    s: "Ich musste meine Arbeitszeiten anpassen, um verfügbar zu sein, wenn er es war.",
    t: "Alkalmazkodnom kellett az ö munkaidejehez, hogy rendelkezesre alljak amikor ö valaszol.",
    vocabulary: [
      {
        s: "Ich musste",
        t: "Alkalmazkodnom kellett",
        pos: "personal pronoun, verb",
      },
      {
        s: "meine Arbeitszeiten",
        t: "az ö munkaidejehez",
        pos: "possessive pronoun, noun",
      },
      { s: "anpassen", t: "alkalmazkodnom", pos: "verb" },
      {
        s: "um verfügbar zu sein",
        t: "hogy rendelkezesre alljak",
        pos: "preposition, adjective, verb",
      },
      {
        s: "wenn er es war",
        t: "amikor ö valaszol",
        pos: "conjunction, personal pronoun, verb",
      },
    ],
    tags: ["Arbeitszeit", "Anpassung", "Verfügbarkeit", "Kommunikation"],
  },
  {
    s: "Dies erforderte, dass ich sein Verfügbarkeitmuster erraten musste, da er es nicht offen kommunizierte.",
    t: "Ez azt követelte meg, hogy kitaláljam az ő rendelkezésre állásának mintázatát, mivel nem kommunikálta azt nyíltan.",
    vocabulary: [
      { s: "Dies erforderte", t: "Ez azt követelte meg", pos: "pronoun, verb" },
      { s: "dass", t: "hogy", pos: "conjunction" },
      { s: "ich", t: "én", pos: "pronoun" },
      {
        s: "sein Verfügbarkeitmuster",
        t: "az ő rendelkezésre állásának mintázatát",
        pos: "possessive pronoun, noun",
      },
      { s: "erraten musste", t: "kitaláljam", pos: "verb" },
      { s: "da", t: "mivel", pos: "conjunction" },
      {
        s: "er es nicht offen",
        t: "ő azt nem nyíltan",
        pos: "pronoun, pronoun, adverb, adjective",
      },
      { s: "kommunizierte", t: "kommunikálta", pos: "verb" },
    ],
    tags: ["Verfügbarkeit", "Erraten", "Kommunikation", "Arbeitsanpassung"],
  },
];
export {sectionsBewerbungsgespraech}