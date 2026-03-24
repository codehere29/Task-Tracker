import React from 'react';
import { useBoardStore } from '../store/useBoardStore';
import type { TaskStatus, TaskPriority } from '../models/Task';

const STATUSES: TaskStatus[] = ['To Do', 'In Progress', 'In Review', 'Done'];
const PRIORITIES: TaskPriority[] = ['Critical', 'High', 'Medium', 'Low'];

const PRIORITY_DOT: Record<TaskPriority, string> = {
  Critical: 'bg-[#E06C75]',
  High: 'bg-[#D19A66]',
  Medium: 'bg-[#E5C07B]',
  Low: 'bg-[#9CA3AF]',
};

const MultiSelect = <T extends string>({
  label,
  options,
  selected,
  onChange,
  renderOption,
}: {
  label: string;
  options: T[];
  selected: T[];
  onChange: (next: T[]) => void;
  renderOption?: (opt: T) => React.ReactNode;
}) => {
  const toggle = (opt: T) => {
    if (selected.includes(opt)) {
      onChange(selected.filter((s) => s !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
        {label}
      </span>
      {options.map((opt) => {
        const active = selected.includes(opt);
        return (
          <button
            key={opt}
            onClick={() => toggle(opt)}
            className={`text-[12px] px-3.5 py-1.5 rounded-lg border transition-all duration-300 font-bold tracking-wide
              ${active
                ? 'bg-[#18181A] text-white border-[#2D5CFE]/40 shadow-[0_0_12px_rgba(45,92,254,0.2)] ring-1 ring-[#2D5CFE]/30'
                : 'bg-transparent text-gray-500 border-transparent hover:text-gray-300 hover:bg-white/[0.04]'
              }`}
          >
            {renderOption ? renderOption(opt) : opt}
          </button>
        );
      })}
    </div>
  );
};

export const FilterBar = () => {
  const { filters, setFilters, clearFilters } = useBoardStore();

  const hasFilters =
    filters.status.length > 0 ||
    filters.priority.length > 0 ||
    filters.assignees.length > 0 ||
    filters.dueDateRange.from != null ||
    filters.dueDateRange.to != null;


  return (
    <div className="glass !border-x-0 !border-t-0 px-6 py-4 flex flex-wrap items-center gap-6 z-10 relative">
      <MultiSelect
        label="Status"
        options={STATUSES}
        selected={filters.status}
        onChange={(status) => setFilters({ status })}
      />

      <div className="w-px h-4 bg-white/10 hidden sm:block" />

      <MultiSelect
        label="Priority"
        options={PRIORITIES}
        selected={filters.priority}
        onChange={(priority) => setFilters({ priority })}
        renderOption={(p) => (
          <span className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${PRIORITY_DOT[p as TaskPriority]}`} />
            {p}
          </span>
        )}
      />

      <div className="w-px h-4 bg-white/10 hidden sm:block" />

      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Due:</span>
        <input
          type="date"
          value={filters.dueDateRange.from?.slice(0, 10) ?? ''}
          onChange={(e) =>
            setFilters({ dueDateRange: { ...filters.dueDateRange, from: e.target.value || undefined } })
          }
           className="text-xs border border-white/[0.08] bg-[#18191B] rounded-md px-2 py-1.5 text-gray-300 focus:outline-none focus:border-[#5E6AD2] transition-colors"
        />
        <span className="text-secondary text-xs">→</span>
        <input
          type="date"
          value={filters.dueDateRange.to?.slice(0, 10) ?? ''}
          onChange={(e) =>
            setFilters({ dueDateRange: { ...filters.dueDateRange, to: e.target.value || undefined } })
          }
          className="text-xs border border-white/[0.08] bg-[#18191B] rounded-md px-2 py-1.5 text-gray-300 focus:outline-none focus:border-[#5E6AD2] transition-colors"
        />
      </div>

      {hasFilters && (
        <button
          onClick={clearFilters}
          className="ml-auto text-xs text-secondary hover:text-gray-200 font-medium flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-white/[0.04] transition-colors"
        >
          Clear filters
        </button>
      )}
    </div>
  );
};
