import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {Task, CreateTaskInput, UpdateTaskInput} from '../models/Task';
import moment from 'moment';

// Redux state interface for tasks
export interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
};

// Task slice with all CRUD operations
const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    // Add a new task
    addTask: (
      state,
      action: PayloadAction<CreateTaskInput & {userId: string}>,
    ) => {
      const newTask: Task = {
        id: Date.now().toString(), // Generate unique ID
        title: action.payload.title,
        description: action.payload.description,
        priority: action.payload.priority,
        deadline: action.payload.deadline,
        completed: false,
        dateTimeCreated: moment().toISOString(),
        userId: action.payload.userId,
      };
      state.tasks.push(newTask);
    },

    // Delete a task by ID
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
    },

    // Toggle task completion status
    toggleComplete: (state, action: PayloadAction<string>) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
    },

    // Update task fields
    updateTask: (state, action: PayloadAction<UpdateTaskInput>) => {
      const index = state.tasks.findIndex(
        task => task.id === action.payload.id,
      );
      if (index !== -1) {
        state.tasks[index] = {
          ...state.tasks[index],
          ...action.payload,
        };
      }
    },

    // Set all tasks (for loading from storage/Firebase)
    setTasks: (state, action: PayloadAction<Task[]>) => {
      state.tasks = action.payload;
    },

    // Clear all tasks (for logout)
    clearTasks: state => {
      state.tasks = [];
    },

    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    // Set error message
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

// Export actions
export const {
  addTask,
  deleteTask,
  toggleComplete,
  updateTask,
  setTasks,
  clearTasks,
  setLoading,
  setError,
} = taskSlice.actions;

// Export reducer
export default taskSlice.reducer;
