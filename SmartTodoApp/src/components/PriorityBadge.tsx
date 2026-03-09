import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Text} from 'react-native-paper';
import {Priority} from '../models/Task';
import {colors} from '../theme/colors';

interface PriorityBadgeProps {
  priority: Priority;
  size?: 'small' | 'medium' | 'large';
}

const PriorityBadge: React.FC<PriorityBadgeProps> = ({
  priority,
  size = 'medium',
}) => {
  const getBadgeColor = (): string => {
    switch (priority) {
      case Priority.HIGH:
        return colors.priorityHigh;
      case Priority.MEDIUM:
        return colors.priorityMedium;
      case Priority.LOW:
        return colors.priorityLow;
      default:
        return colors.disabled;
    }
  };

  const getBadgeSize = () => {
    switch (size) {
      case 'small':
        return styles.small;
      case 'large':
        return styles.large;
      default:
        return styles.medium;
    }
  };

  const getTextSize = (): 'labelSmall' | 'labelMedium' | 'labelLarge' => {
    switch (size) {
      case 'small':
        return 'labelSmall';
      case 'large':
        return 'labelLarge';
      default:
        return 'labelMedium';
    }
  };

  return (
    <View
      style={[
        styles.badge,
        getBadgeSize(),
        {backgroundColor: getBadgeColor()},
      ]}>
      <Text
        variant={getTextSize()}
        style={styles.text}>
        {priority.toUpperCase()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  small: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  medium: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
  },
  large: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  text: {
    color: colors.onPrimary,
    fontWeight: 'bold',
  },
});

export default PriorityBadge;
