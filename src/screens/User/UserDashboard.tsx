import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {
  Flame,
  GlassWater,
  Leaf,
  MessageCircleWarning,
  Thermometer,
} from 'lucide-react-native';
import TextRegular from '../../components/ui/TextRegular';

const UserDashboard = () => {
  return (
    <View className="h-full bg-gray-100 p-5">
      <Text className="text-2xl font-semibold text-center mb-5 text-black">
        Live Sensor Data
      </Text>
      <View className="flex items-center mb-10">
        <View className="bg-yellow-200 p-5 rounded-full">
          <Leaf size={40} color={'green'} />
        </View>
        <TextRegular className="TextRegular-lg mt-2" text="Humidity: 26" />
      </View>
      <View className="flex flex-row flex-wrap justify-around">
        <TouchableOpacity className="bg-red-200 p-5 rounded-full items-center mb-5">
          <Thermometer size={40} color={'red'} />
          <TextRegular className="TextRegular-lg mt-2" text="Temperature: 32" />
        </TouchableOpacity>
        <TouchableOpacity className="bg-green-200 p-5 rounded-full items-center mb-5">
          <GlassWater size={40} color={'green'} />
          <TextRegular className="text-lg mt-2" text="Soil Moisture: 30" />
        </TouchableOpacity>
        <TouchableOpacity className="bg-gray-200 p-5 rounded-full items-center mb-5">
          <Thermometer size={40} color={'gray'} />
          <TextRegular className="text-lg mt-2" text="Soil Temp: 19" />
        </TouchableOpacity>
        <TouchableOpacity className="bg-purple-200 p-5 rounded-full items-center mb-5">
          <GlassWater size={40} color={'purple'} />
          <TextRegular className="text-lg mt-2" text="Soil PH: 2" />
        </TouchableOpacity>
        <TouchableOpacity className="bg-blue-200 p-5 rounded-full items-center mb-5">
          <MessageCircleWarning size={40} color={'blue'} />
          <TextRegular className="text-lg mt-2" text="Intrusion: False" />
        </TouchableOpacity>
        <TouchableOpacity className="bg-red-200 p-5 rounded-full items-center mb-5">
          <Flame size={40} color={'red'} />
          <TextRegular className="text-lg mt-2" text="Fire: False" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default UserDashboard;
