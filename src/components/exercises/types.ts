export interface ExerciseResult {
  correct: boolean;
  /** Per item goed/fout (voor woorden verbinden). */
  itemResults?: Record<string, boolean>;
  /** Getoond in de feedbackbalk. */
  message?: string;
  correctAnswer?: string;
  /** Mag de gebruiker aangeven dat het toch goed was? */
  allowOverride?: boolean;
  /** Kleine fout (accent/typfout) – minder XP. */
  partial?: boolean;
}

export interface ExerciseProps<Q> {
  question: Q;
  /** Wordt precies één keer aangeroepen zodra het antwoord gecontroleerd is. */
  onResult: (r: ExerciseResult) => void;
  done: boolean;
}
