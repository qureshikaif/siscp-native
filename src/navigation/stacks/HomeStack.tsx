import {createNativeStackNavigator} from '@react-navigation/native-stack';
import HomeMain from '../../screens/Home/HomeMain';
import LoginAdmin from '../../screens/Home/LoginAdmin';
import LoginUser from '../../screens/Home/LoginUser';
import SignupUser from '../../screens/Home/SignupUser';

const Stack = createNativeStackNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        statusBarColor: 'green',
        statusBarStyle: 'light',
      }}>
      <Stack.Screen name="HomeMain" component={HomeMain} />
      <Stack.Screen name="LoginAdmin" component={LoginAdmin} />
      <Stack.Screen name="LoginUser" component={LoginUser} />
      <Stack.Screen name="SignupUser" component={SignupUser} />
    </Stack.Navigator>
  );
};

export default HomeStack;
