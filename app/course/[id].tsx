import React from "react";
import { useLocalSearchParams } from "expo-router";
import { CourseDetailsScreen } from "../../src/features/screens/courses/CourseDetailsScreen";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CourseDetailsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();

  if (!id) {
    return (
      <SafeAreaView className="flex-1 bg-[#1e1e1e] items-center justify-center">
        <Text className="text-white text-lg">Invalid parameter</Text>
      </SafeAreaView>
    );
  }

  return <CourseDetailsScreen id={id} />;
}
