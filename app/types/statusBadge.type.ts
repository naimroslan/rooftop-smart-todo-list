import type { TaskState } from "./task.type";

export type StatusBadgeProps = {
  state: TaskState;
  onChange?: (newState: TaskState) => void;
  /** When true, badge is read-only (e.g. task is blocked). */
  disabled?: boolean;
  /** When provided, only these states are shown in the dropdown (e.g. actionable only). */
  allowedStates?: TaskState[];
};
