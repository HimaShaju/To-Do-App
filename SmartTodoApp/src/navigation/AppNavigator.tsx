import React, {useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {IconButton} from 'react-native-paper';
import HomeScreen from '../screens/HomeScreen';
import AddTaskScreen from '../screens/AddTaskScreen';
import AuthNavigator from './AuthNavigator';
import {useAppSelector, useAppDispatch} from '../store/hooks';
import {setUser} from '../store/authSlice';
import {onAuthStateChanged} from '../services/firebaseConfig';
import {Task} from '../models/Task';
import {colors} from '../theme/colors';
import {signOut} from '../store/authSlice';

export type RootStackParamList = {
  Home: undefined;
  AddTask: {task?: Task};
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(user => {
      dispatch(setUser(user));
    });

    return () => unsubscribe();
  }, [dispatch]);

  const handleSignOut = () => {
    dispatch(signOut());
  };

  if (!isAuthenticated) {
    return (
      <NavigationContainer>
        <AuthNavigator />
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: colors.onPrimary,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'Smart Todo',
            headerRight: () => (
              <IconButton
                icon="logout"
                iconColor={colors.onPrimary}
                size={24}
                onPress={handleSignOut}
              />
            ),
          }}
        />
        <Stack.Screen
          name="AddTask"
          component={AddTaskScreen}
          options={{
            title: 'Add Task',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
