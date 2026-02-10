import type { TaskState } from "./task.type";

export type StateFilterValue = TaskState | "all";

export type Props = {
  value: StateFilterValue;
  onChange: (value: StateFilterValue) => void;
};
