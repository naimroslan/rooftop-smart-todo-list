export type TaskState = "todo" | "in_progress" | "done" | "blocked";

export const allStates: TaskState[] = [
  "todo",
  "in_progress",
  "blocked",
  "done",
];

export type Task = {
  id: number;
  title: string;
  state: TaskState;
  dependencies: number[];
};
