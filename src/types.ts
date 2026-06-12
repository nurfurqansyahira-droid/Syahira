/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type LanguageMode = 'english' | 'malay' | 'bilingual';

export interface BilingualText {
  en: string;
  ms: string;
}

export interface Formula {
  title: BilingualText;
  latex?: string;
  plainText: BilingualText;
  explanation: BilingualText;
}

export interface Definition {
  term: BilingualText;
  meaning: BilingualText;
}

export interface Subtopic {
  id: string;
  title: BilingualText;
  objectives: BilingualText[];
  content: string | string[] | any; // Custom structure for each subject
}

export interface ExampleProblem {
  id: string;
  title: BilingualText;
  problem: BilingualText;
  steps: BilingualText[];
  finalAnswer: BilingualText;
}

export interface PracticeQuestion {
  id: string;
  question: BilingualText;
  options: {
    key: string;
    text: BilingualText;
  }[];
  correctAnswer: string;
  hint: BilingualText;
  solution: BilingualText;
}

export interface DiagramData {
  title: BilingualText;
  description: BilingualText;
  svgType: string;
}
