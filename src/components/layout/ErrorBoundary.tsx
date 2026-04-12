import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ErrorBoundaryProps } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  return (
    <SafeAreaView className="flex-1 bg-[#1e1e1e]">
      <View className="flex-1 items-center justify-center px-8">
        <View className="mb-8 h-20 w-20 items-center justify-center rounded-3xl bg-[#2a2a2a]">
          <Ionicons name="alert-circle-outline" size={40} color="#a3b18a" />
        </View>

        <Text className="mb-2 text-sm font-semibold tracking-[0.3em] text-[#888888] uppercase">
          System Interrupted
        </Text>

        <Text className="mb-6 text-center text-3xl font-light leading-tight text-white">
          An unexpected variance occurred.
        </Text>

        <View className="mb-10 rounded-2xl bg-[#2a2a2a] p-6 border border-[#333]">
          <Text className="text-center font-mono text-xs text-[#a0a0a0] leading-5">
            {error.message}
          </Text>
        </View>

        <TouchableOpacity
          onPress={retry}
          activeOpacity={0.8}
          className="h-14 w-full flex-row items-center justify-center rounded-xl bg-[#a3b18a]"
        >
          <Ionicons name="refresh" size={20} color="#1e1e1e" className="mr-2" />
          <Text className="text-sm font-bold uppercase tracking-widest text-[#1e1e1e]">
            Re-initialize App
          </Text>
        </TouchableOpacity>

        <Text className="mt-8 text-center text-xs text-[#6b7280]">
          If this persist, please contact academic administration.
        </Text>
      </View>
    </SafeAreaView>
  );
}
