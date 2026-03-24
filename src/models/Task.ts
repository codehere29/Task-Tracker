export type TaskStatus = 'To Do' | 'In Progress' | 'In Review' | 'Done';
export type TaskPriority = 'Critical' | 'High' | 'Medium' | 'Low';

export interface Assignee {
  id: string;
  name: string;
  avatar?: string; // We'll just generate initials from the name
}

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: Assignee;
  startDate?: string; // ISO date string
  dueDate: string;    // ISO date string
}
