import React from 'react';
import {StyleSheet, View, TouchableOpacity} from 'react-native';
import {Text, IconButton, Card} from 'react-native-paper';
import {Task} from '../models/Task';
import PriorityBadge from './PriorityBadge';
import {colors} from '../theme/colors';
import {formatDeadline, isOverdue} from '../utils/deadlineSort';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (taskId: string) => void;
  onDelete: (taskId: string) => void;
  onPress: (task: Task) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggleComplete,
  onDelete,
  onPress,
}) => {
  const deadlineOverdue = !task.completed && isOverdue(task.deadline);

  // Get priority color for left border
  const getPriorityColor = () => {
    switch (task.priority) {
      case 'High':
        return colors.priorityHigh;
      case 'Medium':
        return colors.priorityMedium;
      case 'Low':
        return colors.priorityLow;
      default:
        return colors.border;
    }
  };

  return (
    <Card
      style={[
        styles.card,
        task.completed && styles.completedCard,
      ]}
      elevation={task.completed ? 1 : 3}
      onPress={() => onPress(task)}>
      {/* Priority Color Bar */}
      <View
        style={[
          styles.priorityBar,
          {backgroundColor: getPriorityColor()},
        ]}
      />

      <Card.Content style={styles.cardContent}>
        <View style={styles.container}>
          {/* Status Icon */}
          <View style={styles.statusSection}>
            <TouchableOpacity
              onPress={() => onToggleComplete(task.id)}
              style={styles.statusIconContainer}>
              {task.completed ? (
                <View style={styles.completedIcon}>
                  <Text style={styles.completedIconText}>✓</Text>
                </View>
              ) : (
                <View style={styles.pendingIcon} />
              )}
            </TouchableOpacity>
          </View>

          {/* Content Section */}
          <View style={styles.contentSection}>
            <Text
              variant="titleMedium"
              style={[
                styles.title,
                task.completed && styles.completedText,
              ]}>
              {task.title}
            </Text>

            {task.description && (
              <Text
                variant="bodySmall"
                style={[
                  styles.description,
                  task.completed && styles.completedText,
                ]}
                numberOfLines={2}>
                {task.description}
              </Text>
            )}

            <View style={styles.metaContainer}>
              <PriorityBadge priority={task.priority} size="small" />
              <View style={styles.deadlineContainer}>
                <Text
                  variant="labelSmall"
                  style={[
                    styles.deadline,
                    deadlineOverdue && styles.overdueText,
                  ]}>
                  {formatDeadline(task.deadline)}
                </Text>
              </View>
            </View>
          </View>

          {/* Delete Button */}
          <View style={styles.actionSection}>
            <IconButton
              icon="delete-outline"
              iconColor={colors.error}
              size={22}
              onPress={() => onDelete(task.id)}
              style={styles.deleteButton}
            />
          </View>
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  completedCard: {
    opacity: 0.7,
    backgroundColor: '#F5F5F5',
  },
  priorityBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  cardContent: {
    paddingLeft: 12,
    paddingRight: 8,
    paddingVertical: 12,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  statusSection: {
    paddingTop: 2,
    marginRight: 12,
  },
  statusIconContainer: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.completed,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedIconText: {
    color: colors.onPrimary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  pendingIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.pending,
    backgroundColor: 'transparent',
  },
  contentSection: {
    flex: 1,
    marginRight: 8,
  },
  actionSection: {
    justifyContent: 'flex-start',
    marginTop: -8,
  },
  title: {
    color: colors.textPrimary,
    marginBottom: 4,
    fontWeight: '600',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
  },
  description: {
    color: colors.textSecondary,
    marginBottom: 8,
    lineHeight: 18,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
  },
  deadlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deadline: {
    color: colors.textSecondary,
  },
  overdueText: {
    color: colors.error,
    fontWeight: 'bold',
  },
  deleteButton: {
    margin: 0,
  },
});

export default TaskItem;
