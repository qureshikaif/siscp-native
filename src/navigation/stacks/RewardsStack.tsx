import {createNativeStackNavigator} from '@react-navigation/native-stack';
import RewardsMain from '../../screens/Rewards/RewardsMain';

const Stack = createNativeStackNavigator();

const RewardsStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        statusBarColor: 'white',
        statusBarStyle: 'dark',
      }}>
      <Stack.Screen name="RewardsMain" component={RewardsMain} />
    </Stack.Navigator>
  );
};

export default RewardsStack;
