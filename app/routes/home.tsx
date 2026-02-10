import { useState } from "react";
import type React from "react";
import type { Route } from "./+types/home";
import type { Task, TaskState } from "~/types/task.type";
import useTasks from "~/hooks/useTasks";
import StateFilter from "~/components/StateFilter";
import TaskEditor from "~/components/TaskEditor";
import TaskList from "~/components/TaskList";
import Toast from "~/components/Toast";
import { wouldCreateCycle } from "~/utils/taskState";
import { addTaskDependency } from "~/services/api";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Smart To-do List" },
    {
      name: "description",
      content: "– by Rooftop",
    },
  ];
}

const Home = () => {
  const {
    tasks,
    loading,
    error,
    setError,
    reload,
    isCreating,
    updatingId,
    deletingId,
    handleCreateTask: createTaskMutation,
    handleUpdateState,
    handleUpdateTitle,
    handleDelete,
  } = useTasks();

  const [stateFilter, setStateFilter] = useState<TaskState | "all">("all");
  const [newTitle, setNewTitle] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const handleCreateTask = () => {
    const title = newTitle.trim();
    if (!title) return;
    createTaskMutation(title).then(() => setNewTitle(""));
  };

  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
  };

  const saveEdit = (taskId: number) => {
    const title = editTitle.trim();
    if (!title) return;
    handleUpdateTitle(taskId, title).then(() => {
      cancelEdit();
    });
  };

  const handleStateChange = (task: Task, newState: TaskState) => {
    handleUpdateState(task.id, newState);
  };

  const handleAddDependency = async (taskId: number, blockerId: number) => {
    if (wouldCreateCycle(tasks, taskId, blockerId)) {
      setError("Adding this dependency would create a cycle.");
      return;
    }
    try {
      await addTaskDependency(taskId, blockerId);
      await reload();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to add dependency.",
      );
    }
  };

  const filtered =
    stateFilter === "all"
      ? tasks
      : tasks.filter((t) => t.state === stateFilter);

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">
      <header className="border-b border-slate-200 px-6 py-4">
        <div className="w-full max-w-3xl">
          <h1 className="text-lg font-semibold text-slate-500 uppercase tracking-widest">
            Smart To-Do List
          </h1>
        </div>
      </header>

      <section className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-3xl space-y-6">
          <StateFilter value={stateFilter} onChange={setStateFilter} />

          {loading ? (
            <p className="text-sm text-slate-500">Loading tasks…</p>
          ) : (
            <TaskList
              tasks={filtered}
              allTasks={tasks}
              editingId={editingId}
              editTitle={editTitle}
              onEditTitleChange={setEditTitle}
              onStartEdit={startEdit}
              onSaveEdit={saveEdit}
              onCancelEdit={cancelEdit}
              onStateChange={handleStateChange}
              onDelete={handleDelete}
              onAddDependency={handleAddDependency}
              updatingId={updatingId}
              deletingId={deletingId}
            />
          )}
        </div>
      </section>

      <footer className="sticky bottom-0 bg-slate-50/90 backdrop-blur px-6 py-4">
        <div className="mx-auto w-full max-w-3xl">
          <TaskEditor
            value={newTitle}
            onChange={setNewTitle}
            onSubmit={handleCreateTask}
            disabled={isCreating}
          />
        </div>
      </footer>

      <Toast message={error ?? ""} onClose={() => setError(null)} />
    </main>
  );
};

export default Home;
