import React, {useState, useEffect} from 'react';
import {View, Text, Pressable, Alert} from 'react-native';
import {
  Flame,
  GlassWater,
  Leaf,
  MessageCircleWarning,
  Thermometer,
} from 'lucide-react-native';
import auth from '@react-native-firebase/auth';
import TextRegular from '../../components/ui/TextRegular';
import {useStore} from '../../store';

const AdminDashboard = () => {
  const store = useStore();
  const [userEmail, setUserEmail] = useState<string | null>('');

  useEffect(() => {
    const user = auth().currentUser;
    if (user) {
      setUserEmail(user.displayName);
    }
  }, []);

  const handleLogout = async () => {
    try {
      await auth().signOut();
      store.setRole('');
      store.setAuthenticated(false);
      Alert.alert('Logout Successful', 'You have been logged out.');
    } catch (error: any) {
      Alert.alert('Logout Error', error.message);
    }
  };

  return (
    <View className="h-full bg-gray-100 p-5">
      <Text className="text-2xl font-semibold text-center mb-5 text-black">
        Live Sensor Data
      </Text>
      {userEmail ? (
        <Text className="text-xl font-semibold text-center mb-5 text-black">
          Welcome, {userEmail}
        </Text>
      ) : null}

      <View className="flex items-center mb-10">
        <View className="bg-yellow-200 p-5 rounded-full">
          <Leaf size={40} color={'green'} />
        </View>
        <TextRegular className="TextRegular-lg mt-2" text="Humidity: 26" />
      </View>
      <View className="flex flex-row flex-wrap justify-around">
        <Pressable className="bg-red-200 p-5 rounded-full items-center mb-5">
          <Thermometer size={40} color={'red'} />
          <TextRegular className="TextRegular-lg mt-2" text="Temperature: 32" />
        </Pressable>
        <Pressable className="bg-green-200 p-5 rounded-full items-center mb-5">
          <GlassWater size={40} color={'green'} />
          <TextRegular className="text-lg mt-2" text="Soil Moisture: 30" />
        </Pressable>
        <Pressable className="bg-gray-200 p-5 rounded-full items-center mb-5">
          <Thermometer size={40} color={'gray'} />
          <TextRegular className="text-lg mt-2" text="Soil Temp: 19" />
        </Pressable>
        <Pressable className="bg-purple-200 p-5 rounded-full items-center mb-5">
          <GlassWater size={40} color={'purple'} />
          <TextRegular className="text-lg mt-2" text="Soil PH: 2" />
        </Pressable>
        <Pressable className="bg-blue-200 p-5 rounded-full items-center mb-5">
          <MessageCircleWarning size={40} color={'blue'} />
          <TextRegular className="text-lg mt-2" text="Intrusion: False" />
        </Pressable>
        <Pressable className="bg-red-200 p-5 rounded-full items-center mb-5">
          <Flame size={40} color={'red'} />
          <TextRegular className="text-lg mt-2" text="Fire: False" />
        </Pressable>
        <Pressable
          onPress={handleLogout}
          className="w-full h-14 bg-red-400 rounded-lg flex items-center justify-center font-lato-bold mb-5">
          <Text className="text-white text-lg font-semibold">Logout</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default AdminDashboard;
