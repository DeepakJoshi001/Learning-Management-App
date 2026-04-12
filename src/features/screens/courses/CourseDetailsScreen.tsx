import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { useCourseStore } from "../../../store/useCourseStore";

export const CourseDetailsScreen = ({ id }: { id: string }) => {
  const router = useRouter();

  const { courses, bookmarkedCourseIds, toggleBookmark, enrolledCourseIds, enrollCourse } = useCourseStore();

  const course = courses.find((c) => c.id.toString() === id);
  const isBookmarked = course ? bookmarkedCourseIds.includes(course.id) : false;
  const isEnrolled = course ? enrolledCourseIds.includes(course.id) : false;

  if (!course) {
    return (
      <SafeAreaView className="flex-1 bg-[#1e1e1e] items-center justify-center">
        <Text className="text-white text-lg">Course not found</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4 p-2 bg-[#2a2a2a] rounded">
          <Text className="text-[#a0a0a0]">Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const handleEnroll = () => {
    if (isEnrolled) {
        router.push(`/course/webview?id=${course.id}`);
    } else {
        Alert.alert(
          "Enrollment Successful",
          `You have successfully enrolled in ${course.title}. Go to player?`,
          [
            { text: "Later", style: "cancel", onPress: () => enrollCourse(course.id) },
            { text: "Start Learning", onPress: () => {
                enrollCourse(course.id);
                router.push(`/course/webview?id=${course.id}`);
            }}
          ]
        );
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#1e1e1e]" edges={['top', 'bottom']}>
      {/* Header */}
      <View className="px-5 py-4 flex-row items-center justify-between border-b mx-4 border-[#333]">
        <TouchableOpacity onPress={() => router.back()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="arrow-back" size={24} color="#a0a0a0" />
        </TouchableOpacity>
        <Text className="text-sm font-semibold tracking-widest text-[#a3b18a]">COURSE DETAILS</Text>
        <TouchableOpacity onPress={() => toggleBookmark(course.id)}>
          <Ionicons name={isBookmarked ? "bookmark" : "bookmark-outline"} size={24} color={isBookmarked ? "#a3b18a" : "#a0a0a0"} />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <Image
          source={course.thumbnail}
          className="w-full h-64"
          contentFit="cover"
        />

        <View className="px-6 py-6 pb-24">
          <Text className="text-3xl font-light text-white leading-tight mb-4">{course.title}</Text>

          <View className="flex-row items-center space-x-3 mb-6 bg-[#2a2a2a] p-3 rounded-lg border border-[#333]">
            {course.instructor?.picture?.medium ? (
              <Image source={course.instructor.picture.medium} className="w-12 h-12 rounded-full border border-[#a3b18a]" />
            ) : (
              <View className="w-12 h-12 rounded-full border border-[#a3b18a] bg-[#333] justify-center items-center">
                <Ionicons name="person" size={20} color="#a0a0a0" />
              </View>
            )}
            <View>
              <Text className="text-xs text-[#a0a0a0] tracking-widest font-semibold uppercase">Instructor</Text>
              <Text className="text-base text-white font-medium">
                {course.instructor ? `${course.instructor.name.first} ${course.instructor.name.last}` : "Unknown"}
              </Text>
            </View>
          </View>

          <Text className="text-lg text-white font-semibold mb-2 mt-4">About this course</Text>
          <Text className="text-[#a0a0a0] leading-relaxed text-base">
            {course.description}
            {"\n\n"}This is a sophisticated course crafted for dedicated scholars. Expect deep dives into the subject content, analytical problem-solving tasks, and high-quality supplementary reading materials designed to elevate your understanding.
          </Text>

          <View className="mt-8 border-t border-[#333] pt-6 flex-row justify-between">
            <View className="items-center">
              <Ionicons name="document-text-outline" size={24} color="#a0a0a0" className="mb-1" />
              <Text className="text-[#a0a0a0] text-xs">24 Lessons</Text>
            </View>
            <View className="items-center">
              <Ionicons name="time-outline" size={24} color="#a0a0a0" className="mb-1" />
              <Text className="text-[#a0a0a0] text-xs">12 Hours</Text>
            </View>
            <View className="items-center">
              <Ionicons name="star-outline" size={24} color="#a0a0a0" className="mb-1" />
              <Text className="text-[#a0a0a0] text-xs">4.8 Rating</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Floating Action Area */}
      <View className="absolute bottom-0 left-0 right-0 p-5 bg-[#1e1e1e]/90 border-t border-[#333]">
        <View className="flex-row items-center justify-between">
          <Text className="text-2xl font-light text-white">${course.price || 'Free'}</Text>
          <TouchableOpacity
            onPress={handleEnroll}
            className={`flex-1 ml-6 h-14 rounded-xl flex-row items-center justify-center shadow-lg ${isEnrolled ? 'bg-[#333]' : 'bg-[#a3b18a]'}`}
          >
            <Text className={`font-bold text-base uppercase tracking-wider ${isEnrolled ? 'text-[#a3b18a]' : 'text-[#1e1e1e]'}`}>
                {isEnrolled ? 'Start Learning' : 'Enroll Now'}
            </Text>
            <Ionicons name={isEnrolled ? "play-circle" : "chevron-forward"} size={20} color={isEnrolled ? '#a3b18a' : '#1e1e1e'} className="ml-1" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};
