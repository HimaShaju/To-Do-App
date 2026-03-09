import React, {useState, useEffect} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import {
  Text,
  TextInput,
  Button,
  SegmentedButtons,
  Card,
  Snackbar,
} from 'react-native-paper';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RouteProp} from '@react-navigation/native';
import {RootStackParamList} from '../navigation/AppNavigator';
import {useAppDispatch, useAppSelector} from '../store/hooks';
import {addTask, updateTask} from '../store/taskSlice';
import {Priority} from '../models/Task';
import {colors} from '../theme/colors';
import moment from 'moment';

type AddTaskScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'AddTask'
>;

type AddTaskScreenRouteProp = RouteProp<RootStackParamList, 'AddTask'>;

interface AddTaskScreenProps {
  navigation: AddTaskScreenNavigationProp;
  route: AddTaskScreenRouteProp;
}

const AddTaskScreen: React.FC<AddTaskScreenProps> = ({navigation, route}) => {
  const {task} = route.params;
  const isEditing = !!task;

  // Form state
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [priority, setPriority] = useState<Priority>(
    task?.priority || Priority.MEDIUM,
  );
  const [deadlineDate, setDeadlineDate] = useState(
    task?.deadline ? moment(task.deadline).format('YYYY-MM-DD') : moment().add(1, 'day').format('YYYY-MM-DD'),
  );
  const [deadlineTime, setDeadlineTime] = useState(
    task?.deadline ? moment(task.deadline).format('HH:mm') : '23:59',
  );

  // Validation state
  const [titleError, setTitleError] = useState('');
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);

  useEffect(() => {
    navigation.setOptions({
      title: isEditing ? 'Edit Task' : 'Add Task',
    });
  }, [isEditing, navigation]);

  const handleTitleChange = (text: string) => {
    setTitle(text);
    if (text.trim()) {
      setTitleError('');
    }
  };

  const validateForm = (): boolean => {
    if (!title.trim()) {
      setTitleError('Title is required');
      return false;
    }

    // Validate date format
    if (!moment(deadlineDate, 'YYYY-MM-DD', true).isValid()) {
      setSnackbarMessage('Invalid date format. Use YYYY-MM-DD');
      setSnackbarVisible(true);
      return false;
    }

    // Validate time format
    if (!moment(deadlineTime, 'HH:mm', true).isValid()) {
      setSnackbarMessage('Invalid time format. Use HH:mm (24-hour)');
      setSnackbarVisible(true);
      return false;
    }

    return true;
  };

  const handleSave = () => {
    if (!validateForm()) {
      return;
    }

    // Combine date and time into ISO string
    const deadlineISO = moment(`${deadlineDate} ${deadlineTime}`, 'YYYY-MM-DD HH:mm').toISOString();

    if (isEditing && task) {
      // Update existing task
      dispatch(
        updateTask({
          id: task.id,
          title: title.trim(),
          description: description.trim(),
          priority,
          deadline: deadlineISO,
        }),
      );
    } else {
      // Add new task
      if (!user) {
        setSnackbarMessage('User not authenticated');
        setSnackbarVisible(true);
        return;
      }

      dispatch(
        addTask({
          title: title.trim(),
          description: description.trim(),
          priority,
          deadline: deadlineISO,
          userId: user.uid,
        }),
      );
    }

    // Navigate back to HomeScreen
    navigation.goBack();
  };

  const setQuickDeadline = (hours: number) => {
    const newDeadline = moment().add(hours, 'hours');
    setDeadlineDate(newDeadline.format('YYYY-MM-DD'));
    setDeadlineTime(newDeadline.format('HH:mm'));
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView 
        style={styles.scrollView}
        keyboardShouldPersistTaps="handled">
        <View style={styles.content}>
          {/* Title Input */}
          <TextInput
            label="Title *"
            value={title}
            onChangeText={handleTitleChange}
            mode="outlined"
            style={styles.input}
            placeholder="Enter task title"
            error={!!titleError}
            left={<TextInput.Icon icon="format-title" />}
          />
          {titleError ? (
            <Text style={styles.errorText}>{titleError}</Text>
          ) : null}

          {/* Description Input */}
          <TextInput
            label="Description"
            value={description}
            onChangeText={setDescription}
            mode="outlined"
            multiline
            numberOfLines={4}
            style={styles.input}
            placeholder="Enter task description"
            left={<TextInput.Icon icon="text" />}
          />

          {/* Priority Selection */}
          <Card style={styles.card}>
            <Card.Content>
              <Text variant="labelLarge" style={styles.sectionLabel}>
                Priority
              </Text>
              <SegmentedButtons
                value={priority}
                onValueChange={value => setPriority(value as Priority)}
                buttons={[
                  {
                    value: Priority.LOW,
                    label: 'Low',
                    icon: 'arrow-down',
                    style: priority === Priority.LOW && {
                      backgroundColor: colors.priorityLow,
                    },
                  },
                  {
                    value: Priority.MEDIUM,
                    label: 'Medium',
                    icon: 'minus',
                    style: priority === Priority.MEDIUM && {
                      backgroundColor: colors.priorityMedium,
                    },
                  },
                  {
                    value: Priority.HIGH,
                    label: 'High',
                    icon: 'arrow-up',
                    style: priority === Priority.HIGH && {
                      backgroundColor: colors.priorityHigh,
                    },
                  },
                ]}
              />
            </Card.Content>
          </Card>

          {/* Deadline Selection */}
          <Card style={styles.card}>
            <Card.Content>
              <Text variant="labelLarge" style={styles.sectionLabel}>
                Deadline
              </Text>

              {/* Quick Deadline Buttons */}
              <View style={styles.quickButtonsRow}>
                <Button
                  mode="outlined"
                  compact
                  onPress={() => setQuickDeadline(24)}
                  style={styles.quickButton}>
                  Tomorrow
                </Button>
                <Button
                  mode="outlined"
                  compact
                  onPress={() => setQuickDeadline(168)}
                  style={styles.quickButton}>
                  1 Week
                </Button>
                <Button
                  mode="outlined"
                  compact
                  onPress={() => setQuickDeadline(720)}
                  style={styles.quickButton}>
                  1 Month
                </Button>
              </View>

              {/* Date Input */}
              <TextInput
                label="Date *"
                value={deadlineDate}
                onChangeText={setDeadlineDate}
                mode="outlined"
                style={styles.dateTimeInput}
                placeholder="YYYY-MM-DD"
                left={<TextInput.Icon icon="calendar" />}
              />
              <Text variant="bodySmall" style={styles.hint}>
                Format: YYYY-MM-DD (e.g., {moment().format('YYYY-MM-DD')})
              </Text>

              {/* Time Input */}
              <TextInput
                label="Time *"
                value={deadlineTime}
                onChangeText={setDeadlineTime}
                mode="outlined"
                style={styles.dateTimeInput}
                placeholder="HH:mm"
                left={<TextInput.Icon icon="clock-outline" />}
              />
              <Text variant="bodySmall" style={styles.hint}>
                Format: HH:mm (24-hour, e.g., 14:30 or 23:59)
              </Text>

              {/* Preview */}
              <View style={styles.previewContainer}>
                <Text variant="bodySmall" style={styles.previewLabel}>
                  Preview:
                </Text>
                <Text variant="bodyMedium" style={styles.previewText}>
                  {moment(`${deadlineDate} ${deadlineTime}`, 'YYYY-MM-DD HH:mm').isValid()
                    ? moment(`${deadlineDate} ${deadlineTime}`, 'YYYY-MM-DD HH:mm').format('MMM DD, YYYY [at] h:mm A')
                    : 'Invalid date/time'}
                </Text>
              </View>
            </Card.Content>
          </Card>

          {/* Action Buttons */}
          <Button
            mode="contained"
            onPress={handleSave}
            disabled={!title.trim()}
            style={styles.saveButton}
            contentStyle={styles.buttonContent}
            icon={isEditing ? 'check' : 'plus'}>
            {isEditing ? 'Update Task' : 'Add Task'}
          </Button>

          {isEditing && (
            <Button
              mode="outlined"
              onPress={() => navigation.goBack()}
              style={styles.cancelButton}
              contentStyle={styles.buttonContent}>
              Cancel
            </Button>
          )}
        </View>
      </ScrollView>

      {/* Snackbar for errors */}
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        action={{
          label: 'OK',
          onPress: () => setSnackbarVisible(false),
        }}>
        {snackbarMessage}
      </Snackbar>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  input: {
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
  },
  errorText: {
    color: colors.error,
    fontSize: 12,
    marginBottom: 12,
    marginLeft: 12,
  },
  card: {
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  sectionLabel: {
    marginBottom: 12,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  quickButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  quickButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  dateTimeInput: {
    marginBottom: 4,
    backgroundColor: '#FFFFFF',
  },
  hint: {
    color: colors.textHint,
    marginBottom: 12,
    marginLeft: 12,
  },
  previewContainer: {
    backgroundColor: colors.background,
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  previewLabel: {
    color: colors.textSecondary,
    marginBottom: 4,
  },
  previewText: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  saveButton: {
    marginTop: 8,
    marginBottom: 12,
    borderRadius: 8,
  },
  cancelButton: {
    marginBottom: 12,
    borderRadius: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});

export default AddTaskScreen;
