import {createNativeStackNavigator} from '@react-navigation/native-stack';
import UserDashboard from '../../../screens/User/UserDashboard';

const Stack = createNativeStackNavigator();

const UserHomeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        statusBarColor: 'white',
        statusBarStyle: 'dark',
      }}>
      <Stack.Screen name="UserDashboard" component={UserDashboard} />
    </Stack.Navigator>
  );
};

export default UserHomeStack;
