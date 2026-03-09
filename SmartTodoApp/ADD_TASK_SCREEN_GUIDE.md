# AddTaskScreen Guide

## ✅ Implementation Complete

The AddTaskScreen has been fully implemented with all required features and enhanced UI.

---

## 📋 Input Fields

### 1. Title (Required)
- **Type**: Text input
- **Validation**: Required, cannot be empty
- **Icon**: Format title icon
- **Error handling**: Shows error message if empty on submit

### 2. Description
- **Type**: Multiline text input (4 lines)
- **Validation**: Optional
- **Icon**: Text icon
- **Placeholder**: "Enter task description"

### 3. Deadline (Date & Time)
- **Date Input**:
  - Format: YYYY-MM-DD
  - Icon: Calendar icon
  - Validation: Must be valid date format
  - Example: 2024-03-09

- **Time Input**:
  - Format: HH:mm (24-hour)
  - Icon: Clock icon
  - Validation: Must be valid time format
  - Example: 14:30 or 23:59

- **Quick Deadline Buttons**:
  - Tomorrow (24 hours)
  - 1 Week (168 hours)
  - 1 Month (720 hours)

- **Preview**: Shows formatted date/time (e.g., "Mar 09, 2024 at 2:30 PM")

### 4. Priority (Required)
- **Type**: Segmented buttons
- **Options**:
  - Low (with down arrow icon)
  - Medium (with minus icon)
  - High (with up arrow icon)
- **Default**: Medium
- **Visual feedback**: Selected priority is highlighted with color

---

## 🎯 Button Actions

### Add Task Button
- **Label**: "Add Task" (or "Update Task" when editing)
- **Icon**: Plus icon (or check icon when editing)
- **Behavior**:
  1. Validates form (title required, valid date/time)
  2. Generates unique ID using `Date.now().toString()`
  3. Creates task with:
     - `id`: Auto-generated
     - `title`: User input (trimmed)
     - `description`: User input (trimmed)
     - `priority`: Selected priority
     - `deadline`: Combined date + time as ISO string
     - `completed`: false (always for new tasks)
     - `dateTimeCreated`: Current timestamp (auto-generated)
     - `userId`: Current user's ID
  4. Dispatches `addTask()` action to Redux
  5. Navigates back to HomeScreen

### Cancel Button (Edit mode only)
- **Label**: "Cancel"
- **Behavior**: Navigates back without saving

---

## 🔄 Task Creation Flow

```
User fills form
    ↓
Clicks "Add Task"
    ↓
Validates title (required)
    ↓
Validates date format (YYYY-MM-DD)
    ↓
Validates time format (HH:mm)
    ↓
Combines date + time → ISO string
    ↓
Creates Task object:
  - id: Date.now().toString()
  - title: trimmed input
  - description: trimmed input
  - priority: selected value
  - deadline: ISO timestamp
  - completed: false
  - dateTimeCreated: moment().toISOString()
  - userId: user.uid
    ↓
Dispatch addTask() to Redux
    ↓
Navigate back to HomeScreen
    ↓
Task appears in task list
```

---

## 🎨 UI Components (react-native-paper)

### Used Components
- ✅ **TextInput** - Title, Description, Date, Time
- ✅ **Button** - Add Task, Cancel, Quick deadline buttons
- ✅ **SegmentedButtons** - Priority selection
- ✅ **Card** - Groups Priority and Deadline sections
- ✅ **Snackbar** - Error notifications
- ✅ **Text** - Labels, hints, preview

### Design Features
- Clean card-based layout
- Icons for all input fields
- Color-coded priority buttons
- Quick deadline shortcuts
- Real-time date/time preview
- Validation error messages
- Keyboard-aware scrolling

---

## ✅ Validation Rules

### Title Validation
```typescript
if (!title.trim()) {
  setTitleError('Title is required');
  return false;
}
```

### Date Validation
```typescript
if (!moment(deadlineDate, 'YYYY-MM-DD', true).isValid()) {
  setSnackbarMessage('Invalid date format. Use YYYY-MM-DD');
  setSnackbarVisible(true);
  return false;
}
```

