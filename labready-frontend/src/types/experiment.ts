export type ExperimentSummary = {
    id: string;
    title: string;
    course: string;
}

export type Experiment = {
  title: string;
  course: string;
  aim: string;
  equipment: string[];
  safety: string[];
};

export type SetupData = {
  instructions: string;
  meters: { id: string; symbol: string; name: string }[];
  slots: { id: string; label: string }[];
  correct: Record<string, string>;   // slot id -> meter id
  mistakes: Record<string, string>;  // "meter@slot" -> explanation
};

export type ReadingsData = {
  resistance: number;
  minVoltage: number;
  maxVoltage: number;
  step: number;
  minReadings: number;
  noisePercent: number;
  tolerancePercent: number;
  hint: string;
};

export type QuizData = {
  passPercent: number;
  questions: {
    question: string;
    options: string[];
    answer: number;      // position of the right option, starting from 0
    explanation: string;
  }[];
};