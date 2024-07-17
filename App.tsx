import './global.css';
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaView} from 'react-native';
import {RootTabs} from './src/navigation/tabs/RootTabs';

function App(): React.JSX.Element {
  return (
    <NavigationContainer>
      <SafeAreaView className="h-screen bg-blue-200">
        <RootTabs />
      </SafeAreaView>
    </NavigationContainer>
  );
}

export default App;
