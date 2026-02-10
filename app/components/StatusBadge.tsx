import type { StatusBadgeProps } from "~/types/statusBadge.type";
import type { TaskState } from "~/types/task.type";
import Dropdown from "./Dropdown";
import { getTaskStateClassName, TASK_STATE_OPTIONS } from "~/utils/taskState";
import { formatTaskState } from "~/utils/taskState";

const StatusBadge = ({
  state,
  onChange,
  disabled,
  allowedStates,
}: StatusBadgeProps) => {
  const badgeClass = `rounded-md px-3 py-1 text-xs font-semibold ${getTaskStateClassName(state)}`;

  if (!onChange || disabled) {
    return (
      <span
        className={badgeClass}
        title={
          disabled ? "Task is blocked; complete dependencies first" : undefined
        }
      >
        {formatTaskState(state)}
      </span>
    );
  }

  const options = allowedStates?.length
    ? TASK_STATE_OPTIONS.filter((o) => allowedStates.includes(o.value))
    : TASK_STATE_OPTIONS;

  return (
    <Dropdown
      options={options}
      value={state}
      onChange={(v) => onChange(v as TaskState)}
      align="right"
      modal
      panelMinWidth="w-40"
      showActive={false}
      trigger={({ open }) => (
        <button type="button" className={badgeClass}>
          {formatTaskState(state)}
        </button>
      )}
    />
  );
};

export default StatusBadge;
