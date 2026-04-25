import { useAuth } from "@/contexts/auth-context";
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (!validate()) return;
    login({ email, password });
  };

  return (

    
    
    <View className="flex-1 items-center justify-center p-4 bg-black/30 ">
      <View className=" bg-red-300 rounded-full shadow-md p-4 w-full gap-6">
        <Text className="text-xl font-bold text-center">All About hOtdoggo!!!</Text>

        
        <View>
          <TextInput
            value={email}
            onChangeText={setEmail}
            className="h-12 px-4 border rounded-full bg-yellow-300 "
            placeholder="email gamita"
            
            autoCapitalize="none"
          />
          {errors.email && (
            <Text className="text-red-500 text-sm mt-1  ">{errors.email}</Text>
          )}
        </View>

       
        <View>
          <TextInput 
            value={password}
            onChangeText={setPassword}
            className="h-12 px-4 border rounded-full bg-white "
            placeholder="password nimo "
            secureTextEntry
          />
          {errors.password && (
            <Text className="text-red-500 text-sm mt-1">{errors.password}</Text>
          )}
        </View>

        <TouchableOpacity
          onPress={handleLogin}
          className="h-12 rounded-full bg-green-500 items-center justify-center"
        >
          <Text className="text-white font-bold">Mag sulod</Text>
        </TouchableOpacity>

        
          <View className="flex-row justify-center">
            <Text className="text-gray-500">wala pakay account? </Text>
            <TouchableOpacity onPress={() => router.push("/register")}>
              <Text className="text-blue-500 font-bold">Register Diri</Text>
            </TouchableOpacity>
          </View>
      </View>
    </View>
  );
}