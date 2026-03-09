# Task Sorting Algorithm Guide

## ✅ Implementation Complete

A comprehensive task sorting algorithm has been implemented that intelligently sorts tasks based on multiple criteria.

---

## 🎯 Sorting Logic

### Smart Sort (Default)
The comprehensive sorting algorithm uses a three-tier approach:

```
1. Priority (High > Medium > Low)
   ↓ (if same priority)
2. Deadline (Nearest first)
   ↓ (if same deadline)
3. Creation Time (Earliest first)
```

### Priority Ranking
```
High   → Weight: 3 (Highest priority)
Medium → Weight: 2 (Medium priority)
Low    → Weight: 1 (Lowest priority)
```

---

## 📊 Sorting Algorithm Details

### Function: `sortTasksComprehensive()`

**Location**: `src/utils/prioritySort.ts`

**Purpose**: Sort tasks using the three-tier logic

**Algorithm**:
```typescript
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
```

---

## 🔍 Sorting Examples

### Example 1: Different Priorities
```typescript
Tasks:
1. Task A: Priority=Low,    Deadline=Today,    Created=10:00
2. Task B: Priority=High,   Deadline=Tomorrow, Created=09:00
3. Task C: Priority=Medium, Deadline=Today,    Created=11:00

After Smart Sort:
1. Task B (High priority)
2. Task C (Medium priority)
3. Task A (Low priority)
```

### Example 2: Same Priority, Different Deadlines
```typescript
Tasks:
1. Task A: Priority=High, Deadline=Tomorrow, Created=10:00
2. Task B: Priority=High, Deadline=Today,    Created=09:00
3. Task C: Priority=High, Deadline=Next Week, Created=11:00

After Smart Sort:
1. Task B (Today - nearest deadline)
2. Task A (Tomorrow)
3. Task C (Next Week)
```

### Example 3: Same Priority, Same Deadline
```typescript
Tasks:
1. Task A: Priority=High, Deadline=Today, Created=11:00
2. Task B: Priority=High, Deadline=Today, Created=09:00
3. Task C: Priority=High, Deadline=Today, Created=10:00

After Smart Sort:
1. Task B (Created at 09:00 - earliest)
2. Task C (Created at 10:00)
3. Task A (Created at 11:00)
```

### Example 4: Complex Mix
```typescript
Tasks:
1. Task A: Priority=Low,    Deadline=Today,    Created=09:00
2. Task B: Priority=High,   Deadline=Tomorrow, Created=10:00
3. Task C: Priority=High,   Deadline=Today,    Created=11:00
4. Task D: Priority=Medium, Deadline=Today,    Created=08:00
5. Task E: Priority=High,   Deadline=Today,    Created=10:30

After Smart Sort:
1. Task C (High, Today, 11:00)
2. Task E (High, Today, 10:30)
3. Task B (High, Tomorrow)
4. Task D (Medium, Today)
5. Task A (Low, Today)
```

---

## 🎨 Sort Options in HomeScreen

### 1. Smart Sort (Default)
**Icon**: Auto-fix (✨)

**Behavior**: 
- Uses comprehensive sorting algorithm
- Priority → Deadline → Creation Time
- Best for most users

**Use Case**: 
- Default sorting for optimal task prioritization
- Shows most important and urgent tasks first

### 2. Deadline Sort
**Icon**: Calendar (📅)

**Behavior**:
- Sorts by deadline only (nearest first)
- Ignores priority and creation time

**Use Case**:
- When you want to focus on time-sensitive tasks
- Good for deadline-driven workflows

### 3. Priority Sort
**Icon**: Flag (🚩)

**Behavior**:
- Sorts by priority only (High → Medium → Low)
- Ignores deadline and creation time

**Use Case**:
- When you want to focus on important tasks
- Good for priority-driven workflows

---

## 🔄 Implementation in HomeScreen

### Sort State
```typescript
type SortType = 'smart' | 'deadline' | 'priority';
const [sortBy, setSortBy] = useState<SortType>('smart');
```

### Sort Logic
```typescript
const getFilteredTasks = (): Task[] => {
  let filtered = tasks.filter(task => task.userId === user?.uid);

  // Apply filter (all/active/completed)
  if (filter === 'active') {
    filtered = filtered.filter(task => !task.completed);
  } else if (filter === 'completed') {
    filtered = filtered.filter(task => task.completed);
  }

  // Apply search
  if (searchQuery) {
    filtered = filtered.filter(task =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Apply sort
  if (sortBy === 'smart') {
    return sortTasksComprehensive(filtered);
  } else if (sortBy === 'deadline') {
    return sortByDeadline(filtered);
  } else {
    return sortByPriority(filtered);
  }
};
```

### UI Components
```typescript
<View style={styles.sortContainer}>
  <Text variant="labelMedium">Sort by:</Text>
  
  <Chip
    selected={sortBy === 'smart'}
    onPress={() => setSortBy('smart')}
    icon="auto-fix">
    Smart
  </Chip>
  
  <Chip
    selected={sortBy === 'deadline'}
    onPress={() => setSortBy('deadline')}
    icon="calendar">
    Deadline
  </Chip>
  
  <Chip
    selected={sortBy === 'priority'}
    onPress={() => setSortBy('priority')}
    icon="flag">
    Priority
  </Chip>
</View>
```

---

## 📦 Available Functions

### 1. sortTasksComprehensive()
**Purpose**: Comprehensive three-tier sorting

