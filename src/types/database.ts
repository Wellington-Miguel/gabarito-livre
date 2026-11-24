export type QuestionType =
  | "multiple_choice_5"
  | "multiple_choice_4"
  | "certo_errado";

export type ExamLevel = "Superior" | "Médio" | "Fundamental";

export type DisciplineModule =
  | "Conhecimentos Básicos"
  | "Conhecimentos Específicos";

export type AlternativesMap = Record<string, string | null | undefined>;

export interface ExamRow {
  exam_id: string;
  banca: string;
  concurso_slug: string;
  concurso_title: string;
  cargo_slug: string;
  cargo_title: string;
  year: number;
  uf: string;
  level: ExamLevel | string;
  exam_type: string;
  question_type: QuestionType | string;
  total_questions: number;
}

export interface QuestionRow {
  question_hash: string;
  banca: string;
  discipline: string;
  module: DisciplineModule | string;
  question_type: QuestionType | string;
  base_text: string | null;
  statement: string;
  alternatives: AlternativesMap;
  answer: string;
  annulled: boolean;
  has_image: boolean;
  image_url: string | null;
}

export interface ExamQuestionRow {
  exam_id: string;
  question_number: number;
  question_hash: string;
  discipline: string;
  module: DisciplineModule | string;
  answer: string;
  annulled: boolean;
  page_number: number;
}

export interface UserAnswerRow {
  user_id: string;
  question_hash: string;
  exam_id: string | null;
  selected_option: string;
  is_correct: boolean;
  attempts: number;
  correct_count: number;
  answered_at: string;
}

export interface ExamQuestionWithDetails extends ExamQuestionRow {
  questions: QuestionRow | null;
}

export interface QuestionExamAppearance {
  exam_id: string;
  question_number: number;
  exams: Pick<
    ExamRow,
    "concurso_title" | "cargo_title" | "year" | "uf" | "level"
  > | null;
}

export interface QuestionWithContext extends QuestionRow {
  exam_questions?: QuestionExamAppearance[];
}

export type StudentQuestionStatus =
  | "all"
  | "unanswered"
  | "answered"
  | "correct"
  | "wrong";

export interface QuestionFilters {
  banca: string;
  discipline: string;
  module: string;
  year: string;
  uf: string;
  level: string;
  cargoQuery: string;
  keyword: string;
  status: StudentQuestionStatus;
  hideAnnulled: boolean;
  onlyWithImage: boolean;
  questionType: string;
}

export interface ExamFilters {
  banca: string;
  year: string;
  uf: string;
  level: string;
  questionType: string;
  search: string;
}

export interface AnswerRecord {
  question_hash: string;
  exam_id: string | null;
  selected_option: string;
  is_correct: boolean;
  attempts: number;
  correct_count: number;
  answered_at: string;
  discipline?: string;
  module?: string;
  synced?: boolean;
}

export interface SubmitAnswerInput {
  question_hash: string;
  selected_option: string;
  is_correct: boolean;
  exam_id?: string | null;
  discipline?: string;
  module?: string;
}

export interface Database {
  public: {
    Tables: {
      exams: {
        Row: ExamRow;
        Insert: ExamRow;
        Update: Partial<ExamRow>;
        Relationships: [];
      };
      questions: {
        Row: QuestionRow;
        Insert: QuestionRow;
        Update: Partial<QuestionRow>;
        Relationships: [];
      };
      exam_questions: {
        Row: ExamQuestionRow;
        Insert: ExamQuestionRow;
        Update: Partial<ExamQuestionRow>;
        Relationships: [
          {
            foreignKeyName: "exam_questions_exam_id_fkey";
            columns: ["exam_id"];
            isOneToOne: false;
            referencedRelation: "exams";
            referencedColumns: ["exam_id"];
          },
          {
            foreignKeyName: "exam_questions_question_hash_fkey";
            columns: ["question_hash"];
            isOneToOne: false;
            referencedRelation: "questions";
            referencedColumns: ["question_hash"];
          }
        ];
      };
      user_answers: {
        Row: UserAnswerRow;
        Insert: Omit<UserAnswerRow, "attempts" | "correct_count" | "answered_at"> & {
          attempts?: number;
          correct_count?: number;
          answered_at?: string;
        };
        Update: Partial<UserAnswerRow>;
        Relationships: [
          {
            foreignKeyName: "user_answers_question_hash_fkey";
            columns: ["question_hash"];
            isOneToOne: false;
            referencedRelation: "questions";
            referencedColumns: ["question_hash"];
          }
        ];
      };
    };
    Views: Record<string, never>;
    Functions: {
      submit_answer: {
        Args: {
          p_question_hash: string;
          p_selected_option: string;
          p_is_correct: boolean;
          p_exam_id?: string | null;
        };
        Returns: UserAnswerRow;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
