import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registrationSchema, RegistrationFormData } from "../../../utils/validators";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  ActivityIndicator,
  Alert
} from "react-native";
import { authApi } from "../../../api/auth";
import { ScreenWrapper } from "@/src/components/layout/ScreenWrapper";

export default function RegistrationScreen() {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  const { control, handleSubmit, formState: { errors } } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { username: "", email: "", password: "" }
  });

  const onSubmit = async (data: RegistrationFormData) => {
    try {
      setIsLoading(true);
      const res = await authApi.register({
        username: data.username.trim(),
        email: data.email.trim().toLowerCase(),
        password: data.password,
        role: "USER"
      });

      if (res.success) {
        Alert.alert("Success", "Account created successfully. Please login.");
        router.replace("/(auth)/login");
      }
    } catch (error: any) {
      console.error(error);
      Alert.alert(
        "Registration Failed",
        error?.response?.data?.message || "An unexpected error occurred."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenWrapper withScroll={true} className="px-6 py-1">
      <View className="mb-10 mt-4 flex-row items-center justify-between">
        <Text className="text-xl font-bold tracking-widest text-[#a3b18a]">
          SCHOLAR LMS
        </Text>
      </View>

      <View>
        <Text className="mb-2 text-sm font-semibold tracking-[0.2em] text-[#888888]">
          REGISTRATION
        </Text>
        <Text className="mb-4 text-4xl font-light leading-tight text-white">
          Create Account
        </Text>
        <Text className="mb-10 text-base leading-relaxed text-[#a0a0a0]">
          Join our community of scholars and curators. Start your journey
          today.
        </Text>

        <View className="gap-5">
          <View>
            <Text className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#a0a0a0]">
              Username
            </Text>
            <Controller
              control={control}
              name="username"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  className={`h-14 rounded-lg bg-[#2a2a2a] px-4 text-base text-white border ${errors.username ? "border-red-500" : focusedInput === "username" ? "border-[#a3b18a]" : "border-transparent"
                    }`}
                  placeholder="Enter Your Username"
                  placeholderTextColor="#6b7280"
                  autoCapitalize="none"
                  value={value}
                  onChangeText={onChange}
                  onFocus={() => setFocusedInput("username")}
                  onBlur={() => { onBlur(); setFocusedInput(null); }}
                />
              )}
            />
            {errors.username && <Text className="mt-1 text-xs text-red-500">{errors.username.message}</Text>}
          </View>

          <View>
            <Text className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#a0a0a0]">
              Email Address
            </Text>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  className={`h-14 rounded-lg bg-[#2a2a2a] px-4 text-base text-white border ${errors.email ? "border-red-500" : focusedInput === "email" ? "border-[#a3b18a]" : "border-transparent"
                    }`}
                  placeholder="Enter Your Email"
                  placeholderTextColor="#6b7280"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  value={value}
                  onChangeText={onChange}
                  onFocus={() => setFocusedInput("email")}
                  onBlur={() => { onBlur(); setFocusedInput(null); }}
                />
              )}
            />
            {errors.email && <Text className="mt-1 text-xs text-red-500">{errors.email.message}</Text>}
          </View>

          <View>
            <Text className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#a0a0a0]">
              Password
            </Text>
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  className={`h-14 rounded-lg bg-[#2a2a2a] px-4 text-base text-white border ${errors.password ? "border-red-500" : focusedInput === "password" ? "border-[#a3b18a]" : "border-transparent"
                    }`}
                  placeholder="Enter Your Password"
                  placeholderTextColor="#6b7280"
                  secureTextEntry
                  autoCapitalize="none"
                  value={value}
                  onChangeText={onChange}
                  onFocus={() => setFocusedInput("password")}
                  onBlur={() => { onBlur(); setFocusedInput(null); }}
                />
              )}
            />
            {errors.password && <Text className="mt-1 text-xs text-red-500">{errors.password.message}</Text>}
          </View>

          <View>
            <Text className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#a0a0a0]">
              Account Role
            </Text>
            <View className="h-14 flex-row items-center justify-between rounded-lg bg-[#2a2a2a] px-4">
              <Text className="text-base text-white">USER</Text>
              <Ionicons name="chevron-down" size={20} color="#6b7280" />
            </View>
          </View>

          <TouchableOpacity
            onPress={handleSubmit(onSubmit)}
            disabled={isLoading}
            className="mt-4 flex-h-14 h-14 flex-row items-center justify-center rounded-lg bg-[#a3b18a] opacity-90 active:opacity-100 disabled:opacity-50"
          >
            {isLoading ? (
              <ActivityIndicator color="#1e1e1e" />
            ) : (
              <Text className="text-center text-sm font-bold uppercase tracking-wider text-[#1e1e1e]">
                Register
              </Text>
            )}
          </TouchableOpacity>

          <View className="mt-4 flex-row justify-center space-x-2">
            <Text className="text-md text-[#a0a0a0]">Already have an account?</Text>
            <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
              <Text className="text-md font-bold text-[#a3b18a]">Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

    </ScreenWrapper>
  );
}
