import React, { useState } from "react";
import { View, Text, TouchableOpacity, Alert, Platform, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useAuthStore } from "../../../store/useAuthStore";
import { useCourseStore } from "../../../store/useCourseStore";
import { useRouter } from "expo-router";

export const ProfileScreen = () => {
    const { user, updateUser, logout } = useAuthStore();
    const { enrolledCourseIds, completedCourseIds } = useCourseStore();
    const router = useRouter();
    const [isUpdating, setIsUpdating] = useState(false);

    const handleLogout = async () => {
        Alert.alert("Logout", "Are you sure you want to log out?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Logout",
                style: "destructive",
                onPress: async () => {
                    await logout();
                    router.replace("/(auth)/login");
                },
            },
        ]);
    };

    const handlePickImage = async () => {
        // Request permission

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: false,
            aspect: [1, 1],
            quality: 0.5,
        });

        if (!result.canceled) {
            if (!user) return;
            setIsUpdating(true);
            // In a real app, we would upload the image to the backend here using multipart/form-data.
            // For this assignment, we mimic the upload by updating our local Zustand store state for UX.
            const newUri = result.assets[0].uri;
            updateUser({
                ...user,
                avatar: { ...user.avatar, url: newUri },
            });
            setIsUpdating(false);
            Alert.alert("Success", "Profile picture updated successfully.");
        }
    };

    const getInitials = (name?: string) => {
        if (!name) return "U";
        return name.charAt(0).toUpperCase();
    };

    return (
        <SafeAreaView className="flex-1 bg-[#1e1e1e]">
            <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
                <Text className="text-3xl font-light text-white mb-8">Your Profile</Text>

                {/* Profile Card */}
                <View className="items-center rounded-2xl bg-[#2a2a2a] p-6 shadow-lg">
                    <TouchableOpacity onPress={handlePickImage} className="relative mb-4">
                        {user?.avatar?.url ? (
                            <Image
                                source={{ uri: user.avatar.url }}
                                style={{ width: 112, height: 112, borderRadius: 56, borderWidth: 2, borderColor: '#a3b18a' }}
                                contentFit="cover"
                            />
                        ) : (
                            <View className="h-28 w-28 items-center justify-center rounded-full border-2 border-[#a3b18a] bg-[#333333]">
                                <Text className="text-4xl font-bold text-[#a0a0a0]">
                                    {getInitials(user?.username)}
                                </Text>
                            </View>
                        )}
                        <View className="absolute bottom-0 right-0 rounded-full bg-[#a3b18a] p-2 border-2 border-[#2a2a2a]">
                            <Ionicons name="camera" size={16} color="#1e1e1e" />
                        </View>
                    </TouchableOpacity>

                    <Text className="text-xl font-bold text-white mb-1">
                        {user?.username.toUpperCase() || "Scholar"}
                    </Text>
                    <Text className="text-sm text-[#a0a0a0] mb-4">
                        {user?.email || "scholar@editorial.edu"}
                    </Text>
                    <View className="flex-row items-center rounded-full bg-[#333333] px-3 py-1">
                        <View
                            className={`h-2 w-2 rounded-full mr-2 ${user?.isEmailVerified ? "bg-green-500" : "bg-orange-500"
                                }`}
                        />
                        <Text className="text-xs font-semibold text-[#a0a0a0]">
                            {user?.isEmailVerified ? "Verified User" : "Unverified"}
                        </Text>
                    </View>
                </View>

                {/* Stats Section */}
                <View className="mt-8 flex-row justify-between">
                    <View className="flex-1 items-center rounded-xl bg-[#2a2a2a] p-4 mr-2 border border-[#333]">
                        <Ionicons name="library" size={24} color="#a3b18a" className="mb-2" />
                        <Text className="text-2xl font-bold text-white mt-2">{enrolledCourseIds?.length || 0}</Text>
                        <Text className="text-xs text-[#a0a0a0]">Enrolled</Text>
                    </View>
                    <View className="flex-1 items-center rounded-xl bg-[#2a2a2a] p-4 ml-2 border border-[#333]">
                        <Ionicons name="golf" size={24} color="#a3b18a" className="mb-2" />
                        <Text className="text-2xl font-bold text-white mt-2">{completedCourseIds?.length || 0}</Text>
                        <Text className="text-xs text-[#a0a0a0]">Completed</Text>
                    </View>
                </View>

                {/* Progress Section */}
                {(enrolledCourseIds?.length > 0) && (
                    <View className="mt-6 rounded-xl bg-[#2a2a2a] p-5 border border-[#333]">
                        <View className="flex-row justify-between mb-2">
                            <Text className="text-white font-semibold">Overall Progress</Text>
                            <Text className="text-[#a3b18a] font-bold">
                                {Math.floor(((completedCourseIds?.length || 0) / enrolledCourseIds.length) * 100)}%
                            </Text>
                        </View>
                        <View className="h-2 w-full bg-[#333] rounded-full overflow-hidden">
                            <View
                                className="h-full bg-[#a3b18a] rounded-full"
                                style={{ width: `${Math.floor(((completedCourseIds?.length || 0) / enrolledCourseIds.length) * 100)}%` }}
                            />
                        </View>
                    </View>
                )}

                {/* Settings & Logout */}
                <View className="mt-12 gap-4">
                    <TouchableOpacity className="flex-row items-center justify-between rounded-xl bg-[#2a2a2a] p-4">
                        <View className="flex-row items-center">
                            <Ionicons name="settings-outline" size={20} color="#a0a0a0" />
                            <Text className="ml-3 text-base font-semibold text-white">Settings</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#a0a0a0" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleLogout}
                        className="flex-row items-center justify-between rounded-xl bg-[#2a2a2a] p-4 border border-red-500/30"
                    >
                        <View className="flex-row items-center">
                            <Ionicons name="log-out-outline" size={20} color="#ef4444" />
                            <Text className="ml-3 text-base font-semibold text-[#ef4444]">
                                Secure Logout
                            </Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};
