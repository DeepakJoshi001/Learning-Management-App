import OfflineBanner from "@/src/components/layout/OfflineBanner";
import {
  initOneSignal,
  removeOneSignalListeners,
} from "@/src/utils/notifications";
import { useFonts } from "expo-font";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "../global.css";
import { useAuthStore } from "../src/store/useAuthStore";
import { useCourseStore } from "../src/store/useCourseStore";
export { ErrorBoundary } from "@/src/components/layout/ErrorBoundary";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Inter: require("../assets/fonts/Inter.ttf"),
    Manrope: require("../assets/fonts/Manrope.ttf"),
  });

  const { restoreToken, isAuthenticated, isLoading } = useAuthStore();
  const { restoreBookmarks } = useCourseStore();
  const segments = useSegments();
  const router = useRouter();

  // ✅ Initialize OneSignal once at app startup
  useEffect(() => {
    initOneSignal();

    return () => {
      removeOneSignalListeners();
    };
  }, []);

  useEffect(() => {
    restoreToken();
    restoreBookmarks();
  }, [restoreToken]);

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  useEffect(() => {
    if (isLoading || !loaded) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!isAuthenticated && !inAuthGroup) {
      router.replace("/(auth)/login");
    } else if (isAuthenticated && inAuthGroup) {
      router.replace("/(main)/home");
    }
  }, [isAuthenticated, isLoading, loaded, segments]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <>
      <OfflineBanner />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(main)" />
        <Stack.Screen name="course/[id]" />
      </Stack>
    </>
  );
}
