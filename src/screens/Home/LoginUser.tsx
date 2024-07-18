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
  ActivityIndicator,
} from 'react-native';
import {Leaf, Mail, Lock} from 'lucide-react-native';
import auth from '@react-native-firebase/auth';
import {useStore} from '../../store';

const LoginUser = () => {
  const store = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      // Sign in with email and password
      await auth().signInWithEmailAndPassword(email, password);
      setLoading(false);
      Alert.alert('Login Successful', 'Welcome back!');
      store.setRole('user');
      store.setAuthenticated(true);
    } catch (error: any) {
      // Handle errors here
      setLoading(false);
      if (error.code === 'auth/user-not-found') {
        Alert.alert('Login Error', 'User not found. Please check your email.');
      } else if (error.code === 'auth/invalid-credential') {
        Alert.alert('Login Error', 'Incorrect password. Please try again.');
      } else {
        Alert.alert('Login Error', error.message);
      }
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
            User Login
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
            {loading ? (
              <ActivityIndicator size="large" color="#fff" />
            ) : (
              <Text className="text-white text-lg font-semibold">Login</Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginUser;
