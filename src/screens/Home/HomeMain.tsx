import {View, Text, Pressable, ImageBackground} from 'react-native';
import {Leaf} from 'lucide-react-native';
import {NavigationProp, useNavigation} from '@react-navigation/native';

const BackgroundImage = require('../../assets/images/bg-2-blur.jpg');

type NavigationType = {
  LoginAdmin: undefined;
  LoginUser: undefined;
  SignupUser: undefined;
};

const HomeMain = () => {
  const navigation = useNavigation<NavigationProp<NavigationType>>();
  return (
    <ImageBackground source={BackgroundImage}>
      <View className="h-screen flex items-center p-5 justify-center">
        <Leaf size={100} color={'white'} />
        <Text className="text-white text-4xl text-center font-lato-black">
          Smart Irrigation System & Crop Prediction
        </Text>
        <View className="h-10" />
        <View className="flex flex-row gap-4">
          <Pressable
            onPress={() => navigation.navigate('LoginUser')}
            className="p-4 rounded-lg bg-green-600"
            android_ripple={{color: 'gray'}}>
            <Text className="text-white font-lato-bold text-lg">
              Login as user
            </Text>
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate('LoginAdmin')}
            className="p-4 rounded-lg bg-green-600"
            android_ripple={{color: 'gray'}}>
            <Text className="text-white font-lato-bold text-lg">
              Login as admin
            </Text>
          </Pressable>
        </View>
        <Text className="text-center text-white text-2xl py-4 font-lato-bold">
          OR
        </Text>
        <Pressable
          onPress={() => navigation.navigate('SignupUser')}
          className="py-4 px-16 rounded-lg bg-green-600"
          android_ripple={{color: 'gray'}}>
          <Text className="text-white font-lato-bold text-lg">
            Create a new account
          </Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
};

export default HomeMain;
