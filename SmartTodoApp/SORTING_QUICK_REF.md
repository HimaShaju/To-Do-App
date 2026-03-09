# Task Sorting - Quick Reference

## 🎯 Smart Sort Algorithm

```
1. Priority (High > Medium > Low)
   ↓ (if same)
2. Deadline (Nearest first)
   ↓ (if same)
3. Creation Time (Earliest first)
```

## 📊 Priority Weights

```
High   → 3
Medium → 2
Low    → 1
```

## 🔄 Sort Options

### Smart Sort (Default)
```
Icon: ✨ (auto-fix)
Logic: Priority → Deadline → Creation
Use: Best for most users
```

### Deadline Sort
```
Icon: 📅 (calendar)
Logic: Deadline only (nearest first)
Use: Time-sensitive workflows
```

### Priority Sort
```
Icon: 🚩 (flag)
Logic: Priority only (High to Low)
Use: Priority-driven workflows
```

## 📦 Functions

### sortTasksComprehensive()
```typescript
import { sortTasksComprehensive } from '../utils/prioritySort';

const sorted = sortTasksComprehensive(tasks);
// Returns: Tasks sorted by Priority → Deadline → Creation
```

### sortByPriority()
```typescript
import { sortByPriority } from '../utils/prioritySort';

const sorted = sortByPriority(tasks);
// Returns: Tasks sorted by priority (High to Low)
```

### filterByPriority()
```typescript
import { filterByPriority } from '../utils/prioritySort';
import { Priority } from '../models/Task';

const highTasks = filterByPriority(tasks, Priority.HIGH);
// Returns: Only high priority tasks
```

### groupByPriority()
```typescript
import { groupByPriority } from '../utils/prioritySort';

const grouped = groupByPriority(tasks);
// Returns: { HIGH: [...], MEDIUM: [...], LOW: [...] }
```

## 🎨 Example

### Input Tasks
```
A: Low,    Today,    09:00
B: High,   Tomorrow, 10:00
C: High,   Today,    11:00
D: Medium, Today,    08:00
E: High,   Today,    10:30
```

### Smart Sort Output
```
1. C (High, Today, 11:00)
2. E (High, Today, 10:30)
3. B (High, Tomorrow)
4. D (Medium, Today)
5. A (Low, Today)
```

## 💡 Usage in HomeScreen

```typescript
// State
const [sortBy, setSortBy] = useState<'smart' | 'deadline' | 'priority'>('smart');

// Apply sort
if (sortBy === 'smart') {
  return sortTasksComprehensive(filtered);
} else if (sortBy === 'deadline') {
  return sortByDeadline(filtered);
} else {
  return sortByPriority(filtered);
}
```

## ✅ Quick Checklist

```
[x] Three-tier sorting logic
[x] Priority ranking (High > Medium > Low)
[x] Deadline comparison (nearest first)
[x] Creation time comparison (earliest first)
[x] Smart sort as default
[x] Multiple sort options
[x] Applied to HomeScreen
[x] Visual indicators
```
