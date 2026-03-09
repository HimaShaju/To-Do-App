// Priority levels for tasks
export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
}

// Main Task interface with all required fields
export interface Task {
  id: string;
  title: string;
  description: string;
  dateTimeCreated: string;
  deadline: string;
  priority: Priority;
  completed: boolean;
  userId: string; // For multi-user support with Firebase
}

// Input type for creating a new task
export interface CreateTaskInput {
  title: string;
  description: string;
  priority: Priority;
  deadline: string;
}

// Input type for updating an existing task
export interface UpdateTaskInput {
  id: string;
  title?: string;
  description?: string;
  priority?: Priority;
  completed?: boolean;
  deadline?: string;
}
