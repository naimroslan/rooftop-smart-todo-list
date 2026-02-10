import type { ApiState, TaskOutRaw } from "~/types/api.type";
import type { Task, TaskState } from "~/types/task.type";

const TASK_STATE_TO_API: Record<TaskState, ApiState> = {
  todo: "TODO",
  in_progress: "IN_PROGRESS",
  blocked: "BLOCKED",
  done: "DONE",
};

const API_TO_TASK_STATE: Record<string, TaskState> = {
  BACKLOG: "blocked",
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  BLOCKED: "blocked",
  DONE: "done",
};

/** Convert internal TaskState to API representation */
export const taskStateToApi = (state: TaskState): ApiState =>
  TASK_STATE_TO_API[state];

/** Convert API state string to internal TaskState */
export const apiStateToTask = (apiState: string): TaskState =>
  API_TO_TASK_STATE[apiState] ?? "blocked";

/** Map raw API task output to internal Task object */
export const mapApiTask = (raw: TaskOutRaw): Task => ({
  id: raw.id,
  title: raw.title,
  state: apiStateToTask(raw.state),
  dependencies: raw.blockers ?? [],
});
