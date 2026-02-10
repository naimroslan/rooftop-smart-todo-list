import { FunnelSimpleIcon } from "@phosphor-icons/react";
import type { Props, StateFilterValue } from "~/types/stateFilter.type";
import { TASK_STATES, formatTaskState } from "~/utils/taskState";
import Dropdown from "./Dropdown";

const FILTER_OPTIONS: { value: StateFilterValue; label: string }[] = [
  { value: "all", label: "ALL" },
  ...TASK_STATES.map((s) => ({
    value: s as StateFilterValue,
    label: formatTaskState(s),
  })),
];

const StateFilter = ({ value, onChange }: Props) => {
  return (
    <div className="relative mb-4 flex items-center justify-end px-2">
      <Dropdown
        options={FILTER_OPTIONS}
        value={value}
        onChange={(v) => onChange(v as StateFilterValue)}
        align="right"
        panelMinWidth="w-50"
        trigger={({ open }) => (
          <button
            type="button"
            aria-label="Filter tasks"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-transparent text-slate-600 hover:bg-slate-100 focus:outline-none focus:bg-slate-100"
          >
            <FunnelSimpleIcon className="h-5 w-5" weight="bold" />
          </button>
        )}
      />
    </div>
  );
};

export default StateFilter;
