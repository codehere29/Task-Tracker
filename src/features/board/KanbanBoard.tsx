import { useMemo } from 'react';
import type { TaskStatus } from '../../models/Task';
import { useBoardStore } from '../../store/useBoardStore';
import { applyFilters } from '../../utils/taskUtils';
import { KanbanColumn } from './KanbanColumn';
import { DragProvider } from './DragProvider';

const COLUMN_ORDER: TaskStatus[] = ['To Do', 'In Progress', 'In Review', 'Done'];

export const KanbanBoard = () => {
  const { tasks, filters } = useBoardStore();

  const filteredTasks = useMemo(() => applyFilters(tasks, filters), [tasks, filters]);

  const tasksByStatus = useMemo(() => {
    const grouped: Record<TaskStatus, typeof filteredTasks> = {
      'To Do': [], 'In Progress': [], 'In Review': [], 'Done': [],
    };
    for (const task of filteredTasks) {
      grouped[task.status].push(task);
    }
    return grouped;
  }, [filteredTasks]);

  return (
    <DragProvider>
      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex gap-4 p-6 h-full">
          {COLUMN_ORDER.map((status) => (
            <KanbanColumn key={status} status={status} tasks={tasksByStatus[status]} />
          ))}
        </div>
      </div>
    </DragProvider>
  );
};
