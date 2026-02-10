import TaskItem from "./TaskItem";
import type { TaskListProps } from "~/types/taskProps.type";

const TaskList = ({
  tasks,
  allTasks,
  editingId,
  editTitle,
  onEditTitleChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onStateChange,
  onDelete,
  onAddDependency,
  updatingId,
  deletingId,
}: TaskListProps) => {
  if (tasks.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-slate-200 bg-white px-4 py-6 text-sm text-slate-500">
        No tasks in this view yet. Create one to get started.
      </p>
    );
  }

  return (
    <ul className="space-y-3 max-h-105 overflow-y-auto pr-1">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          allTasks={allTasks}
          isEditing={editingId === task.id}
          editTitle={editTitle}
          onEditTitleChange={onEditTitleChange}
          onStartEdit={onStartEdit}
          onSaveEdit={onSaveEdit}
          onCancelEdit={onCancelEdit}
          onStateChange={onStateChange}
          onDelete={onDelete}
          onAddDependency={onAddDependency}
          updatingId={updatingId}
          deletingId={deletingId}
        />
      ))}
    </ul>
  );
};

export default TaskList;
