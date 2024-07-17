import {View, Text, Button} from 'react-native';
import React from 'react';
// import {useNavigation} from '@react-navigation/native';

// type NavigationType = {};

const HomeMain = () => {
  // const navigation = useNavigation();
  return (
    <View className="h-screen flex items-center py-5">
      <View className="flex">
        <Button title="Login as user" />
        <Text className="text-center">or</Text>
        <Button title="Login as admin" />
      </View>
    </View>
  );
};

export default HomeMain;
