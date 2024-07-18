import {View, Text, Alert} from 'react-native';
import {useStore} from '../../store';

const AdminDashboard = () => {
  const store = useStore();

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
      <Text className="text-2xl font-semibold text-center mb-5 text-black">
        User Data
      </Text>
      <Text className="text-xl font-semibold text-center mb-5 text-black">
        Welcome, Admin
      </Text>
    </View>
  );
};

export default AdminDashboard;
