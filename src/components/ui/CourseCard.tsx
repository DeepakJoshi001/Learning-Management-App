import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { useCourseStore, Course } from "@/src/store/useCourseStore";

export const CourseCard = React.memo(({ course, onPress }: {
  course: Course,
  onPress: (id: number) => void
}) => {
  const isBookmarked = useCourseStore(state => state.bookmarkedCourseIds.includes(course.id));
  const toggleBookmark = useCourseStore(state => state.toggleBookmark);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onPress(course.id)}
      className="mb-4 overflow-hidden rounded-2xl bg-[#2a2a2a] shadow-lg border border-[#333333]"
    >
      <Image
        source={course.thumbnail}
        className="h-48 w-full"
        contentFit="cover"
        transition={300}
        cachePolicy="disk"
      />
      <View className="p-4">
        <View className="mb-2 flex-row items-center justify-between">
          <View className="flex-row items-center space-x-2 flex-1 mr-2">
            {course.instructor?.picture?.medium ? (
              <Image
                source={course.instructor.picture.medium}
                className="h-6 w-6 rounded-full border border-[#a3b18a]"
                contentFit="cover"
              />
            ) : (
              <View className="h-6 w-6 rounded-full border border-[#a3b18a] bg-[#333] items-center justify-center">
                <Ionicons name="person" size={12} color="#a0a0a0" />
              </View>
            )}
            <Text className="text-xs font-semibold text-[#a3b18a] flex-shrink" numberOfLines={1}>
              {course.instructor ? `${course.instructor.name.first} ${course.instructor.name.last}` : "Unknown Instructor"}
            </Text>
          </View>
          <TouchableOpacity onPress={() => toggleBookmark(course.id)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons
              name={isBookmarked ? "bookmark" : "bookmark-outline"}
              size={22}
              color={isBookmarked ? "#a3b18a" : "#a0a0a0"}
            />
          </TouchableOpacity>
        </View>
        <Text className="text-lg font-bold text-white mb-1" numberOfLines={2}>{course.title}</Text>
        <Text className="text-sm text-[#a0a0a0]" numberOfLines={2}>{course.description}</Text>
      </View>
    </TouchableOpacity>
  );
});
