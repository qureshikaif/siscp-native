import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import HomeStack from './HomeStack';
import {UserTabs} from '../tabs/UserTabs';
import {AdminTabs} from '../tabs/AdminTabs';
import {useStore} from '../../store';

const Stack = createNativeStackNavigator();

const MainStack = () => {
  const store = useStore();

  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {!store.isAuthenticated ? (
        <Stack.Screen name="Main" component={HomeStack} />
      ) : store.role === 'Admin' ? (
        <Stack.Screen name="Admin" component={AdminTabs} />
      ) : (
        <Stack.Screen name="User" component={UserTabs} />
      )}
    </Stack.Navigator>
  );
};

export default MainStack;
