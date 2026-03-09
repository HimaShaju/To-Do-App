# Task Sorting - Visual Guide

## 🎯 Sorting Algorithm Flow

```
┌─────────────────────────────────────────────────────────┐
│              START: Compare Task A vs Task B            │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                  STEP 1: Compare Priority               │
│                                                         │
│  Priority Weight:                                       │
│  • High   = 3                                          │
│  • Medium = 2                                          │
│  • Low    = 1                                          │
└─────────────────────────────────────────────────────────┘
                            ↓
                ┌───────────┴───────────┐
                ↓                       ↓
        ┌───────────────┐       ┌───────────────┐
        │  Different    │       │  Same         │
        │  Priority     │       │  Priority     │
        └───────────────┘       └───────────────┘
                ↓                       ↓
        ┌───────────────┐       ┌─────────────────────────┐
        │ Higher        │       │ STEP 2: Compare Deadline│
        │ Priority      │       │                         │
        │ First         │       │ Use moment.js to        │
        │               │       │ compare ISO timestamps  │
        │ DONE ✓        │       └─────────────────────────┘
        └───────────────┘                   ↓
                                ┌───────────┴───────────┐
                                ↓                       ↓
                        ┌───────────────┐       ┌───────────────┐
                        │  Different    │       │  Same         │
                        │  Deadline     │       │  Deadline     │
                        └───────────────┘       └───────────────┘
                                ↓                       ↓
                        ┌───────────────┐       ┌─────────────────────────┐
                        │ Earlier       │       │ STEP 3: Compare Created │
                        │ Deadline      │       │                         │
                        │ First         │       │ Use moment.js to        │
                        │               │       │ compare dateTimeCreated │
                        │ DONE ✓        │       └─────────────────────────┘
                        └───────────────┘                   ↓
                                                    ┌───────────────┐
                                                    │ Earlier       │
                                                    │ Creation      │
                                                    │ First         │
                                                    │               │
                                                    │ DONE ✓        │
                                                    └───────────────┘
```

---

## 📊 Example Walkthrough

### Scenario: Sorting 5 Tasks

```
Initial Tasks (Unsorted):
┌────┬──────────┬──────────┬──────────┬──────────┐
│ ID │ Priority │ Deadline │ Created  │ Title    │
├────┼──────────┼──────────┼──────────┼──────────┤
│ A  │ Low      │ Today    │ 09:00    │ Task A   │
│ B  │ High     │ Tomorrow │ 10:00    │ Task B   │
│ C  │ High     │ Today    │ 11:00    │ Task C   │
│ D  │ Medium   │ Today    │ 08:00    │ Task D   │
│ E  │ High     │ Today    │ 10:30    │ Task E   │
└────┴──────────┴──────────┴──────────┴──────────┘
```

### Step 1: Group by Priority

```
High Priority (Weight 3):
┌────┬──────────┬──────────┬──────────┐
│ B  │ High     │ Tomorrow │ 10:00    │
│ C  │ High     │ Today    │ 11:00    │
│ E  │ High     │ Today    │ 10:30    │
└────┴──────────┴──────────┴──────────┘

Medium Priority (Weight 2):
┌────┬──────────┬──────────┬──────────┐
│ D  │ Medium   │ Today    │ 08:00    │
└────┴──────────┴──────────┴──────────┘

Low Priority (Weight 1):
┌────┬──────────┬──────────┬──────────┐
│ A  │ Low      │ Today    │ 09:00    │
└────┴──────────┴──────────┴──────────┘
```

### Step 2: Within High Priority, Sort by Deadline

```
High Priority Group:
┌────┬──────────┬──────────┬──────────┐
│ C  │ High     │ Today    │ 11:00    │ ← Today (earlier)
│ E  │ High     │ Today    │ 10:30    │ ← Today (earlier)
│ B  │ High     │ Tomorrow │ 10:00    │ ← Tomorrow (later)
└────┴──────────┴──────────┴──────────┘
```

### Step 3: Within Same Deadline, Sort by Creation Time

```
High Priority, Today Deadline:
┌────┬──────────┬──────────┬──────────┐
│ C  │ High     │ Today    │ 11:00    │ ← Created later
│ E  │ High     │ Today    │ 10:30    │ ← Created earlier
└────┴──────────┴──────────┴──────────┘

After sorting by creation time:
┌────┬──────────┬──────────┬──────────┐
│ E  │ High     │ Today    │ 10:30    │ ← Created at 10:30
│ C  │ High     │ Today    │ 11:00    │ ← Created at 11:00
└────┴──────────┴──────────┴──────────┘
```

### Final Sorted Result

```
┌────┬──────────┬──────────┬──────────┬──────────┐
│ #  │ ID │ Priority │ Deadline │ Created  │ Reason │
├────┼────┼──────────┼──────────┼──────────┼────────┤
│ 1  │ E  │ High     │ Today    │ 10:30    │ High, Today, 10:30 │
│ 2  │ C  │ High     │ Today    │ 11:00    │ High, Today, 11:00 │
│ 3  │ B  │ High     │ Tomorrow │ 10:00    │ High, Tomorrow     │
│ 4  │ D  │ Medium   │ Today    │ 08:00    │ Medium priority    │
│ 5  │ A  │ Low      │ Today    │ 09:00    │ Low priority       │
└────┴────┴──────────┴──────────┴──────────┴────────┘
```

