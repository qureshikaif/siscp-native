import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import {Leaf, Lock, Mail} from 'lucide-react-native';
import {useStore} from '../../store';

const LoginAdmin = () => {
  const store = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email === 'admin' && password === 'admin') {
      Alert.alert('Login Successful', 'You are now logged in as admin.');
      store.setRole('Admin');
      store.setAuthenticated(true);
    } else {
      Alert.alert('Login Failed', 'Invalid email or password.');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="h-screen">
      <ScrollView className="flex-grow">
        <View className="h-screen flex items-center p-5 bg-white">
          <View className="h-28" />
          <Leaf size={100} color={'green'} />
          <Text className="text-black text-2xl text-center font-semibold font-lato-bold mt-5">
            Smart Irrigation System & Crop Prediction
          </Text>
          <View className="h-10" />
          <Text className="text-black text-xl font-lato-bold mb-4">
            Admin Login
          </Text>
          <View className="w-full h-14 border border-gray-300 rounded-lg flex flex-row items-center mb-4 p-3">
            <Mail color="black" />
            <TextInput
              className="flex-1 ml-3 h-14 text-lg text-black"
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={'black'}
            />
          </View>
          <View className="w-full h-14 border border-gray-300 rounded-lg flex flex-row items-center mb-6 p-3">
            <Lock color="black" />
            <TextInput
              className="flex-1 h-14 ml-3 text-lg text-black"
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              placeholderTextColor={'black'}
            />
          </View>
          <Pressable
            onPress={handleLogin}
            android_ripple={{color: 'gray'}}
            className="w-full h-14 bg-green-500 rounded-lg flex items-center justify-center font-lato-bold">
            <Text className="text-white text-lg font-semibold">Login</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginAdmin;
