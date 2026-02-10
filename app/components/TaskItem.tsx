import { useEffect, useMemo, useState } from "react";
import type { TaskState } from "~/types/task.type";
import type { TaskItemProps } from "~/types/taskProps.type";
import { ACTIONABLE_STATES, isTaskActionable } from "~/utils/taskState";
import StatusBadge from "./StatusBadge";
import Dropdown from "./Dropdown";
import { CaretDownIcon, CheckIcon, TrashIcon } from "@phosphor-icons/react";

const TaskItem = ({
  task,
  allTasks,
  isEditing,
  editTitle,
  onEditTitleChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onAddDependency,
  onStateChange,
  onDelete,
  deletingId,
}: TaskItemProps) => {
  const canChangeState =
    task.state !== "blocked" && isTaskActionable(allTasks, task);
  const dependencies = task.dependencies ?? [];
  const [localDeps, setLocalDeps] = useState<number[]>(dependencies);

  const availableDeps = useMemo(
    () => allTasks.filter((t) => t.id !== task.id && !localDeps.includes(t.id)),
    [allTasks, task.id, localDeps],
  );

  const [selectedDep, setSelectedDep] = useState<number | null>(
    availableDeps[0]?.id ?? null,
  );
  const [isExpanded, setIsExpanded] = useState(false);

  // Sync from props when task's dependency list actually changes (by value, not reference).
  // Using a stable key avoids infinite loop when parent passes new array refs every render.
  const depsKey = `${task.id}-${dependencies.join(",")}`;
  useEffect(() => {
    setLocalDeps(dependencies);
  }, [depsKey]); // eslint-disable-line react-hooks/exhaustive-deps -- depsKey is intentional; dependencies read inside

  useEffect(() => {
    if (selectedDep === null && availableDeps.length > 0) {
      setSelectedDep(availableDeps[0].id);
    }
  }, [availableDeps, selectedDep]);

  const addDependency = async () => {
    if (selectedDep == null || localDeps.includes(selectedDep)) return;

    setLocalDeps((prev) => [...prev, selectedDep]); // optimistic UI
    onAddDependency(task.id, selectedDep);
  };

  return (
    <li className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
      <div className="flex items-center gap-2">
        <div className="flex flex-1 min-w-0 items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            {isEditing ? (
              <input
                type="text"
                value={editTitle}
                onChange={(e) => onEditTitleChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onSaveEdit(task.id);
                  if (e.key === "Escape") onCancelEdit();
                }}
                onBlur={() => {
                  if (editTitle.trim() && editTitle !== task.title) {
                    onSaveEdit(task.id);
                  } else {
                    onCancelEdit();
                  }
                }}
                autoFocus
                className="w-full rounded-lg border border-slate-200 px-2 py-1 text-sm
                           text-slate-900 focus:outline-none focus:ring-2 focus:ring-black"
              />
            ) : (
              <button
                type="button"
                onClick={() => onStartEdit(task)}
                className="text-left font-medium text-slate-900 hover:text-slate-700"
              >
                {task.title}
              </button>
            )}

            {!isExpanded && (
              <p className="mt-1 text-xs text-slate-500">
                {localDeps.length === 0
                  ? "0 dependencies"
                  : `Dependencies: ${localDeps
                      .map(
                        (id) =>
                          allTasks.find((t) => t.id === id)?.title ??
                          `Task #${id}`,
                      )
                      .join(", ")}`}
              </p>
            )}
          </div>

          <StatusBadge
            state={task.state}
            onChange={
              canChangeState
                ? (newState) => onStateChange(task, newState)
                : undefined
            }
            disabled={!canChangeState}
            allowedStates={canChangeState ? ACTIONABLE_STATES : undefined}
          />
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            disabled={deletingId === task.id}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-red-600 disabled:opacity-50"
            aria-label="Delete task"
          >
            <TrashIcon size={18} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded((e) => !e)}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded text-slate-500 hover:bg-slate-100 hover:text-slate-700"
          aria-expanded={isExpanded}
          aria-label={isExpanded ? "Collapse" : "Expand"}
        >
          <CaretDownIcon size={18} weight="bold" />
        </button>
      </div>

      {isExpanded && (
        <div className="mt-3 space-y-3 border-t border-slate-100 pt-3">
          {/* Current dependencies — updates right after adding */}
          <div>
            <p className="text-xs font-medium text-slate-600 mb-1.5">
              Dependencies:
            </p>
            <p className="text-sm text-slate-900">
              {localDeps.length === 0
                ? "None yet. Add one below."
                : localDeps
                    .map(
                      (id) =>
                        allTasks.find((t) => t.id === id)?.title ??
                        `Task #${id}`,
                    )
                    .join(", ")}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="shrink-0 text-xs font-medium text-slate-600">
              Add:
            </span>
            <div className="min-w-0 flex-1">
              <Dropdown
                options={availableDeps.map((t) => ({
                  value: t.id,
                  label: t.title,
                }))}
                value={selectedDep}
                onChange={(id) => setSelectedDep(id as number)}
                placeholder="Select a task…"
                align="left"
                modal
                showActive={false}
                triggerClassName="min-w-0 w-full rounded-full border border-slate-300 bg-white pl-3 pr-10 py-1.5 text-left text-sm text-slate-900"
              />
            </div>
            <button
              type="button"
              onClick={addDependency}
              disabled={selectedDep === null}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Add dependency"
            >
              <CheckIcon size={18} weight="bold" />
            </button>
          </div>
        </div>
      )}
    </li>
  );
};

export default TaskItem;
