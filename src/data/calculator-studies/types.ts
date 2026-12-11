export type Experiment = {key: string; values: string[]};
export type Study = {
  question: string;
  answer: string;
  context?: string;
  experiments: [Experiment, Experiment];
  connections: string[];
};
