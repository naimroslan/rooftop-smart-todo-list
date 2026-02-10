import { useCallback, useEffect, useState } from "react";
import type { Task, TaskState } from "~/types/task.type";
import {
  createTask as apiCreateTask,
  deleteTask as apiDeleteTask,
  fetchTasks,
  updateTaskState as apiUpdateTaskState,
  updateTaskTitle as apiUpdateTaskTitle,
} from "~/services/api";

export default function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const setApiError = useCallback(
    (fallback: string) => (e: unknown) =>
      setError(e instanceof Error ? e.message : fallback),
    [],
  );

  const reload = useCallback(() => {
    setLoading(true);
    setError(null);
    fetchTasks()
      .then(setTasks)
      .catch(setApiError("Failed to load"))
      .finally(() => setLoading(false));
  }, [setApiError]);

  useEffect(() => {
    reload();
  }, [reload]);

  const handleCreateTask = useCallback(
    (title: string) => {
      if (!title.trim()) return Promise.resolve();
      setIsCreating(true);
      setError(null);
      return apiCreateTask(title.trim())
        .then(() => reload())
        .catch(setApiError("Create failed"))
        .finally(() => setIsCreating(false));
    },
    [reload, setApiError],
  );

  const handleUpdateState = useCallback(
    (taskId: number, state: TaskState) => {
      setUpdatingId(taskId);
      return apiUpdateTaskState(taskId, state)
        .then(() => reload())
        .catch(setApiError("Update failed"))
        .finally(() => setUpdatingId(null));
    },
    [reload, setApiError],
  );

  const handleUpdateTitle = useCallback(
    (taskId: number, title: string) => {
      if (!title.trim()) return Promise.resolve();
      setUpdatingId(taskId);
      return apiUpdateTaskTitle(taskId, title.trim())
        .then(() => reload())
        .catch(setApiError("Update failed"))
        .finally(() => setUpdatingId(null));
    },
    [reload, setApiError],
  );

  const handleDelete = useCallback(
    (taskId: number) => {
      setDeletingId(taskId);
      return apiDeleteTask(taskId)
        .then(() => reload())
        .catch(setApiError("Delete failed"))
        .finally(() => setDeletingId(null));
    },
    [reload, setApiError],
  );

  return {
    tasks,
    loading,
    error,
    setError,
    reload,
    isCreating,
    updatingId,
    deletingId,
    handleCreateTask,
    handleUpdateState,
    handleUpdateTitle,
    handleDelete,
  };
}
