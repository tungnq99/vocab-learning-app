export interface FlashcardData {
    word_id: string;
    text: string;
    ipa?: string;
    audio_url?: string;
    image_url?: string;
    definition?: string;
    example?: string;
    status: 'new' | 'learning' | 'review' | 'mastered';
    next_review_at?: string;
    type: 'new' | 'review'; // Context for the session
}

export type FlashcardState = 'front' | 'back';

export interface SessionStats {
    total: number;
    reviewed: number;
    correct: number;
}

// Quiz Mode Types
export interface QuizQuestion {
    word_id: string;
    question_word: string;
    question_ipa?: string;
    correct_answer: string;
    options: string[];
    image_url?: string;
    audio_url?: string;
}

export interface QuizSessionState {
    questions: QuizQuestion[];
    currentIndex: number;
    score: number;
    userAnswers: (string | null)[];
}

// Word Search Types
export interface SearchFilters {
    difficulty?: number[];
    partOfSpeech?: string[];
}

export interface WordSearchResult {
    word_id: string;
    text: string;
    ipa_pronunciation?: string;
    part_of_speech?: string;
    difficulty_level?: number;
    image_url?: string;
    audio_url?: string;
    definition_text?: string;
    translation_text?: string;
    is_learning: boolean;
    relevance_rank?: number;
}

export interface SearchResponse {
    words: WordSearchResult[];
    total_count: number;
    has_more: boolean;
}

// Learning Lists Types
export interface LearningList {
    list_id: string;
    list_name: string;
    description?: string;
    category?: string;
    is_public: boolean;
    created_by_user_id: string;
    created_by_username?: string;
    word_count: number;
    subscriber_count: number;
    is_subscribed: boolean;
    is_owner: boolean;
    created_at: string;
}

export interface ListWord {
    list_word_id: string;
    word_id: string;
    word_text: string;
    ipa_pronunciation?: string;
    definition_text?: string;
    translation_text?: string;
    image_url?: string;
    added_at: string;
}

export interface CreateListInput {
    list_name: string;
    description?: string;
    category?: string;
    is_public: boolean;
}

export interface UpdateListInput {
    list_name?: string;
    description?: string;
    category?: string;
    is_public?: boolean;
}
