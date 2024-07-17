import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ProfileMain from '../../screens/Profile/ProfileMain';

const Stack = createNativeStackNavigator();

const ProfileStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        statusBarColor: 'white',
        statusBarStyle: 'dark',
      }}>
      <Stack.Screen name="ProfileMain" component={ProfileMain} />
    </Stack.Navigator>
  );
};

export default ProfileStack;
