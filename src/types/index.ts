export interface GradingResult {
  overall: number;
  uniqueness: number;
  hook: number;
  voice: number;
  flow: number;
  authenticity: number;
  conciseness: number;
  improvementSuggestion: string;
  detailedFeedback: {
    themeAnalysis: string;
    studentImpression: string;
    admissionsStrength: string;
    specificScores: Array<{
      category: string;
      score: number;
      feedback: string;
    }>;
    examples: string[];
    questions: string[];
  };
}

export interface ApiResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}