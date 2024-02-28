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
    tags: ["Mentor", "Elternzeit", "Abwesenheit", "familiäre Verpflichtungen"],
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
    s: "Ich musste mich an seine Arbeitszeiten anpassen, um erreichbar zu sein, wenn er mir antwortete.",
    t: "Alkalmazkodnom kellett az ő munkaidejehez, hogy rendelkezésre álljak amikor ő válaszolt.",
    vocabulary: [
      {
        s: "Ich musste mich anpassen",
        t: "Alkalmazkodnom kellett",
        pos: "pronoun, verb, pronoun, verb",
      },
      {
        s: "an seine Arbeitszeiten",
        t: "az ő munkaidejehez",
        pos: "preposition, pronoun, noun",
      },
      {
        s: "um erreichbar zu sein",
        t: "hogy rendelkezésre álljak",
        pos: "preposition, adjective, verb",
      },
      {
        s: "wenn er mir antwortete",
        t: "amikor ő válaszolt",
        pos: "conjunction, pronoun, pronoun, verb",
      },
    ],
    tags: ["Anpassung", "Arbeitszeiten", "Erreichbarkeit", "Kommunikation"],
  },
  {
    s: "Dies erforderte, dass ich sein Verfügbarkeitsmuster erraten musste, da er es nicht offen kommunizierte.",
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
  {
    s: "Dabei verschwendete ich viel Zeit in der ständigen Bereitschaft.",
    t: "Ezzel sok időt pazaroltam az állandó készenlétre.",
    vocabulary: [
      { s: "Dabei", t: "Ezzel", pos: "adverb" },
      { s: "verschwendete", t: "pazaroltam", pos: "verb" },
      { s: "viel Zeit", t: "sok időt", pos: "adjective, noun" },
      {
        s: "in der ständigen Bereitschaft",
        t: "az állandó készenlétre",
        pos: "preposition, article, adjective, noun",
      },
    ],
    tags: ["Zeitverschwendung", "ständige Bereitschaft"],
  },
  {
    s: "Ich habe mich entschieden, in der Kernarbeitszeit präsent zu sein, aber lehnte es ab, nach 17 Uhr verfügbar zu sein.",
    t: "Elhatároztam, hogy a fő munkaidőben jelen legyek, de elutasítottam, hogy 17 óra után elérhető legyek.",
    vocabulary: [
      {
        s: "Ich habe mich entschieden",
        t: "Elhatároztam",
        pos: "pronoun, verb",
      },
      {
        s: "in der Kernarbeitszeit präsent zu sein",
        t: "a fő munkaidőben jelen legyek",
        pos: "preposition, article, noun, adjective, verb",
      },
      { s: "aber", t: "de", pos: "conjunction" },
      { s: "lehnte es ab", t: "elutasítottam", pos: "verb, pronoun, verb" },
      {
        s: "nach 17 Uhr verfügbar zu sein",
        t: "17 óra után elérhető legyek",
        pos: "preposition, noun, adjective, verb",
      },
    ],
    tags: ["Kernarbeitszeit", "Verfügbarkeit", "Entscheidung"],
  },
  {
    s: "Dies führte zu dem Vorwurf, ich würde nicht rechtzeitig auf seine Rückmeldungen reagieren.",
    t: "Ez a vádhoz vezetett, hogy nem reagálok időben a visszajelzéseire.",
    vocabulary: [
      { s: "Dies", t: "Ez", pos: "pronoun" },
      { s: "führte", t: "vezetett", pos: "verb" },
      { s: "zu dem Vorwurf", t: "a vádhoz", pos: "preposition, article, noun" },
      {
        s: "ich würde nicht rechtzeitig auf seine Rückmeldungen reagieren",
        t: "nem reagálok időben a visszajelzéseire",
        pos: "pronoun, verb, adverb, preposition, possessive pronoun, noun, verb",
      },
    ],
    tags: ["Vorwurf", "Reaktion", "Rückmeldung"],
  },
];
export { sectionsBewerbungsgespraech };
