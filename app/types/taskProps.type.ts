import type { Task, TaskState } from "./task.type";

interface EditingProps {
  editTitle: string;
  onEditTitleChange: (value: string) => void;
  onStartEdit: (task: Task) => void;
  onSaveEdit: (taskId: number) => void;
  onCancelEdit: () => void;
}

interface MutationHandlers {
  onStateChange: (task: Task, state: TaskState) => void;
  onDelete: (taskId: number) => void;
  updatingId: number | null;
  deletingId: number | null;
}

export interface TaskItemProps extends EditingProps, MutationHandlers {
  task: Task;
  allTasks: Task[];
  isEditing: boolean;
  onAddDependency: (taskId: number, blockedId: number) => void;
}

export interface TaskListProps extends EditingProps, MutationHandlers {
  tasks: Task[];
  allTasks: Task[];
  editingId: number | null;
  onAddDependency: (taskId: number, blockedId: number) => void;
}
