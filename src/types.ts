export interface Question {
  id: string;
  competenceId: number; // 1 to 4
  semanaRange: string;  // e.g., "Semana 01 a 04"
  title: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string; // Commentary for the feedback
  studyTopic: string;  // Topic to study if incorrect
  curiosity: string;   // Curiosity for the "Saiba mais" screen
}

export interface Competence {
  id: number;
  title: string;
  weeks: string;
  description: string;
  themeColor: string; // Tailwind color class e.g. "bg-orange-500"
}

export interface BibliographicReference {
  id: string;
  citation: string; // ABNT citation
  details?: string;
}

export interface UserProgress {
  score: number;
  lives: number;
  completedCompetences: number[];
  incorrectQuestionIds: string[]; // For smart review
  streak: number;
}