**Parameters**: 
- `tasks: Task[]` - Array of tasks to sort

**Returns**: 
- `Task[]` - Sorted array

**Usage**:
```typescript
import { sortTasksComprehensive } from '../utils/prioritySort';

const sorted = sortTasksComprehensive(tasks);
```

---

### 2. sortByPriority()
**Purpose**: Sort by priority only

**Parameters**: 
- `tasks: Task[]` - Array of tasks to sort
- `ascending: boolean` - If true, Low to High; if false, High to Low (default)

**Returns**: 
- `Task[]` - Sorted array

**Usage**:
```typescript
import { sortByPriority } from '../utils/prioritySort';

const sorted = sortByPriority(tasks); // High to Low
const sortedAsc = sortByPriority(tasks, true); // Low to High
```

---

### 3. filterByPriority()
**Purpose**: Filter tasks by specific priority

**Parameters**: 
- `tasks: Task[]` - Array of tasks to filter
- `priority: Priority` - Priority level to filter by

**Returns**: 
- `Task[]` - Filtered array

**Usage**:
```typescript
import { filterByPriority } from '../utils/prioritySort';
import { Priority } from '../models/Task';

const highPriorityTasks = filterByPriority(tasks, Priority.HIGH);
```

---

### 4. groupByPriority()
**Purpose**: Group tasks by priority level

**Parameters**: 
- `tasks: Task[]` - Array of tasks to group

**Returns**: 
- `Record<Priority, Task[]>` - Object with tasks grouped by priority

**Usage**:
```typescript
import { groupByPriority } from '../utils/prioritySort';

const grouped = groupByPriority(tasks);
// Result: { HIGH: [...], MEDIUM: [...], LOW: [...] }
```

---

### 5. getPriorityWeight()
**Purpose**: Get numeric weight for a priority level

**Parameters**: 
- `priority: Priority` - Priority level

**Returns**: 
- `number` - Weight (3 for High, 2 for Medium, 1 for Low)

**Usage**:
```typescript
import { getPriorityWeight } from '../utils/prioritySort';
import { Priority } from '../models/Task';

const weight = getPriorityWeight(Priority.HIGH); // Returns 3
```

---

## 🎯 Sorting Decision Tree

```
Start with tasks
    ↓
Compare Task A and Task B
    ↓
┌───────────────────────────────┐
│ Compare Priority              │
│ A.priority vs B.priority      │
└───────────┬───────────────────┘
            ↓
    ┌───────┴───────┐
    ↓               ↓
Different       Same Priority
    ↓               ↓
Higher first    ┌───────────────────────────────┐
                │ Compare Deadline              │
                │ A.deadline vs B.deadline      │
                └───────────┬───────────────────┘
                            ↓
                    ┌───────┴───────┐
                    ↓               ↓
                Different       Same Deadline
                    ↓               ↓
                Earlier first   ┌───────────────────────────────┐
                                │ Compare Creation Time         │
                                │ A.dateTimeCreated vs          │
                                │ B.dateTimeCreated             │
                                └───────────┬───────────────────┘
                                            ↓
                                        Earlier first
```

---

## 📊 Performance Considerations

### Time Complexity
- **Smart Sort**: O(n log n) - Standard comparison sort
- **Priority Sort**: O(n log n) - Standard comparison sort
- **Deadline Sort**: O(n log n) - Standard comparison sort

### Space Complexity
- O(n) - Creates a copy of the array to avoid mutation

### Optimization
- Uses spread operator to create shallow copy
- Efficient moment.js date comparisons
- No unnecessary iterations

---

## ✅ Testing Scenarios

### Test Case 1: Priority Sorting
```typescript
Input:
- Task A: Low priority
- Task B: High priority
- Task C: Medium priority

Expected Output (Smart Sort):
1. Task B (High)
2. Task C (Medium)
3. Task A (Low)
```

### Test Case 2: Deadline Sorting (Same Priority)
```typescript
Input:
- Task A: High, Deadline=2024-03-15
- Task B: High, Deadline=2024-03-10
- Task C: High, Deadline=2024-03-20

Expected Output (Smart Sort):
1. Task B (2024-03-10)
2. Task A (2024-03-15)
3. Task C (2024-03-20)
```

### Test Case 3: Creation Time Sorting (Same Priority & Deadline)
```typescript
Input:
- Task A: High, Today, Created=11:00
- Task B: High, Today, Created=09:00
- Task C: High, Today, Created=10:00

Expected Output (Smart Sort):
1. Task B (09:00)
2. Task C (10:00)
3. Task A (11:00)
```

---

## 🚀 Benefits

### For Users
- **Smart Default**: Most important and urgent tasks appear first
- **Flexibility**: Can switch between different sorting methods
- **Intuitive**: Sorting logic matches natural prioritization
- **Visual Feedback**: Selected sort option is highlighted

### For Developers
- **Maintainable**: Clear, well-documented code
- **Extensible**: Easy to add new sorting methods
- **Type-Safe**: Full TypeScript support
- **Testable**: Pure functions, easy to unit test

---

## 📝 Summary

✅ Comprehensive sorting algorithm implemented
✅ Three-tier sorting: Priority → Deadline → Creation Time
✅ Three sort options: Smart, Deadline, Priority
✅ Smart sort is default
✅ Applied to HomeScreen task list
✅ Visual indicators with icons
✅ No TypeScript errors
✅ Production-ready

The sorting algorithm ensures tasks are displayed in the most logical and useful order!
