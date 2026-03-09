import {Task, Priority} from '../models/Task';
import moment from 'moment';

// Priority weights for sorting (High > Medium > Low)
const priorityWeight: Record<Priority, number> = {
  [Priority.HIGH]: 3,
  [Priority.MEDIUM]: 2,
  [Priority.LOW]: 1,
};

/**
 * Comprehensive task sorting algorithm
 * 
 * Sorting logic:
 * 1. First sort by Priority (High > Medium > Low)
 * 2. If priority is same, sort by Deadline (nearest first)
 * 3. If deadline is same, sort by Creation Time (earliest first)
 * 
 * @param tasks - Array of tasks to sort
 * @returns Sorted array of tasks
 */
export const sortTasksComprehensive = (tasks: Task[]): Task[] => {
  return [...tasks].sort((a, b) => {
    // 1. Sort by Priority (High > Medium > Low)
    const priorityA = priorityWeight[a.priority];
    const priorityB = priorityWeight[b.priority];
    
    if (priorityA !== priorityB) {
      return priorityB - priorityA; // Higher priority first
    }
    
    // 2. If priority is same, sort by Deadline (nearest first)
    const deadlineA = moment(a.deadline);
    const deadlineB = moment(b.deadline);
    const deadlineDiff = deadlineA.diff(deadlineB);
    
    if (deadlineDiff !== 0) {
      return deadlineDiff; // Earlier deadline first
    }
    
    // 3. If deadline is same, sort by Creation Time (earliest first)
    const createdA = moment(a.dateTimeCreated);
    const createdB = moment(b.dateTimeCreated);
    return createdA.diff(createdB); // Earlier creation first
  });
};

/**
 * Sort tasks by priority only
 * 
 * @param tasks - Array of tasks to sort
 * @param ascending - If true, Low to High; if false, High to Low
 * @returns Sorted array of tasks
 */
export const sortByPriority = (tasks: Task[], ascending = false): Task[] => {
  return [...tasks].sort((a, b) => {
    const weightA = priorityWeight[a.priority];
    const weightB = priorityWeight[b.priority];
    return ascending ? weightA - weightB : weightB - weightA;
  });
};

/**
 * Filter tasks by specific priority level
 * 
 * @param tasks - Array of tasks to filter
 * @param priority - Priority level to filter by
 * @returns Filtered array of tasks
 */
export const filterByPriority = (
  tasks: Task[],
  priority: Priority,
): Task[] => {
  return tasks.filter(task => task.priority === priority);
};

/**
 * Group tasks by priority level
 * 
 * @param tasks - Array of tasks to group
 * @returns Object with tasks grouped by priority
 */
export const groupByPriority = (
  tasks: Task[],
): Record<Priority, Task[]> => {
  return tasks.reduce(
    (acc, task) => {
      acc[task.priority].push(task);
      return acc;
    },
    {
      [Priority.HIGH]: [],
      [Priority.MEDIUM]: [],
      [Priority.LOW]: [],
    } as Record<Priority, Task[]>,
  );
};

/**
 * Get priority weight for a task
 * 
 * @param priority - Priority level
 * @returns Numeric weight (3 for High, 2 for Medium, 1 for Low)
 */
export const getPriorityWeight = (priority: Priority): number => {
  return priorityWeight[priority];
};
