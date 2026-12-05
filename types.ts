
export interface Word {
  id: number;
  chinese: string;
  english: string;
  part_of_speech: string;
  date?: string; // YYYY-MM-DD
  example?: string;
}

export enum GameType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE', // Chinese -> Choose English
  MATCHING = 'MATCHING', // English -> Choose Chinese+POS
  CLOZE = 'CLOZE', // Fill in the blank
  CHINESE_TO_ENGLISH = 'CHINESE_TO_ENGLISH', // New: Chinese (Meaning) -> Choose English
  SENTENCE_CLOZE = 'SENTENCE_CLOZE', // New: Fill in the missing word in the example sentence
  GRAMMAR = 'GRAMMAR', // Grammar boss battle (GrammarChallenge) — no per-word ids, see correctIds/wrongIds note
  TOPIC_REVIEW = 'TOPIC_REVIEW', // CLIL passage review (TopicReviewChallenge) — no per-word ids, same convention as GRAMMAR
}

export enum Difficulty {
  EASY = 'EASY', // Random distractors
  MEDIUM = 'MEDIUM', // Same starting letter or similar length
  HARD = 'HARD', // Fake words with typos (apple vs appie)
}

export enum GameMode {
  PRACTICE = 'PRACTICE',
  TIMED = 'TIMED',
  CHALLENGE = 'CHALLENGE', // For Daily Challenge specific logic
}

export interface Question {
  targetWord: Word;
  options: string[] | Word[]; // Strings for Multi-choice/Hard, Words for Matching
  correctAnswer: string | number; // String answer or Word ID
  clozeMask?: string; // For Cloze mode (e.g., "a_p_e")
  exampleText?: string; // For displaying the example sentence
}

export interface TestResult {
  timestamp: number;
  totalQuestions: number;
  correctCount: number;
  score: number;
  mode: GameMode;
  type: GameType;
  difficulty?: Difficulty;
  correctIds: number[]; // Array of Word IDs that were correct
  wrongIds: number[];   // Array of Word IDs that were wrong
  playerName?: string;
}

export interface WordStats {
  wordId: number;
  attempts: number;
  errors: number;
}

export interface LeaderboardEntry {
  timestamp: number;
  score: number;
  correctCount: number;
  totalQuestions: number;
  date: string;
  playerName?: string;
}

export enum GrammarCategory {
  PREPOSITION_TIME = 'PREPOSITION_TIME',
  PREPOSITION_PLACE = 'PREPOSITION_PLACE',
  TENSE_PRESENT_SIMPLE = 'TENSE_PRESENT_SIMPLE',
  TENSE_PRESENT_CONTINUOUS = 'TENSE_PRESENT_CONTINUOUS',
  POSSESSIVE = 'POSSESSIVE',
  THERE_BE_SOME_ANY = 'THERE_BE_SOME_ANY',
  FREQUENCY_ADVERB = 'FREQUENCY_ADVERB',
}

export interface GrammarQuestion {
  id: string;
  category: GrammarCategory;
  sentenceContext: string;
  options: string[];
  correctAnswer: string;
  ruleReminder: string;
  ruleKey?: string; // which rule the question practises (mistake-book skill id); used to spot a child who is stuck on one rule
}

export interface StreakData {
  currentStreak: number;
  bestStreak: number;
  lastActivityDate: string; // YYYY-MM-DD local time
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: (stats: GameGlobalStats) => boolean;
}

export interface GameGlobalStats {
  totalTestsCompleted: number;
  totalCorrectAnswers: number;
  perfectTests: number; 
  currentStreak: number;
}

export interface OwnedMonster {
  id: number;
  level: number;
  exp: number;
}

export interface UserData {
  coins: number;
  ownedMonsters: Record<number, OwnedMonster>;
  // Set after a duplicate draw: the next draw is guaranteed to be a monster not owned yet.
  guaranteeNew?: boolean;
}
