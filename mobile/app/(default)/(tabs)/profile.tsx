import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import { useAuth } from "@/contexts/auth-context";

export default function Profile() {
  const { logout, user } = useAuth(); 

  return (
    <View className="flex-1 p-4 gap-4">

      {/* Profile Image */}
      {user?.image && (
        <Image
          source={{ uri: `http://127.0.0.1:8000/storage/${user.image}` }}
          style={{ width: 100, height: 100 }}
        />
      )}

      <Text>Name: {user?.name}</Text>
      <Text>Email: {user?.email}</Text>

      <TouchableOpacity
        onPress={logout}
        className="h-12 rounded-full bg-blue-500 items-center justify-center"
      >
        <Text className="text-white font-bold">Logout</Text>
      </TouchableOpacity>

    </View>
  );
}