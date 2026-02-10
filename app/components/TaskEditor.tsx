import { CheckIcon } from "@phosphor-icons/react";
import type { Props } from "~/types/taskEditor.type";

const TaskEditor = ({ value, onChange, onSubmit, disabled = false }: Props) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="mb-0 flex items-center gap-3"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type new task here..."
        className="min-w-0 w-full rounded-full border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none "
      />
      <button
        type="submit"
        disabled={!value.trim() || disabled}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Add task"
      >
        <CheckIcon />
      </button>
    </form>
  );
};

export default TaskEditor;
