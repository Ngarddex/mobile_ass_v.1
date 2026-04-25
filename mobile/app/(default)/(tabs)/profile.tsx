
import React from 'react';
import { View, Text, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { useAuth } from '@/contexts/auth-context';
import { Ionicons } from '@expo/vector-icons'; // Optional: for icons

export default function Profile() {
  const { logout, user } = useAuth();

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 px-6 pt-10">
        
        {/* Header / Avatar Section */}
        <View className="items-center mb-8">
          <View className="relative">
            <View className="w-32 h-32 rounded-full border-4 border-white shadow-sm overflow-hidden bg-gray-200">
              {user?.image ? (
                <Image
                  source={{ uri: `http://127.0.0.1:8000/storage/${user.image}` }}
                  className="w-full h-full"
                />
              ) : (
                <View className="flex-1 items-center justify-center">
                  <Text className="text-gray-400 text-xs font-bold">NO PHOTO</Text>
                </View>
              )}
            </View>
            
          </View>
          
          <Text className="text-2xl font-bold mt-4 text-gray-800">{user?.name || 'Guest User'}</Text>
          <Text className="text-gray-500 font-medium">{user?.email}</Text>
        </View>

        {/* Info Card */}
        <View className="bg-white rounded-3xl p-6 shadow-sm mb-6">
          <View className="flex-row items-center border-b border-gray-100 pb-4 mb-4">
             <View className="bg-blue-50 p-2 rounded-lg mr-4">
                <Text>👤</Text> 
             </View>
             <View>
               <Text className="text-gray-400 text-xs uppercase font-bold tracking-widest">Full Name</Text>
               <Text className="text-gray-800 text-base font-semibold">{user?.name}</Text>
             </View>
          </View>

          <View className="flex-row items-center">
             <View className="bg-green-50 p-2 rounded-lg mr-4">
                <Text>✉️</Text>
             </View>
             <View>
               <Text className="text-gray-400 text-xs uppercase font-bold tracking-widest">Email Address</Text>
               <Text className="text-gray-800 text-base font-semibold">{user?.email}</Text>
             </View>
          </View>
        </View>

        {/* Actions */}
        <TouchableOpacity
          onPress={logout}
          activeOpacity={0.8}
          className="h-14 rounded-2xl bg-red-300 flex-row items-center justify-center mt-auto mb-10"
        >
          <Text className="text-red-500 font-bold text-lg">mo-uli</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}