import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {View} from 'react-native';
import {BookOpen, Home, Trophy, User2} from 'lucide-react-native';
import AdminHomeStack from '../stacks/Admin/AdminHomeStack';

const Tab = createBottomTabNavigator();

const icons: {[index: string]: any} = {
  AdminHome: Home,
  Feed: BookOpen,
  Rewards: Trophy,
  Profile: User2,
};

export const tabBarStyle = {
  borderTopWidth: 0,
  // backgroundColor: '#1A1616',
  backgroundColor: '#ffffff',

  paddingBottom: 10,
  height: 70,
  paddingHorizontal: 10,
};

const TabBarIcon = (focused: boolean, routeName: string) => {
  const IconSource = icons[routeName];
  if (focused) {
    return (
      <View>
        <IconSource width={25} height={25} color={'green'} />
      </View>
    );
  }
  return <IconSource width={25} height={25} color={'black'} />;
};

const screens = [{name: 'AdminHome', component: AdminHomeStack}];

export const AdminTabs = () => {
  return (
    <Tab.Navigator
      initialRouteName="AdminHome"
      screenOptions={({route}) => ({
        tabBarIcon: ({focused}) => TabBarIcon(focused, route.name),
        tabBarShowLabel: false,
        headerShown: false,
        tabBarStyle,
        lazy: true,
        tabBarHideOnKeyboard: true,
      })}>
      {screens.map((screen, index) => (
        <Tab.Screen
          key={index}
          name={screen.name}
          component={screen.component}
        />
      ))}
    </Tab.Navigator>
  );
};
