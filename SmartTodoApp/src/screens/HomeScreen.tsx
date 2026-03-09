import React, {useState} from 'react';
import {View, StyleSheet, FlatList} from 'react-native';
import {Text, FAB, Searchbar, Chip} from 'react-native-paper';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';
import {useAppSelector, useAppDispatch} from '../store/hooks';
import {toggleComplete, deleteTask} from '../store/taskSlice';
import TaskItem from '../components/TaskItem';
import {Task} from '../models/Task';
import {colors} from '../theme/colors';
import {sortByDeadline} from '../utils/deadlineSort';
import {sortByPriority, sortTasksComprehensive} from '../utils/prioritySort';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

type FilterType = 'all' | 'active' | 'completed';
type SortType = 'smart' | 'deadline' | 'priority';

const HomeScreen: React.FC<HomeScreenProps> = ({navigation}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [sortBy, setSortBy] = useState<SortType>('smart');

  const dispatch = useAppDispatch();
  const tasks = useAppSelector(state => state.tasks.tasks);
  const user = useAppSelector(state => state.auth.user);

  const handleToggleComplete = (taskId: string) => {
    dispatch(toggleComplete(taskId));
  };

  const handleDeleteTask = (taskId: string) => {
    dispatch(deleteTask(taskId));
  };

  const handleTaskPress = (task: Task) => {
    navigation.navigate('AddTask', {task});
  };

  const getFilteredTasks = (): Task[] => {
    let filtered = tasks.filter(task => task.userId === user?.uid);

    // Apply filter
    if (filter === 'active') {
      filtered = filtered.filter(task => !task.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter(task => task.completed);
    }

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(
        task =>
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.description?.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Apply sort
    if (sortBy === 'smart') {
      // Smart sort: Priority → Deadline → Creation Time
      return sortTasksComprehensive(filtered);
    } else if (sortBy === 'deadline') {
      return sortByDeadline(filtered);
    } else {
      return sortByPriority(filtered);
    }
  };

  const filteredTasks = getFilteredTasks();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.title}>
          My Tasks
        </Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <Searchbar
        placeholder="Search tasks..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      <View style={styles.filterContainer}>
        <Chip
          selected={filter === 'all'}
          onPress={() => setFilter('all')}
          style={styles.chip}>
          All
        </Chip>
        <Chip
          selected={filter === 'active'}
          onPress={() => setFilter('active')}
          style={styles.chip}>
          Active
        </Chip>
        <Chip
          selected={filter === 'completed'}
          onPress={() => setFilter('completed')}
          style={styles.chip}>
          Completed
        </Chip>
      </View>

      <View style={styles.sortContainer}>
        <Text variant="labelMedium" style={styles.sortLabel}>
          Sort by:
        </Text>
        <Chip
          selected={sortBy === 'smart'}
          onPress={() => setSortBy('smart')}
          style={styles.chip}
          icon="auto-fix">
          Smart
        </Chip>
        <Chip
          selected={sortBy === 'deadline'}
          onPress={() => setSortBy('deadline')}
          style={styles.chip}
          icon="calendar">
          Deadline
        </Chip>
        <Chip
          selected={sortBy === 'priority'}
          onPress={() => setSortBy('priority')}
          style={styles.chip}
          icon="flag">
          Priority
        </Chip>
      </View>

      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <TaskItem
            task={item}
            onToggleComplete={handleToggleComplete}
            onDelete={handleDeleteTask}
            onPress={handleTaskPress}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconContainer}>
              <Text style={styles.emptyIcon}>📝</Text>
            </View>
            <Text variant="headlineSmall" style={styles.emptyTitle}>
              No Tasks Yet
            </Text>
            <Text variant="bodyMedium" style={styles.emptyText}>
              Start organizing your day by creating your first task
            </Text>
            <Text variant="bodySmall" style={styles.emptyHint}>
              Tap the + button below to get started
            </Text>
          </View>
        }
      />

      <FAB
        icon="plus"
        style={styles.fab}
        color={colors.onPrimary}
        onPress={() => navigation.navigate('AddTask', {})}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 16,
    paddingTop: 24,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    color: colors.textPrimary,
    fontWeight: 'bold',
  },
  subtitle: {
    color: colors.textSecondary,
    marginTop: 4,
  },
  searchbar: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 12,
    elevation: 2,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 8,
    gap: 8,
  },
  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 8,
  },
  sortLabel: {
    color: colors.textSecondary,
    fontWeight: '600',
  },
  chip: {
    marginRight: 4,
  },
  listContent: {
    paddingBottom: 100,
    paddingTop: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 32,
  },
  emptyIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primaryLight + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyIcon: {
    fontSize: 48,
  },
  emptyTitle: {
    color: colors.textPrimary,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyText: {
    color: colors.textSecondary,
    marginBottom: 8,
    textAlign: 'center',
    lineHeight: 22,
  },
  emptyHint: {
    color: colors.textHint,
    textAlign: 'center',
    marginTop: 8,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: colors.primary,
    borderRadius: 28,
  },
});

export default HomeScreen;
