import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormData } from "../../../utils/validators";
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
import { SafeAreaView } from "react-native-safe-area-context";
import { authApi } from "../../../api/auth";
import { useAuthStore } from "../../../store/useAuthStore";
import { ScreenWrapper } from "@/src/components/layout/ScreenWrapper";

export default function LoginScreen() {
    const router = useRouter();
    const setAuth = useAuthStore((state) => state.setAuth);

    const [isLoading, setIsLoading] = useState(false);
    const [focusedInput, setFocusedInput] = useState<string | null>(null);

    const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: "", password: "" }
    });

    const onSubmit = async (data: LoginFormData) => {
        try {
            setIsLoading(true);
            const res = await authApi.login({
                email: data.email.trim().toLowerCase(),
                username: data.email.trim().toLowerCase(), // API usually accepts username or email. We send both.
                password: data.password,
            });

            if (res.success && res.data) {
                await setAuth(res.data.user, res.data.accessToken);
                router.replace("/(main)/home");
            }
        } catch (error: any) {
            let errorMsg = "An unexpected error occurred.";
            if (error?.response?.data?.message) {
                errorMsg = error.response.data.message;
            } else if (error?.message) {
                // Ignore raw axios 404 strings for UX
                errorMsg = error.message.includes('404') ? "Invalid username or password." : error.message;
            }

            Alert.alert("Login Failed", errorMsg);
        } finally {
            setIsLoading(false);
        }

    };

    return (
        <ScreenWrapper withScroll={true} className="px-6 py-8">
            <View className="mb-10 mt-4 flex-row items-center gap-3">
                <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#2a2a2a]">
                    <Ionicons name="book" size={20} color="#a3b18a" />
                </View>
                <Text className="text-xl font-bold tracking-widest text-[#a3b18a]">
                    LMS PORTAL
                </Text>
            </View>

            <View>
                <Text className="mb-2 text-sm font-semibold tracking-[0.2em] text-[#888888]">
                    ACADEMIC GATEWAY
                </Text>
                <Text className="mb-4 text-4xl font-light leading-tight text-white">
                    Welcome to your{"\n"}curated learning.
                </Text>
                <Text className="mb-10 text-base leading-relaxed text-[#a0a0a0]">
                    Access your library and resume your{"\n"}journey into higher
                    discourse.
                </Text>

                <View className="gap-5">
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
                        <View className="mb-2 flex-row items-center justify-between">
                            <Text className="text-xs font-semibold uppercase tracking-wider text-[#a0a0a0]">
                                Password
                            </Text>
                            <TouchableOpacity>
                                <Text className="text-xs font-semibold text-[#a3b18a]">
                                    Forgot Password?
                                </Text>
                            </TouchableOpacity>
                        </View>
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

                    <TouchableOpacity
                        onPress={handleSubmit(onSubmit)}
                        disabled={isLoading}
                        className="mt-4 flex-h-14 h-14 flex-row items-center justify-center rounded-lg bg-[#a3b18a] opacity-90 active:opacity-100 disabled:opacity-50"
                    >
                        {isLoading ? (
                            <ActivityIndicator color="#1e1e1e" />
                        ) : (
                            <>
                                <Text className="mr-2 text-center text-sm font-bold uppercase tracking-wider text-[#1e1e1e]">
                                    Secure Login
                                </Text>
                                <Ionicons name="arrow-forward" size={18} color="#1e1e1e" />
                            </>
                        )}
                    </TouchableOpacity>
                </View>

                <View className="my-8 flex-row items-center">
                    <View className="flex-1 h-[1px] bg-[#333333]" />
                    <Text className="mx-4 text-xs font-semibold tracking-[0.1em] text-[#6b7280]">
                        OR CONTINUE WITH
                    </Text>
                    <View className="flex-1 h-[1px] bg-[#333333]" />
                </View>

                <TouchableOpacity
                    onPress={() => router.push("/(auth)/register")}
                    className="h-14 flex-row items-center justify-center rounded-lg border border-[#333333] bg-[#1e1e1e]"
                >
                    <Text className="text-sm font-bold uppercase tracking-wider text-white">
                        Register Account
                    </Text>
                </TouchableOpacity>
            </View>

            <View className="mt-8 items-center justify-end pb-4">
                <Text className="text-center text-xs leading-5 text-[#6b7280]">
                    By accessing this portal, you agree to our{"\n"}
                    <Text className="text-[#a3b18a]">Terms & conditions</Text>
                    {" and "}
                    <Text className="text-[#a3b18a]">Privacy Policy</Text>
                </Text>
            </View>
        </ScreenWrapper>
    );
}
