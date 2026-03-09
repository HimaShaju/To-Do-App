import {Task} from '../models/Task';
import moment from 'moment';

export const sortByDeadline = (tasks: Task[], ascending = true): Task[] => {
  return [...tasks].sort((a, b) => {
    const dateA = moment(a.deadline);
    const dateB = moment(b.deadline);
    return ascending ? dateA.diff(dateB) : dateB.diff(dateA);
  });
};

export const filterOverdueTasks = (tasks: Task[]): Task[] => {
  const now = moment();
  return tasks.filter(
    task => !task.completed && moment(task.deadline).isBefore(now),
  );
};

export const filterUpcomingTasks = (
  tasks: Task[],
  daysAhead = 7,
): Task[] => {
  const now = moment();
  const futureDate = moment().add(daysAhead, 'days');
  return tasks.filter(task => {
    const deadline = moment(task.deadline);
    return !task.completed && deadline.isBetween(now, futureDate);
  });
};

export const filterTodayTasks = (tasks: Task[]): Task[] => {
  const today = moment().startOf('day');
  const tomorrow = moment().add(1, 'day').startOf('day');
  return tasks.filter(task => {
    const deadline = moment(task.deadline);
    return !task.completed && deadline.isBetween(today, tomorrow);
  });
};

export const isOverdue = (deadline: string): boolean => {
  return moment(deadline).isBefore(moment());
};

export const getDaysUntilDeadline = (deadline: string): number => {
  return moment(deadline).diff(moment(), 'days');
};

export const formatDeadline = (deadline: string): string => {
  const deadlineMoment = moment(deadline);
  const now = moment();
  const diffDays = deadlineMoment.diff(now, 'days');

  if (diffDays === 0) {
    return 'Today';
  } else if (diffDays === 1) {
    return 'Tomorrow';
  } else if (diffDays === -1) {
    return 'Yesterday';
  } else if (diffDays < 0) {
    return `${Math.abs(diffDays)} days ago`;
  } else if (diffDays <= 7) {
    return `In ${diffDays} days`;
  } else {
    return deadlineMoment.format('MMM DD, YYYY');
  }
};
