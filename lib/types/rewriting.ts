// Exercise data from database
export interface RewritingExercise {
  rewriting_exercise_id: string;
  pattern_id: string;
  pattern_name: string;
  pattern_code: string;
  structure_formula: string;
  exercise_type: 'translation' | 'transformation';
  source_language_id: number | null;
  source_sentence: string;
  target_sentence: string;
  hints: string | null;
  difficulty_level: number;
  order_index: number;
  is_completed: boolean;
  user_accuracy?: number;
}

// Submission result
export interface SubmissionResult {
  submission_id: string;
  is_correct: boolean;
  similarity_score: number;
  user_answer: string;
  correct_answer: string;
  xp_earned: number;
  feedback_message: string;
  differences?: string[];
}

// Pattern progress
export interface PatternProgress {
  pattern_id: string;
  pattern_name: string;
  pattern_code: string;
  structure_formula: string;
  difficulty_level: number;
  total_exercises: number;
  completed_exercises: number;
  completion_percentage: number;
  accuracy_rate: number;
  is_mastered: boolean;
  xp_earned: number;
  last_practiced_at: string | null;
}

// Filter state
export interface FilterState {
  patternId: string | null;
  exerciseType: 'translation' | 'transformation' | null;
  difficultyLevel: number | null;
}

// Exercise counts for filters
export interface ExerciseCounts {
  byPattern: Record<string, number>;
  byType: {
    translation: number;
    transformation: number;
  };
  byDifficulty: Record<number, number>;
}

// Submission history item
export interface RewritingSubmissionHistory {
  submission_id: string;
  rewriting_exercise_id: string;
  pattern_id: string;
  pattern_name: string;
  pattern_code: string;
  exercise_type: 'translation' | 'transformation';
  source_sentence: string;
  target_sentence: string;
  user_answer: string;
  is_correct: boolean;
  similarity_score: number;
  xp_earned: number;
  submitted_at: string;
}
