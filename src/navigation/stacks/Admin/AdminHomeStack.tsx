import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AdminDashboard from '../../../screens/Admin/AdminDashboard';

const Stack = createNativeStackNavigator();

const AdminHomeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        statusBarColor: 'white',
        statusBarStyle: 'dark',
      }}>
      <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
    </Stack.Navigator>
  );
};

export default AdminHomeStack;
