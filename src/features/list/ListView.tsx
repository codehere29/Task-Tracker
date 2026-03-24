import { useMemo, useState } from 'react';
import type { Task, TaskStatus } from '../../models/Task';
import { useBoardStore } from '../../store/useBoardStore';
import type { SortColumn } from '../../store/useBoardStore';
import { applyFilters, PRIORITY_ORDER, getDueDateMeta, getInitials, getAvatarColor, PRIORITY_COLORS } from '../../utils/taskUtils';
import { useVirtualScroll } from '../../utils/useVirtualScroll';

const ROW_HEIGHT = 56;
const CONTAINER_HEIGHT = 600;

const ALL_STATUSES: TaskStatus[] = ['To Do', 'In Progress', 'In Review', 'Done'];

const SORT_ICONS = {
  asc: '↑',
  desc: '↓',
};

const StatusDropdown = ({
  taskId,
  currentStatus,
}: {
  taskId: string;
  currentStatus: TaskStatus;
}) => {
  const { updateTask } = useBoardStore();
  return (
    <select
      value={currentStatus}
      onChange={(e) => updateTask(taskId, { status: e.target.value as TaskStatus })}
      className="text-xs border border-white/[0.08] rounded-md px-2.5 py-1.5 bg-[#121214] text-gray-200
                 focus:outline-none focus:ring-1 focus:ring-[#5E6AD2] cursor-pointer shadow-sm transition-all"
      onClick={(e) => e.stopPropagation()}
    >
      {ALL_STATUSES.map((s) => (
        <option key={s} value={s}>{s}</option>
      ))}
    </select>
  );
};

const SortableHeader = ({
  column,
  label,
}: {
  column: SortColumn;
  label: string;
}) => {
  const { sorting, setSorting } = useBoardStore();
  const isActive = sorting.column === column;

  return (
    <th
      className={`px-6 py-4 text-left text-[11px] font-bold uppercase tracking-widest cursor-pointer
                  select-none transition-colors border-b border-white/[0.02]
                  ${isActive ? 'text-[#8C98F2] bg-white/[0.02]' : 'text-gray-500 hover:text-gray-300 bg-transparent'}`}
      onClick={() => setSorting(column)}
    >
      <span className="flex items-center gap-1">
        {label}
        {isActive ? (
          <span className="text-[#5E6AD2] font-bold">{SORT_ICONS[sorting.direction]}</span>
        ) : (
          <span className="text-white/5">↕</span>
        )}
      </span>
    </th>
  );
};

export const ListView = () => {
  const { tasks, filters, sorting, clearFilters } = useBoardStore();
  const [containerHeight] = useState(CONTAINER_HEIGHT);

  const filtered = useMemo(() => applyFilters(tasks, filters), [tasks, filters]);

  const sorted = useMemo(() => {
    if (!sorting.column) return filtered;
    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sorting.column === 'title') {
        cmp = a.title.localeCompare(b.title);
      } else if (sorting.column === 'priority') {
        cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      } else if (sorting.column === 'dueDate') {
        cmp = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      }
      return sorting.direction === 'asc' ? cmp : -cmp;
    });
  }, [filtered, sorting]);

  const { virtualItems, totalHeight, containerRef, scrollToTop } = useVirtualScroll({
    itemCount: sorted.length,
    itemHeight: ROW_HEIGHT,
    containerHeight,
    overscan: 5,
  });

  const hasFilters =
    filters.status.length > 0 ||
    filters.priority.length > 0 ||
    filters.assignees.length > 0 ||
    filters.dueDateRange.from != null ||
    filters.dueDateRange.to != null;

  return (
    <div className="flex-1 flex flex-col overflow-hidden p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-400">
          Showing <span className="font-semibold text-gray-200">{sorted.length}</span> tasks
        </p>
        {hasFilters && (
          <button
            onClick={() => { clearFilters(); scrollToTop(); }}
            className="text-xs text-rose-500 hover:text-rose-400 font-bold tracking-wide uppercase flex items-center gap-1.5 transition-colors"
          >
            ✕ Clear Filters
          </button>
        )}
      </div>


      <div className="flex-1 glass rounded-2xl overflow-hidden flex flex-col mx-auto max-w-7xl w-full">
        <table className="w-full table-fixed">
          <colgroup>
            <col className="w-[40%]" />
            <col className="w-[12%]" />
            <col className="w-[12%]" />
            <col className="w-[20%]" />
            <col className="w-[16%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-white/[0.05]">
              <SortableHeader column="title" label="Title" />
              <SortableHeader column="priority" label="Priority" />
              <SortableHeader column="dueDate" label="Due Date" />
              <th className="px-6 py-4 text-left text-[11px] font-bold uppercase tracking-widest text-gray-500 bg-transparent border-b border-white/[0.02]">
                Assignee
              </th>
              <th className="px-6 py-4 text-left text-[11px] font-bold uppercase tracking-widest text-gray-500 bg-transparent border-b border-white/[0.02]">
                Status
              </th>
            </tr>
          </thead>
        </table>


        {sorted.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 py-20 opacity-80">
            <div className="w-16 h-16 rounded-full bg-white/[0.03] ring-1 ring-white/10 flex items-center justify-center text-2xl shadow-inner">
              🔍
            </div>
            <p className="text-gray-400 font-medium tracking-wide">No tasks match your filters.</p>
            <button
              onClick={clearFilters}
              className="mt-2 text-sm text-[#8C98F2] hover:text-[#A6B0F2] transition-colors font-medium border border-[#5E6AD2]/30 px-4 py-2 rounded-lg hover:bg-[#5E6AD2]/10"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div
            ref={containerRef}
            className="flex-1 overflow-y-auto"
            style={{ height: containerHeight }}
          >
            <div style={{ height: totalHeight, position: 'relative' }}>
              <table
                className="w-full table-fixed"
                style={{ position: 'absolute', top: 0, left: 0, right: 0 }}
              >
                <colgroup>
                  <col className="w-[40%]" />
                  <col className="w-[12%]" />
                  <col className="w-[12%]" />
                  <col className="w-[20%]" />
                  <col className="w-[16%]" />
                </colgroup>
                <tbody>
                  {virtualItems.map(({ index, offsetTop }) => {
                    const task: Task = sorted[index];
                    const { label, className } = getDueDateMeta(task.dueDate);
                    const initials = getInitials(task.assignee.name);
                    const avatarBg = getAvatarColor(task.assignee.name);

                    return (
                      <tr
                        key={task.id}
                        className="group border-b border-white/[0.02] hover:bg-white/[0.03] transition-colors cursor-default"
                        style={{
                          position: 'absolute',
                          top: offsetTop,
                          left: 0,
                          right: 0,
                          height: ROW_HEIGHT,
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <td className="px-6 flex-[2.5] truncate">
                          <span className="text-[14px] font-medium text-gray-200 truncate tracking-wide group-hover:text-white transition-colors">{task.title}</span>
                        </td>
                        <td className="px-6 flex-[0.75]">
                          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${PRIORITY_COLORS[task.priority]}`}>
                            {task.priority}
                          </span>
                        </td>
                        <td className={`px-6 flex-[0.75] text-xs font-medium ${className}`}>{label}</td>
                        <td className="px-6 flex-1 flex items-center gap-3">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-[#E8E8FD] text-[10px] font-medium flex-shrink-0 ${avatarBg}`}
                          >
                            {initials}
                          </div>
                          <span className="text-[13px] text-gray-300 font-medium truncate group-hover:text-white transition-colors">{task.assignee.name}</span>
                        </td>
                        <td className="px-6 flex-1">
                          <StatusDropdown taskId={task.id} currentStatus={task.status} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
