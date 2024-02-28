export type PosTag = 'noun' | 'verb' | 'adjective' | 'adverb' | 'preposition' | 'conjunction' | 'article' | 'pronoun';

export interface VocabularyItem {
  s: string;
  t: string;
  pos: string; // Das verwenden vom PosTag-Typ hier anstelle von string ist falsch, da pos eine String ist, die einzelen POS-s sind mit Komma getrennte, aber da VocabularyItem nicht mehr nicht die einzelne Wörter beinhaltet sondern die Quellsprache-Zielsprache Satz-Teile Paare die einander entsprechen
}

export interface SentenceObject {
  s: string;
  t: string;
  vocabulary: VocabularyItem[];
  tags: string[];
}
