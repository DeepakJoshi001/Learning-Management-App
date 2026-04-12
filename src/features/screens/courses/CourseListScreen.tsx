import React, { useEffect, useState, useCallback } from "react";
import { View, Text, TextInput, ActivityIndicator, TouchableOpacity } from "react-native";
import { LegendList } from "@legendapp/list";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";

import { useRouter } from "expo-router";

import { ScreenWrapper } from "@/src/components/layout/ScreenWrapper";
import { CourseCard } from "@/src/components/ui/CourseCard";
import { useAuthStore } from "@/src/store/useAuthStore";
import { Course, useCourseStore } from "@/src/store/useCourseStore";

export const CourseListScreen = () => {
  const {
    courses: baseCourses,
    fetchCourses,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    restoreBookmarks
  } = useCourseStore();
  const { user } = useAuthStore();
  const router = useRouter();

  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    restoreBookmarks();
    fetchCourses();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchCourses();
    setRefreshing(false);
  };

  const renderItem = useCallback(({ item }: { item: Course }) => {
    return (
      <CourseCard
        course={item}
        onPress={(id) => router.push(`/course/${id}`)}
      />
    );
  }, [router]);

  const courses = React.useMemo(() => {
    if (!searchQuery.trim()) return baseCourses;
    const query = searchQuery.toLowerCase();
    return baseCourses.filter(c =>
      c.title.toLowerCase().includes(query) ||
      c.description.toLowerCase().includes(query)
    );
  }, [baseCourses, searchQuery]);

  return (
    <ScreenWrapper className="px-5">
      <View className="pt-4 pb-2">
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-sm font-semibold tracking-widest text-[#888888]">WELCOME BACK</Text>
            <Text className="text-2xl font-light text-white">{user?.username.toUpperCase() || 'Scholar'}</Text>
          </View>
          <TouchableOpacity onPress={() => router.push('/(main)/profile')} className="h-10 w-10 overflow-hidden rounded-full border border-[#333]">
            {user?.avatar?.url ? (
              <Image source={{ uri: user.avatar.url }} style={{ width: '100%', height: '100%', borderRadius: 999 }} contentFit="cover" />
            ) : (
              <View className="h-full w-full bg-[#333] justify-center items-center">
                <Text className="text-[#a0a0a0] font-bold">{user?.username?.charAt(0).toUpperCase() || 'U'}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <View className="flex-row items-center rounded-xl bg-[#2a2a2a] px-4 h-12 mb-4 border border-[#333]">
          <Ionicons name="search" size={20} color="#a0a0a0" />
          <TextInput
            className="flex-1 ml-3 text-base text-white"
            placeholder="Search curricula..."
            placeholderTextColor="#6b7280"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={20} color="#6b7280" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View className="flex-1 px-5">
        {isLoading && !refreshing && courses.length === 0 ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#a3b18a" />
            <Text className="mt-4 text-[#a0a0a0]">Curating your library...</Text>
          </View>
        ) : (
          <LegendList
            data={courses}
            renderItem={renderItem}
            keyExtractor={(item: Course) => item.id.toString()}
            estimatedItemSize={285}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
            refreshing={refreshing}
            onRefresh={onRefresh}
            ListEmptyComponent={
              !isLoading ? (
                <View className="mt-20 items-center justify-center">
                  <Ionicons name={error ? "alert-circle-outline" : "journal-outline"} size={64} color="#333" />
                  <Text className="mt-4 text-center text-lg text-[#a0a0a0]">
                    {error ? `Critical Error: ${error}` : "No courses found"}
                  </Text>
                  {error ? (
                    <TouchableOpacity onPress={onRefresh} className="mt-4 bg-[#a3b18a] px-6 py-2 rounded-lg">
                      <Text className="text-[#1e1e1e] font-bold">Retry</Text>
                    </TouchableOpacity>
                  ) : null}
                </View>
              ) : null
            }
          />
        )}
      </View>
    </ScreenWrapper>
  );
};
