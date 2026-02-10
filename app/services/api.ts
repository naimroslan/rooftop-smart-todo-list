import type { TaskOutRaw } from "~/types/api.type";
import type { Task, TaskState } from "~/types/task.type";
import { BASE_URL } from "~/utils/constants";
import { mapApiTask, taskStateToApi } from "~/utils/apiMapper";

export const fetchJson = async <T>(
  url: string,
  options?: RequestInit,
): Promise<T> => {
  const res = await fetch(url, options);
  if (!res.ok)
    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
};

export const fetchTasks = async (): Promise<Task[]> => {
  const raw = await fetchJson<TaskOutRaw[]>(`${BASE_URL}/tasks`);
  return raw.map(mapApiTask);
};

export const updateTaskState = async (
  taskId: number,
  state: TaskState,
): Promise<Task> => {
  const raw = await fetchJson<TaskOutRaw>(`${BASE_URL}/tasks/${taskId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ state: taskStateToApi(state) }),
  });
  return mapApiTask(raw);
};

export const updateTaskTitle = async (
  taskId: number,
  title: string,
): Promise<Task> => {
  const raw = await fetchJson<TaskOutRaw>(`${BASE_URL}/tasks/${taskId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  return mapApiTask(raw);
};

export const createTask = async (title: string): Promise<Task> => {
  const raw = await fetchJson<TaskOutRaw>(`${BASE_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  return mapApiTask(raw);
};

export const deleteTask = async (taskId: number): Promise<void> => {
  const res = await fetch(`${BASE_URL}/tasks/${taskId}`, { method: "DELETE" });
  if (!res.ok) {
    throw new Error(`Failed to delete task ${taskId}`);
  }
};

export const addTaskDependency = async (
  taskId: number,
  blockerId: number,
): Promise<void> => {
  const res = await fetch(
    `${BASE_URL}/dependencies/${taskId}/blockers/${blockerId}`,
    { method: "POST" },
  );
  if (!res.ok)
    throw new Error(`Failed to add dependency ${blockerId} to task ${taskId}`);
};
