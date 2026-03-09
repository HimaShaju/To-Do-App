# UI Visual Reference

## 🎨 Complete Visual Guide

---

## Task Card Design

### Active Task (High Priority)
```
┌─────────────────────────────────────────────┐
│▌                                            │
│▌ ○  Complete Project Report          [🗑]  │
│▌    Finish all sections and review         │
│▌    [HIGH] Today                            │
│▌                                            │
└─────────────────────────────────────────────┘
 ↑
Red bar (4px)
```

### Active Task (Medium Priority)
```
┌─────────────────────────────────────────────┐
│▌                                            │
│▌ ○  Review Pull Requests            [🗑]  │
│▌    Check code quality and tests           │
│▌    [MEDIUM] Tomorrow                       │
│▌                                            │
└─────────────────────────────────────────────┘
 ↑
Orange bar (4px)
```

### Active Task (Low Priority)
```
┌─────────────────────────────────────────────┐
│▌                                            │
│▌ ○  Update Documentation            [🗑]  │
│▌    Add new API endpoints                  │
│▌    [LOW] Next Week                         │
│▌                                            │
└─────────────────────────────────────────────┘
 ↑
Green bar (4px)
```

### Completed Task
```
┌─────────────────────────────────────────────┐
│▌                                            │
│▌ ✓  Complete Project Report          [🗑]  │
│▌    Finish all sections and review         │
│▌    [HIGH] Today                            │
│▌                                            │
└─────────────────────────────────────────────┘
 ↑
Red bar (faded, 70% opacity)
```

---

## Status Icons

### Completed Icon
```
┌─────────┐
│    ✓    │  ← White checkmark
└─────────┘
   Green circle (#4CAF50)
   24x24 size
```

### Pending Icon
```
┌─────────┐
│    ○    │  ← Hollow circle
└─────────┘
   Gray border (#9E9E9E)
   24x24 size
   2px border width
```

---

## Priority Badges

### High Priority
```
┌──────────┐
│   HIGH   │  ← White text
└──────────┘
   Red background (#F44336)
   Rounded corners (12-16px)
```

### Medium Priority
```
┌──────────┐
│  MEDIUM  │  ← White text
└──────────┘
   Orange background (#FF9800)
   Rounded corners (12-16px)
```

### Low Priority
```
┌──────────┐
│   LOW    │  ← White text
└──────────┘
   Green background (#4CAF50)
   Rounded corners (12-16px)
```

---

## Empty State

```
┌─────────────────────────────────────────────┐
│                                             │
│                                             │
│              ┌─────────────┐               │
│              │             │               │
│              │     📝      │               │
│              │             │               │
│              └─────────────┘               │
│                                             │
│            No Tasks Yet                     │
│                                             │
│     Start organizing your day by            │
│     creating your first task                │
│                                             │
│     Tap the + button below to               │
│     get started                             │
│                                             │
│                                             │
└─────────────────────────────────────────────┘
```

