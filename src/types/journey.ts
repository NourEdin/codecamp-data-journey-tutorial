export type StageId =
  | 'url'
  | 'dns'
  | 'tcp'
  | 'encapsulation'
  | 'routers'
  | 'backend'
  | 'frontend'
  | 'recap';

export interface QuizQuestion {
  id: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StageInfo {
  id: StageId;
  stepNumber: number;
  shortTitle: string;
  title: string;
  briefHint: string;
  englishSubtitle: string;
  analogyTitle: string;
  analogyText: string;
  summaryPoints: string[];
  speakerNotes: string[];
  questions: QuizQuestion[];
}
