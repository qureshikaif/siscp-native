import './global.css';
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaView} from 'react-native';
import MainStack from './src/navigation/stacks/MainStack';

function App(): React.JSX.Element {
  return (
    <NavigationContainer>
      <SafeAreaView className="h-screen bg-blue-200">
        <MainStack />
      </SafeAreaView>
    </NavigationContainer>
  );
}

export default App;
