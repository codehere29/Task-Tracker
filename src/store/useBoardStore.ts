import { create } from 'zustand';
import type { Task, TaskPriority, TaskStatus } from '../models/Task';
import { generateTasks } from '../utils/generateTasks';

export type ViewType = 'Kanban' | 'List' | 'Timeline';

export interface FilterState {
  status: TaskStatus[];
  priority: TaskPriority[];
  assignees: string[];
  dueDateRange: {
    from?: string;
    to?: string;
  };
}

export type SortColumn = 'title' | 'priority' | 'dueDate';
export type SortDirection = 'asc' | 'desc';

export interface SortState {
  column: SortColumn | null;
  direction: SortDirection;
}

interface BoardState {
  tasks: Task[];
  activeView: ViewType;
  filters: FilterState;
  sorting: SortState;
  
  setTasks: (tasks: Task[]) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  moveTask: (id: string, newStatus: TaskStatus) => void;
  setActiveView: (view: ViewType) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  clearFilters: () => void;
  setSorting: (column: SortColumn) => void;
}

const initialFilters: FilterState = {
  status: [],
  priority: [],
  assignees: [],
  dueDateRange: {},
};

const initialSorting: SortState = {
  column: null,
  direction: 'asc',
};

const initialTasks = generateTasks(500);

export const useBoardStore = create<BoardState>((set) => ({
  tasks: initialTasks,
  activeView: 'Kanban',
  filters: initialFilters,
  sorting: initialSorting,

  setTasks: (tasks) => set({ tasks }),
  
  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map((task) => 
      task.id === id ? { ...task, ...updates } : task
    )
  })),

  moveTask: (id, newStatus) => set((state) => ({
    tasks: state.tasks.map((task) =>
      task.id === id ? { ...task, status: newStatus } : task
    )
  })),

  setActiveView: (activeView) => set({ activeView }),

  setFilters: (newFilters) => set((state) => ({
    filters: { ...state.filters, ...newFilters }
  })),

  clearFilters: () => set({ filters: initialFilters }),

  setSorting: (column) => set((state) => {
    if (state.sorting.column === column) {
      return {
        sorting: {
          column,
          direction: state.sorting.direction === 'asc' ? 'desc' : 'asc'
        }
      };
    }
    return {
      sorting: { column, direction: 'asc' }
    };
  }),
}));
