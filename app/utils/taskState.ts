import type { Task, TaskState } from "~/types/task.type";

export const TASK_STATES: TaskState[] = [
  "todo",
  "in_progress",
  "blocked",
  "done",
];

export const ACTIONABLE_STATES: TaskState[] = ["todo", "in_progress", "done"];

export const formatTaskState = (state: TaskState): string => {
  return state.replace("_", " ").toUpperCase();
};

export const getTaskStateClassName = (state: TaskState): string => {
  switch (state) {
    case "todo":
      return "bg-blue-100 text-blue-800";
    case "in_progress":
      return "bg-amber-100 text-amber-800";
    case "blocked":
      return "bg-red-100 text-red-800";
    case "done":
      return "bg-green-100 text-green-800";
    default:
      return "bg-slate-200 text-slate-700";
  }
};

export const TASK_STATE_OPTIONS = TASK_STATES.map((state) => ({
  value: state,
  label: formatTaskState(state),
}));

export const isTaskActionable = (tasks: Task[], task: Task): boolean => {
  const deps = task.dependencies ?? [];
  if (deps.length === 0) {
    return true;
  }

  const byId = new Map(tasks.map((t) => [t.id, t]));
  return deps.every((id) => byId.get(id)?.state === "done");
};

export const canUserChangeState = (
  tasks: Task[],
  task: Task,
  newState: TaskState,
): boolean => {
  if (!ACTIONABLE_STATES.includes(newState)) {
    return false;
  }
  if (task.state === "blocked") {
    return false;
  }
  return isTaskActionable(tasks, task);
};

export const wouldCreateCycle = (
  tasks: Task[],
  taskId: number,
  blockerId: number,
): boolean => {
  const byId = new Map(tasks.map((t) => [t.id, t]));
  const visited = new Set<number>();

  function walk(id: number): boolean {
    if (id === taskId) {
      return true;
    }
    if (visited.has(id)) {
      return false;
    }
    visited.add(id);
    const task = byId.get(id);
    if (!task?.dependencies?.length) {
      return false;
    }
    for (const depId of task.dependencies) {
      if (walk(depId)) {
        return true;
      }
    }
    return false;
  }

  return walk(blockerId);
};
