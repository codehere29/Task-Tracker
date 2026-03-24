import type { Task, TaskPriority } from '../models/Task';

export const PRIORITY_ORDER: Record<TaskPriority, number> = {
  Critical: 0,
  High: 1,
  Medium: 2,
  Low: 3,
};

export const PRIORITY_COLORS: Record<TaskPriority, string> = {
  Critical: 'bg-rose-500/10 text-rose-400 border border-rose-500/20',
  High:     'bg-orange-500/10 text-orange-400 border border-orange-500/20',
  Medium:   'bg-amber-500/10 text-amber-400 border border-amber-500/20',
  Low:      'bg-slate-500/10 text-slate-400 border border-slate-500/20',
};

export const PRIORITY_BAR_COLORS: Record<TaskPriority, string> = {
  Critical: 'bg-rose-500',
  High:     'bg-orange-400',
  Medium:   'bg-yellow-400',
  Low:      'bg-sky-400',
};

export const getInitials = (name: string): string =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

const AVATAR_COLORS = [
  'bg-violet-500', 'bg-blue-500', 'bg-emerald-500',
  'bg-amber-500', 'bg-rose-500', 'bg-cyan-500',
  'bg-fuchsia-500', 'bg-teal-500',
];

export const getAvatarColor = (name: string): string => {
  const hash = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
};

export const getDueDateMeta = (
  dueDateISO: string
): { label: string; className: string } => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const due = new Date(dueDateISO);
  due.setHours(0, 0, 0, 0);

  const diffMs = due.getTime() - today.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return { label: 'Due Today', className: 'text-[#E5C07B] font-medium' };
  }
  if (diffDays < 0) {
    const abs = Math.abs(diffDays);
    if (abs > 7) {
      return { label: `${abs} days overdue`, className: 'text-[#E06C75] font-medium' };
    }
    return { label: `${abs}d overdue`, className: 'text-[#E06C75]/90' };
  }
  return {
    label: due.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    className: 'text-secondary',
  };
};

export const applyFilters = (tasks: Task[], filters: {
  status: string[];
  priority: string[];
  assignees: string[];
  dueDateRange: { from?: string; to?: string };
}): Task[] => {
  return tasks.filter((task) => {
    if (filters.status.length > 0 && !filters.status.includes(task.status)) return false;
    if (filters.priority.length > 0 && !filters.priority.includes(task.priority)) return false;
    if (filters.assignees.length > 0 && !filters.assignees.includes(task.assignee.id)) return false;
    if (filters.dueDateRange.from) {
      if (new Date(task.dueDate) < new Date(filters.dueDateRange.from)) return false;
    }
    if (filters.dueDateRange.to) {
      if (new Date(task.dueDate) > new Date(filters.dueDateRange.to)) return false;
    }
    return true;
  });
};