### Time Validation
```typescript
if (!moment(deadlineTime, 'HH:mm', true).isValid()) {
  setSnackbarMessage('Invalid time format. Use HH:mm (24-hour)');
  setSnackbarVisible(true);
  return false;
}
```

---

## 📱 Features

### Auto-Generated Fields
- **id**: `Date.now().toString()` - Unique timestamp-based ID
- **dateTimeCreated**: `moment().toISOString()` - Current timestamp
- **completed**: `false` - Always false for new tasks
- **userId**: From Redux auth state

### Quick Deadline Buttons
```typescript
// Tomorrow
setQuickDeadline(24); // 24 hours from now

// 1 Week
setQuickDeadline(168); // 168 hours from now

// 1 Month
setQuickDeadline(720); // 720 hours from now
```

### Date/Time Preview
Shows formatted preview of selected date/time:
```
Input: 2024-03-09, 14:30
Preview: "Mar 09, 2024 at 2:30 PM"
```

### Keyboard Handling
- KeyboardAvoidingView for iOS/Android
- ScrollView with keyboardShouldPersistTaps="handled"
- Smooth scrolling when keyboard appears

---

## 🎯 Redux Integration

### Import Statements
```typescript
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addTask, updateTask } from '../store/taskSlice';
import { Priority } from '../models/Task';
```

### Dispatch Action
```typescript
dispatch(
  addTask({
    title: title.trim(),
    description: description.trim(),
    priority,
    deadline: deadlineISO,
    userId: user.uid,
  })
);
```

### Navigation
```typescript
navigation.goBack(); // Returns to HomeScreen
```

---

## 🎨 Styling

### Color Scheme
- Background: Light gray (#F5F5F5)
- Cards: White (#FFFFFF)
- Priority Low: Light green
- Priority Medium: Light yellow
- Priority High: Light red
- Error: Red

### Spacing
- Screen padding: 16px
- Input margin: 8px bottom
- Card margin: 16px bottom
- Button padding: 8px vertical

### Layout
- Centered form with cards
- Proper spacing between sections
- Responsive to keyboard
- Scrollable content

---

## 📊 Example Task Creation

### User Input
```
Title: "Complete project documentation"
Description: "Write comprehensive guides for all features"
Priority: High
Date: 2024-03-15
Time: 17:00
```

### Generated Task Object
```typescript
{
  id: "1710000000000",
  title: "Complete project documentation",
  description: "Write comprehensive guides for all features",
  priority: "High",
  deadline: "2024-03-15T17:00:00.000Z",
  completed: false,
  dateTimeCreated: "2024-03-09T10:30:00.000Z",
  userId: "abc123xyz"
}
```

---

## 🔄 Edit Mode

The screen also supports editing existing tasks:

### Differences in Edit Mode
- Title changes to "Edit Task"
- Button label changes to "Update Task"
- Cancel button appears
- Form pre-filled with existing task data
- Uses `updateTask()` instead of `addTask()`

### Edit Flow
```typescript
if (isEditing && task) {
  dispatch(
    updateTask({
      id: task.id,
      title: title.trim(),
      description: description.trim(),
      priority,
      deadline: deadlineISO,
    })
  );
}
```

---

## ✅ Requirements Checklist

- [x] Title input field
- [x] Description input field
- [x] Deadline date-time picker (date + time inputs)
- [x] Priority selection (Low, Medium, High)
- [x] Add Task button
- [x] Generate unique ID
- [x] Save task to Redux
- [x] Set completed = false
- [x] Save current dateTimeCreated
- [x] Navigate back to HomeScreen
- [x] Use react-native-paper components
- [x] Form validation
- [x] Error handling
- [x] Clean modern UI

---

## 🚀 Ready to Use

The AddTaskScreen is fully implemented and ready to test!

When you run the app and navigate to this screen, you'll be able to:
1. Enter task details
2. Select priority with visual feedback
3. Set deadline with quick shortcuts
4. See real-time preview of date/time
5. Create task with validation
6. Automatically return to HomeScreen
7. See your new task in the list
