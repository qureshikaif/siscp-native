import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import {Leaf} from 'lucide-react-native';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import {NavigationProp, useNavigation} from '@react-navigation/native';

type NavigationType = {
  LoginUser: undefined;
};

const SignupUser = () => {
  const navigation = useNavigation<NavigationProp<NavigationType>>();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    try {
      setLoading(true);
      // Create user with email and password
      const userCredential = await auth().createUserWithEmailAndPassword(
        email,
        password,
      );
      const user = userCredential.user;

      // Update user profile with username
      await user.updateProfile({displayName: username});

      // Store user data in Firestore
      await firestore().collection('users').doc(user.uid).set({
        email: user.email,
        username: username,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });
      setLoading(false);
      Alert.alert('Success', 'Your account has been created successfully');
      navigation.navigate('LoginUser');
    } catch (error: any) {
      setLoading(false);
      Alert.alert('Signup Error', error.message);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="h-screen">
      <ScrollView className="flex-grow">
        <View className="h-full flex items-center p-5 bg-white">
          <View className="h-28" />
          <Leaf size={100} color={'green'} />
          <Text className="text-black text-2xl text-center font-semibold font-lato-bold mt-5">
            Smart Irrigation System & Crop Prediction
          </Text>
          <View className="h-10" />
          <Text className="text-black text-xl font-lato-bold mb-4">
            User Signup
          </Text>
          <TextInput
            className="w-full h-14 border border-gray-300 rounded-lg p-3 mb-4 text-lg text-black"
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            keyboardType="default"
            autoCapitalize="none"
            placeholderTextColor={'black'}
          />
          <TextInput
            className="w-full h-14 border border-gray-300 rounded-lg p-3 mb-4 text-lg text-black"
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor={'black'}
          />
          <TextInput
            className="w-full h-14 border border-gray-300 rounded-lg p-3 mb-6 text-lg text-black"
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            placeholderTextColor={'black'}
          />
          <Pressable
            onPress={handleSignup}
            android_ripple={{color: 'gray'}}
            className="w-full h-14 bg-green-500 rounded-lg flex items-center justify-center font-lato-bold">
            {loading ? (
              <ActivityIndicator size="large" color="#fff" />
            ) : (
              <Text className="text-white text-lg font-semibold">Signup</Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignupUser;
