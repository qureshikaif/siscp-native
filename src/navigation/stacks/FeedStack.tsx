import {createNativeStackNavigator} from '@react-navigation/native-stack';
import FeedMain from '../../screens/Feed/FeedMain';

const Stack = createNativeStackNavigator();

const FeedStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        statusBarColor: 'white',
        statusBarStyle: 'dark',
      }}>
      <Stack.Screen name="FeedMain" component={FeedMain} />
    </Stack.Navigator>
  );
};

export default FeedStack;
