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

const stats = [
  {
    title: 'Temperature',
    value: '32',
    className: 'bg-red-200',
    icon: <Thermometer size={40} color={'red'} />,
  },
  {
    title: 'Soil Moisture',
    value: '30',
    className: 'bg-green-200',
    icon: <GlassWater size={40} color={'green'} />,
  },
  {
    title: 'Soil Temp',
    value: '19',
    className: 'bg-gray-200',
    icon: <Thermometer size={40} color={'gray'} />,
  },
  {
    title: 'Soil PH',
    value: '2',
    className: 'bg-purple-200',
    icon: <GlassWater size={40} color={'purple'} />,
  },
  {
    title: 'Intrusion',
    value: 'False',
    className: 'bg-blue-200',
    icon: <MessageCircleWarning size={40} color={'blue'} />,
  },
  {
    title: 'Fire',
    value: 'False',
    className: 'bg-red-200',
    icon: <Flame size={40} color={'red'} />,
  },
];

const UserDashboard = () => {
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
    <View className="flex-1 bg-gray-100 p-5">
      <Text className="text-2xl font-lato-bold text-center mb-5 text-black">
        Live Sensor Data
      </Text>
      {userEmail && (
        <TextRegular
          className="text-2xl font-semibold text-center mb-10 text-black"
          text={`Welcome, ${userEmail}`}
        />
      )}

      <View className="flex items-center mb-10">
        <View className="bg-yellow-200 p-5 rounded-full size-28 flex items-center justify-center">
          <Leaf size={40} color={'green'} />
        </View>
        <TextRegular className="text-xs mt-2" text="Humidity: 26" />
      </View>

      <View className="flex-1 flex flex-row flex-wrap justify-around mb-5">
        {stats.map((stat, index) => (
          <Pressable
            key={index}
            className={`${stat.className} p-5 rounded-full items-center justify-center size-28 mb-10`}>
            {stat.icon}
            <TextRegular
              className="text-xs text-center"
              text={`${stat.title}: ${stat.value}`}
            />
          </Pressable>
        ))}
      </View>

      <Pressable
        android_ripple={{color: 'gray'}}
        onPress={handleLogout}
        className="w-full h-14 bg-red-400 rounded-lg flex items-center justify-center font-lato-bold mb-5">
        <Text className="text-white text-lg font-lato-bold">Logout</Text>
      </Pressable>
    </View>
  );
};

export default UserDashboard;
