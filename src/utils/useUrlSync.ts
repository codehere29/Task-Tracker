import { useEffect } from 'react';
import { useBoardStore } from '../store/useBoardStore';
import type { TaskStatus, TaskPriority } from '../models/Task';

export const useUrlSync = () => {
  const { filters, setFilters } = useBoardStore();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const status = params.get('status')?.split(',').filter(Boolean) as TaskStatus[] ?? [];
    const priority = params.get('priority')?.split(',').filter(Boolean) as TaskPriority[] ?? [];
    const assignees = params.get('assignees')?.split(',').filter(Boolean) ?? [];
    const from = params.get('from') ?? undefined;
    const to = params.get('to') ?? undefined;

    if (status.length || priority.length || assignees.length || from || to) {
      setFilters({ status, priority, assignees, dueDateRange: { from, to } });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.status.length) params.set('status', filters.status.join(','));
    if (filters.priority.length) params.set('priority', filters.priority.join(','));
    if (filters.assignees.length) params.set('assignees', filters.assignees.join(','));
    if (filters.dueDateRange.from) params.set('from', filters.dueDateRange.from);
    if (filters.dueDateRange.to) params.set('to', filters.dueDateRange.to);

    const newUrl = params.toString()
      ? `${window.location.pathname}?${params.toString()}`
      : window.location.pathname;

    window.history.replaceState(null, '', newUrl);
  }, [filters]);
};
