export const colors = {
  primary: '#6200EE',
  primaryDark: '#3700B3',
  primaryLight: '#BB86FC',
  secondary: '#03DAC6',
  secondaryDark: '#018786',
  background: '#F5F5F5',
  surface: '#FFFFFF',
  error: '#B00020',
  onPrimary: '#FFFFFF',
  onSecondary: '#000000',
  onBackground: '#000000',
  onSurface: '#000000',
  onError: '#FFFFFF',
  
  // Priority colors (High → Red, Medium → Orange, Low → Green)
  priorityLow: '#4CAF50',      // Green
  priorityMedium: '#FF9800',   // Orange
  priorityHigh: '#F44336',     // Red
  
  // Status colors
  completed: '#4CAF50',        // Green checkmark
  pending: '#9E9E9E',          // Gray circle
  overdue: '#F44336',          // Red
  
  // UI colors
  border: '#E0E0E0',
  disabled: '#BDBDBD',
  placeholder: '#9E9E9E',
  backdrop: 'rgba(0, 0, 0, 0.5)',
  cardShadow: '#000000',
  
  // Text colors
  textPrimary: '#212121',
  textSecondary: '#757575',
  textHint: '#9E9E9E',
};

export type ColorKey = keyof typeof colors;