Features:
- 📝 emoji in 100x100 circular container
- Light purple background (#BB86FC20)
- Centered layout
- Clear hierarchy (title > description > hint)

---

## Floating Action Button (FAB)

```
                                    ┌─────┐
                                    │  +  │
                                    └─────┘
                                       ↑
                              Purple (#6200EE)
                              56x56 size
                              White icon
                              Bottom right corner
```

Position:
- Right: 20px from edge
- Bottom: 20px from edge
- Elevation: 6 (raised)

---

## HomeScreen Layout

```
┌─────────────────────────────────────────────┐
│  Smart Todo                        [Logout] │ ← Header
├─────────────────────────────────────────────┤
│  My Tasks                                   │
│  5 tasks                                    │
│                                             │
│  [🔍 Search tasks...]                       │ ← Searchbar
│                                             │
│  [All] [Active] [Completed]                 │ ← Filters
│                                             │
│  Sort by: [✨ Smart] [📅 Deadline] [🚩 Pri] │ ← Sort
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │▌○ Task 1                         [🗑] │ │ ← Task Card
│  │▌  Description...                      │ │
│  │▌  [HIGH] Today                        │ │
│  └───────────────────────────────────────┘ │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │▌✓ Task 2                         [🗑] │ │
│  │▌  Description...                      │ │
│  │▌  [MEDIUM] Tomorrow                   │ │
│  └───────────────────────────────────────┘ │
│                                             │
│                                    ┌─────┐ │
│                                    │  +  │ │ ← FAB
│                                    └─────┘ │
└─────────────────────────────────────────────┘
```

---

## Color Palette Visual

### Priority Colors
```
🔴 High:   #F44336  ████████  Red
🟠 Medium: #FF9800  ████████  Orange
🟢 Low:    #4CAF50  ████████  Green
```

### Status Colors
```
✓ Completed: #4CAF50  ████████  Green
○ Pending:   #9E9E9E  ████████  Gray
⚠ Overdue:   #F44336  ████████  Red
```

### UI Colors
```
Background:  #F5F5F5  ████████  Light Gray
Surface:     #FFFFFF  ████████  White
Primary:     #6200EE  ████████  Purple
Border:      #E0E0E0  ████████  Light Gray
```

### Text Colors
```
Primary:   #212121  ████████  Dark Gray
Secondary: #757575  ████████  Medium Gray
Hint:      #9E9E9E  ████████  Light Gray
```

---

## Card Elevation Levels

### Active Task (Elevation 3)
```
┌─────────────────────┐
│                     │
│   Active Task       │  ← Higher shadow
│                     │
└─────────────────────┘
   ▼▼▼ Shadow
```

### Completed Task (Elevation 1)
```
┌─────────────────────┐
│                     │
│   Completed Task    │  ← Lower shadow
│                     │
└─────────────────────┘
   ▼ Shadow
```

---

## Interactive States

### Task Card - Normal
```
┌─────────────────────────────────┐
│▌○ Task Title              [🗑]  │
│▌  Description...                │
│▌  [HIGH] Today                  │
└─────────────────────────────────┘
```

### Task Card - Pressed
```
┌─────────────────────────────────┐
│▌○ Task Title              [🗑]  │  ← Slightly darker
│▌  Description...                │
│▌  [HIGH] Today                  │
└─────────────────────────────────┘
```

### Task Card - Completed
```
┌─────────────────────────────────┐
│▌✓ Task Title              [🗑]  │  ← Faded (70%)
│▌  Description...                │  ← Strikethrough
│▌  [HIGH] Today                  │
└─────────────────────────────────┘
```

---

## Spacing Guide

### Task Card
```
┌─────────────────────────────────┐
│ 12px                            │
│ ▌ 12px                          │
│ ▌ [Icon] 12px [Content] 8px [X]│
│ ▌                               │
│ 12px                            │
└─────────────────────────────────┘
  16px margin left/right
  8px margin top/bottom
```

### Priority Badge
```
┌──────────────┐
│ 8-12px       │
│ TEXT         │  ← 3-6px vertical padding
│ 8-12px       │
└──────────────┘
```

### Status Icon
```
┌─────────┐
│         │
│    ✓    │  ← 24x24 size
│         │
└─────────┘
  28x28 touch target
```

---

## Typography Hierarchy

### Task Title
```
Complete Project Report
↑
titleMedium (16px)
fontWeight: 600
color: #212121
```

### Task Description
```
Finish all sections and review
↑
bodySmall (14px)
fontWeight: 400
color: #757575
lineHeight: 18px
```

### Priority Badge
```
HIGH
↑
labelSmall (11px)
fontWeight: bold
color: #FFFFFF
```

### Deadline
```
Today
↑
labelSmall (11px)
fontWeight: 400
color: #757575 (or #F44336 if overdue)
```

---

## Animation States

### Status Toggle
```
Pending → Completed
   ○    →    ✓
  Gray  →  Green
```

### Card Completion
```
Active → Completed
Opacity: 1.0 → 0.7
Elevation: 3 → 1
Text: Normal → Strikethrough
```

---

## Accessibility Features

### Touch Targets
```
Minimum 48x48 for all interactive elements:
- Status icon: 28x28 visible, 48x48 touch area
- Delete button: 22px icon, 48x48 touch area
- FAB: 56x56 (exceeds minimum)
- Card: Full card tappable
```

### Color Contrast
```
High Priority (Red):   #F44336 on white ✓
Medium Priority (Orange): #FF9800 on white ✓
Low Priority (Green):  #4CAF50 on white ✓
Text on background:    #212121 on #F5F5F5 ✓
```

---

## Platform-Specific Styling

### Android
- Material Design elevation
- Ripple effect on touch
- FAB with shadow
- Card elevation

### iOS
- Subtle shadows
- Smooth animations
- Native feel
- Haptic feedback (if enabled)

---

## Summary

✅ Clear visual hierarchy
✅ Distinct priority colors
✅ Recognizable status icons
✅ Modern card design
✅ Engaging empty state
✅ Prominent FAB
✅ Proper spacing
✅ Material Design compliance
✅ Accessibility compliant
✅ Platform-appropriate styling
