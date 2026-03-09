# AddTaskScreen - Quick Reference

## 📋 Input Fields

```typescript
Title:        Required, text input
Description:  Optional, multiline (4 lines)
Date:         Required, format: YYYY-MM-DD
Time:         Required, format: HH:mm (24-hour)
Priority:     Required, Low | Medium | High
```

## 🎯 Quick Deadline Buttons

```
Tomorrow  → 24 hours from now
1 Week    → 168 hours from now
1 Month   → 720 hours from now
```

## ✅ Validation

```typescript
// Title
if (!title.trim()) → Error: "Title is required"

// Date
if (!valid YYYY-MM-DD) → Error: "Invalid date format"

// Time
if (!valid HH:mm) → Error: "Invalid time format"
```

## 🔄 Task Creation

```typescript
// What gets auto-generated
id: Date.now().toString()
completed: false
dateTimeCreated: moment().toISOString()
userId: user.uid

// What user provides
title: string
description: string
priority: Priority
deadline: ISO string (date + time combined)
```

## 📦 Redux Action

```typescript
dispatch(addTask({
  title: title.trim(),
  description: description.trim(),
  priority,
  deadline: deadlineISO,
  userId: user.uid
}));

navigation.goBack(); // Returns to HomeScreen
```

## 🎨 UI Components

```
TextInput (outlined)
  - Title (with icon)
  - Description (multiline)
  - Date (with calendar icon)
  - Time (with clock icon)

Card
  - Priority section
  - Deadline section

SegmentedButtons
  - Low | Medium | High

Button
  - Add Task (contained)
  - Quick deadline buttons (outlined)
  - Cancel (outlined, edit mode only)

Snackbar
  - Error messages
```

## 📊 Example

```typescript
// Input
Title: "Complete project"
Description: "Finish all features"
Priority: High
Date: 2024-03-15
Time: 17:00

// Output Task
{
  id: "1710000000000",
  title: "Complete project",
  description: "Finish all features",
  priority: "High",
  deadline: "2024-03-15T17:00:00.000Z",
  completed: false,
  dateTimeCreated: "2024-03-09T10:30:00.000Z",
  userId: "abc123"
}
```

## 🔍 Date/Time Preview

```
Input:   2024-03-09, 14:30
Preview: "Mar 09, 2024 at 2:30 PM"
```