---

## 🎨 Visual Comparison: Sort Methods

### Smart Sort (Priority → Deadline → Creation)
```
┌─────────────────────────────────┐
│ 1. ⬆️ Task E (High, Today)      │ ← Most important & urgent
│ 2. ⬆️ Task C (High, Today)      │
│ 3. ⬆️ Task B (High, Tomorrow)   │
│ 4. ➡️ Task D (Medium, Today)    │
│ 5. ⬇️ Task A (Low, Today)       │ ← Least important
└─────────────────────────────────┘
```

### Deadline Sort Only
```
┌─────────────────────────────────┐
│ 1. 📅 Task A (Low, Today)       │ ← Due today
│ 2. 📅 Task C (High, Today)      │
│ 3. 📅 Task D (Medium, Today)    │
│ 4. 📅 Task E (High, Today)      │
│ 5. 📅 Task B (High, Tomorrow)   │ ← Due tomorrow
└─────────────────────────────────┘
```

### Priority Sort Only
```
┌─────────────────────────────────┐
│ 1. 🚩 Task B (High, Tomorrow)   │ ← High priority
│ 2. 🚩 Task C (High, Today)      │
│ 3. 🚩 Task E (High, Today)      │
│ 4. 🚩 Task D (Medium, Today)    │ ← Medium priority
│ 5. 🚩 Task A (Low, Today)       │ ← Low priority
└─────────────────────────────────┘
```

---

## 🔄 HomeScreen Sort UI

```
┌──────────────────────────────────────────────┐
│  Smart Todo                        [Logout]  │
├──────────────────────────────────────────────┤
│  My Tasks                                    │
│  5 tasks                                     │
│                                              │
│  [🔍 Search tasks...]                        │
│                                              │
│  [All] [Active] [Completed]                  │
│                                              │
│  Sort by:                                    │
│  [✨ Smart] [📅 Deadline] [🚩 Priority]      │
│  ^^^^^^^^^ (Selected - highlighted)          │
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │ ☐ Task E (High)                    🗑 │ │
│  │   Description...                       │ │
│  │   [HIGH] Today                         │ │
│  └────────────────────────────────────────┘ │
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │ ☐ Task C (High)                    🗑 │ │
│  │   Description...                       │ │
│  │   [HIGH] Today                         │ │
│  └────────────────────────────────────────┘ │
│                                              │
│  ┌────────────────────────────────────────┐ │
│  │ ☐ Task B (High)                    🗑 │ │
│  │   Description...                       │ │
│  │   [HIGH] Tomorrow                      │ │
│  └────────────────────────────────────────┘ │
│                                              │
│                                      [  +  ] │
└──────────────────────────────────────────────┘
```

---

## 📊 Sorting Decision Matrix

```
┌─────────────┬──────────┬──────────┬──────────┬────────────┐
│ Comparison  │ Priority │ Deadline │ Created  │ Result     │
├─────────────┼──────────┼──────────┼──────────┼────────────┤
│ A vs B      │ High ≠ Low│    -     │    -     │ A first    │
│ A vs C      │ High = High│ Today ≠ │    -     │ A first    │
│             │          │ Tomorrow │          │            │
│ A vs D      │ High = High│ Today = │ 10:00 ≠  │ D first    │
│             │          │ Today    │ 11:00    │            │
└─────────────┴──────────┴──────────┴──────────┴────────────┘
```

---

## 🎯 Code Implementation

### Priority Comparison
```typescript
// Step 1: Compare priority weights
const priorityA = priorityWeight[a.priority]; // 3, 2, or 1
const priorityB = priorityWeight[b.priority]; // 3, 2, or 1

if (priorityA !== priorityB) {
  return priorityB - priorityA; // Higher first
}
```

### Deadline Comparison
```typescript
// Step 2: Compare deadlines
const deadlineA = moment(a.deadline);
const deadlineB = moment(b.deadline);
const deadlineDiff = deadlineA.diff(deadlineB);

if (deadlineDiff !== 0) {
  return deadlineDiff; // Earlier first
}
```

### Creation Time Comparison
```typescript
// Step 3: Compare creation times
const createdA = moment(a.dateTimeCreated);
const createdB = moment(b.dateTimeCreated);
return createdA.diff(createdB); // Earlier first
```

---

## ✅ Benefits Visualization

### Before Smart Sort (Random Order)
```
❌ Low priority task at top
❌ Urgent tasks buried
❌ No logical order
❌ Hard to prioritize

┌─────────────────────┐
│ Low, Next Week      │
│ High, Today         │
│ Medium, Tomorrow    │
│ High, Yesterday     │
│ Low, Today          │
└─────────────────────┘
```

### After Smart Sort
```
✅ High priority at top
✅ Urgent tasks visible
✅ Logical order
✅ Easy to prioritize

┌─────────────────────┐
│ High, Yesterday     │ ← Overdue & important
│ High, Today         │ ← Due today & important
│ High, Tomorrow      │ ← Important
│ Medium, Tomorrow    │ ← Medium priority
│ Low, Today          │ ← Less important
└─────────────────────┘
```

---

## 🚀 Summary

The smart sorting algorithm ensures:
- ✅ Most important tasks appear first
- ✅ Urgent deadlines are prioritized
- ✅ Consistent ordering for same priority/deadline
- ✅ Intuitive and predictable behavior
- ✅ Optimal task management workflow
