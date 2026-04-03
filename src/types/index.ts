export interface TarotCard {
  number: number;
  name: string;
  meaning: string;
  reversed: string;
}

export type TarotSpread = 'single' | 'three' | 'five';

export interface QianShiPoem {
  number: number;
  title: string;
  content: string;
  explanation: string;
  meaning: string;
  rank: string;
}

export interface Hexagram {
  number: number;
  name: string;
  chineseName: string;
  description: string;
  judgment: string;
  image: string;
  lines: string[];
}

export interface DivinationResult {
  cards?: (TarotCard & { reversed: boolean; meaning?: string })[];
  hexagram?: number;
  changingLines?: boolean[];
  yao?: number[];
  upperYao?: number[];
  lowerYao?: number[];
  signNumber?: number;
  data?: string;
}

export interface DivinationDetails {
  cards?: (TarotCard & { reversed: boolean; meaning?: string })[];
  interpretation?: string;
  yao?: number[];
  changingLines?: boolean[];
  hexagramData?: Hexagram;
  upperYao?: number[];
  lowerYao?: number[];
  hexagramName?: string;
  hexagramImage?: string;
  poemData?: QianShiPoem;
}

export interface UserSettings {
  theme: 'dark' | 'light';
  animations: boolean;
  notifications: boolean;
}

export interface DivinationRecord {
  id: string;
  type: string;
  question: string;
  result: DivinationResult;
  timestamp: number;
  interpretation: string;
  details: DivinationDetails;
}

export interface DivinationType {
  id: string;
  name: string;
  description: string;
  icon: string;
  process: string;
}
