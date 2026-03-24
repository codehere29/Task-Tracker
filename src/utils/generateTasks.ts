import type { Task, TaskStatus, TaskPriority, Assignee } from '../models/Task';

const STATUSES: TaskStatus[] = ['To Do', 'In Progress', 'In Review', 'Done'];

const FIRST_NAMES = [
  'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Oliver', 'Isabella', 'William',
  'Sophia', 'Elijah', 'Mia', 'James', 'Charlotte', 'Benjamin', 'Amelia', 'Lucas'
];

const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson'
];

const ACTIONS = ['Design', 'Implement', 'Refactor', 'Test', 'Review', 'Optimize', 'Update', 'Fix'];
const SUBJECTS = ['Login System', 'API Endpoints', 'Database Schema', 'Payment Gateway', 'User Dashboard', 'Authentication Flow', 'Notification Service', 'Landing Page', 'Docker Containers', 'CI/CD Pipeline'];

const randomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const generateName = () => `${randomItem(FIRST_NAMES)} ${randomItem(LAST_NAMES)}`;

const generateTitle = () => `${randomItem(ACTIONS)} ${randomItem(SUBJECTS)} - Part ${Math.floor(Math.random() * 10) + 1}`;

const generateAssignee = (): Assignee => {
  const name = generateName();
  return {
    id: `user-${Math.random().toString(36).substr(2, 9)}`,
    name,
  };
};

export const generateTasks = (count: number = 500): Task[] => {
  const tasks: Task[] = [];
  const now = new Date();

  // We want to reuse some assignees to simulate a real team
  const team: Assignee[] = Array.from({ length: 15 }, generateAssignee);

  for (let i = 0; i < count; i++) {
    // Generate dates
    // Some tasks overdue: due date in the past
    // Some tasks far in future
    const daysOffset = Math.floor(Math.random() * 60) - 15; // -15 to +45 days from today
    const dueDate = new Date(now);
    dueDate.setDate(dueDate.getDate() + daysOffset);

    // 20% chance of no start date
    let startDate: string | undefined;
    if (Math.random() > 0.2) {
      const start = new Date(dueDate);
      // tasks take 1-14 days
      start.setDate(start.getDate() - (Math.floor(Math.random() * 14) + 1));
      startDate = start.toISOString();
    }

    // Assignees should come from the team pool
    const assignee = randomItem(team);

    // Some correlation: Done tasks shouldn't usually be overdue without being Done, but we don't need perfect logic
    // We just want a realistic spread.
    const status = randomItem(STATUSES);
    
    // Slight bias towards Medium/Low
    const priorityRand = Math.random();
    let priority: TaskPriority;
    if (priorityRand < 0.1) priority = 'Critical';
    else if (priorityRand < 0.3) priority = 'High';
    else if (priorityRand < 0.6) priority = 'Medium';
    else priority = 'Low';

    tasks.push({
      id: `task-${i + 1}-${Math.random().toString(36).substr(2, 6)}`,
      title: generateTitle(),
      status,
      priority,
      assignee,
      startDate,
      dueDate: dueDate.toISOString(),
    });
  }

  return tasks;
};
