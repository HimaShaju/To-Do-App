# HomeScreen & TaskItem - Quick Reference

## 📋 TaskItem Display

```
┌─────────────────────────────────────┐
│ ☐  Task Title                    🗑 │
│    Task description (2 lines max)   │
│    [HIGH] Today                     │
└─────────────────────────────────────┘

Completed Task:
┌─────────────────────────────────────┐
│ ☑  Task Title                    🗑 │
│    Task description (strikethrough) │
│    [HIGH] Today                     │
└─────────────────────────────────────┘
(Faded, 60% opacity)
```

## 🎯 Task Actions

```typescript
// Mark as completed
Tap checkbox → toggleComplete(taskId)

// Delete task
Tap delete icon → deleteTask(taskId)

// Edit task
Tap card → navigate to AddTaskScreen
```

## 🎨 Visual States

### Normal Task
```
- White background
- Full opacity
- Normal text
- Unchecked checkbox
```

### Completed Task
```
- Grayed background
- 60% opacity
- Strikethrough text
- Checked checkbox
```

### Overdue Task
```
- Red deadline text
- Bold deadline
```

## 📊 HomeScreen Features

### Search
```typescript
Searchbar → filters by title/description
Real-time, case-insensitive
```

### Filters
```
All       → All tasks
Active    → Incomplete tasks
Completed → Completed tasks
```

### Sort
```
Deadline → Earliest first
Priority → Highest first
```

### FAB Button
```
+ icon → Navigate to AddTaskScreen
```

## 🔄 Data Flow

```typescript
// Get tasks
const tasks = useAppSelector(state => state.tasks.tasks);

// Filter by user
const userTasks = tasks.filter(t => t.userId === user?.uid);

// Apply filters & sort
const filtered = applyFilters(userTasks);
const sorted = applySort(filtered);

// Render
<FlatList data={sorted} renderItem={TaskItem} />
```

## 📦 Component Usage

### TaskItem
```typescript
<TaskItem
  task={task}
  onToggleComplete={(id) => dispatch(toggleComplete(id))}
  onDelete={(id) => dispatch(deleteTask(id))}
  onPress={(task) => navigation.navigate('AddTask', {task})}
/>
```

### PriorityBadge
```typescript
<PriorityBadge
  priority={Priority.HIGH}
  size="small"
/>
```

## 🎨 Deadline Formats

```
Today      → Due today
Tomorrow   → Due tomorrow
In 3 days  → Due within 7 days
Mar 09     → Due after 7 days
3 days ago → Overdue (red, bold)
```

## ✅ Quick Checklist

```
[x] FlatList rendering
[x] Task display (title, description, deadline, priority)
[x] Checkbox toggle
[x] Delete button
[x] Edit on tap
[x] Completed visual (strikethrough, fade)
[x] Search functionality
[x] Filter options
[x] Sort options
[x] FAB button
[x] Empty state
```
