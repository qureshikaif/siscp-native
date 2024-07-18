import React, {useState, useEffect} from 'react';
import {View, Text, Alert, FlatList, Pressable} from 'react-native';
import {useStore} from '../../store';
import firestore from '@react-native-firebase/firestore';

const AdminDashboard = () => {
  const store = useStore();
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersCollection = await firestore().collection('users').get();
        const usersList = usersCollection.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setUsers(usersList);
      } catch (error) {
        Alert.alert('Error', 'Failed to fetch users');
      }
    };

    fetchUsers();
  }, []);

  const handleLogout = async () => {
    try {
      store.setRole('');
      store.setAuthenticated(false);
      Alert.alert('Logout Successful', 'You have been logged out.');
    } catch (error: any) {
      Alert.alert('Logout Error', error.message);
    }
  };

  return (
    <View className="h-full bg-gray-100 p-5">
      <Text className="text-2xl font-lato-bold text-center mb-5 text-black">
        All Users
      </Text>
      <Text className="text-xl font-lato-bold text-center mb-5 text-black">
        Welcome, Admin
      </Text>
      <FlatList
        data={users}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View className="bg-white p-4 mb-2 rounded-lg">
            <Text className="text-lg text-black font-lato-regular">
              Email: {item.email}
            </Text>
            <Text className="text-sm text-gray-600 font-lato-regular">
              Username: {item.username}
            </Text>
            <Text className="text-sm text-gray-600 font-lato-regular">
              Created At: {item.createdAt?.toDate().toLocaleString()}
            </Text>
          </View>
        )}
      />
      <Pressable
        android_ripple={{color: 'gray'}}
        onPress={handleLogout}
        className="w-full h-14 bg-red-400 rounded-lg flex items-center justify-center mb-5">
        <Text className="text-white text-lg font-lato-bold">Logout</Text>
      </Pressable>
    </View>
  );
};

export default AdminDashboard;
