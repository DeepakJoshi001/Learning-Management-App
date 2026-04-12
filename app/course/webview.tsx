import React, { useRef, useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import { Ionicons } from "@expo/vector-icons";
import { useCourseStore } from "../../src/store/useCourseStore";
import { useAuthStore } from "../../src/store/useAuthStore";

export default function CourseWebView() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const webViewRef = useRef<WebView>(null);
  
  const { courses } = useCourseStore();
  const { user, token } = useAuthStore();
  
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const course = courses.find((c) => c.id.toString() === id);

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

  const htmlTemplate = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <style>
            body {
                font-family: -apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
                background-color: #1e1e1e;
                color: #ffffff;
                padding: 20px;
                margin: 0;
            }
            .header {
                font-size: 24px;
                font-weight: 300;
                margin-bottom: 10px;
                color: #a3b18a;
            }
            .content {
                line-height: 1.6;
                color: #a0a0a0;
                font-size: 16px;
            }
            .video-placeholder {
                width: 100%;
                height: 200px;
                background-color: #2a2a2a;
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 20px 0;
                border: 1px solid #333;
            }
            button {
                background-color: #a3b18a;
                color: #1e1e1e;
                border: none;
                padding: 15px;
                border-radius: 8px;
                width: 100%;
                font-size: 16px;
                font-weight: bold;
                text-transform: uppercase;
                margin-top: 30px;
            }
        </style>
    </head>
    <body>
        <div class="header">${course.title}</div>
        <div class="video-placeholder">
            <span>▶ Video Player (Mock)</span>
        </div>
        <div class="content">
            <p>Welcome to the embedded player, ${user?.username || 'Scholar'}!</p>
            <p>${course.description}</p>
            <p>This content is securely loaded. Please complete the module below to proceed.</p>
        </div>
        <button onclick="completeModule()">Complete Module</button>

        <script>
            function completeModule() {
                // Send message to React Native native side
                window.ReactNativeWebView.postMessage(JSON.stringify({ 
                    type: 'MODULE_COMPLETED', 
                    courseId: ${course.id} 
                }));
            }
        </script>
    </body>
    </html>
  `;

  return (
    <SafeAreaView className="flex-1 bg-[#1e1e1e]" edges={['top', 'bottom']}>
      <View className="px-5 py-3 flex-row items-center border-b mx-4 border-[#333]">
        <TouchableOpacity onPress={() => router.back()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name="close" size={24} color="#a0a0a0" />
        </TouchableOpacity>
        <Text className="ml-4 text-sm font-semibold tracking-widest text-white flex-1" numberOfLines={1}>
            PLAYER: {course.title}
        </Text>
      </View>

      <View className="flex-1">
        {hasError ? (
            <View className="flex-1 items-center justify-center p-6">
                <Ionicons name="warning-outline" size={48} color="#ef4444" className="mb-4" />
                <Text className="text-white text-xl mb-2 text-center">Failed to load content</Text>
                <Text className="text-[#a0a0a0] text-center mb-6">There was an issue rendering the web viewer. Please try again.</Text>
                <TouchableOpacity onPress={() => { setHasError(false); setIsLoading(true); webViewRef.current?.reload(); }} className="bg-[#2a2a2a] px-6 py-3 rounded-lg border border-[#333]">
                    <Text className="text-white font-semibold flex-row items-center">Retry</Text>
                </TouchableOpacity>
            </View>
        ) : (
            <WebView
            ref={webViewRef}
            originWhitelist={['*']}
            source={{ 
                html: htmlTemplate,
                // Assigning headers as requested by the brief for auth context demonstration
                headers: { 'Authorization': `Bearer ${token}`, 'X-Custom-User': user?.username || 'Anonymous' }
            }}
            className="flex-1 bg-[#1e1e1e]"
            onLoadStart={() => setIsLoading(true)}
            onLoadEnd={() => setIsLoading(false)}
            onError={() => { setIsLoading(false); setHasError(true); }}
            onMessage={(event: any) => {
                try {
                    const data = JSON.parse(event.nativeEvent.data);
                    if (data.type === 'MODULE_COMPLETED') {
                        const { completeCourse } = useCourseStore.getState();
                        completeCourse(course.id);
                        setTimeout(() => {
                            router.back();
                        }, 500);
                    }
                } catch (e) {
                    console.error("WebView message parse error", e);
                }
            }}
            />
        )}
        
        {isLoading && !hasError && (
          <View className="absolute inset-0 items-center justify-center bg-[#1e1e1e]">
            <ActivityIndicator size="large" color="#a3b18a" />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
