import {View, Text, Pressable} from 'react-native';
import {Leaf} from 'lucide-react-native';
import {NavigationProp, useNavigation} from '@react-navigation/native';

type NavigationType = {
  LoginAdmin: undefined;
  LoginUser: undefined;
};

const HomeMain = () => {
  const navigation = useNavigation<NavigationProp<NavigationType>>();
  return (
    <View className="h-screen flex items-center p-5 justify-center">
      <Leaf size={100} color={'green'} />
      <Text className="text-black text-2xl text-center font-semibold font-lato-bold">
        Smart Irrigation System & Crop Prediction
      </Text>
      <View className="h-10" />
      <View className="flex flex-row">
        <Pressable
          onPress={() => navigation.navigate('LoginUser')}
          className="p-4 rounded-lg bg-green-600"
          android_ripple={{color: 'gray'}}>
          <Text className="text-white font-lato-regular">Login as user</Text>
        </Pressable>
        <Text className="text-center">or</Text>
        <Pressable
          onPress={() => navigation.navigate('LoginAdmin')}
          className="p-4 rounded-lg bg-green-600"
          android_ripple={{color: 'gray'}}>
          <Text className="text-white font-lato-regular">Login as admin</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default HomeMain;
