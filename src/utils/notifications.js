import { LogBox } from "react-native";
import { LogLevel, OneSignal } from "react-native-onesignal";

const handleForegroundNotification = (event) => {
  console.log("📩 Foreground notification:", event);
  event.getNotification();
};

const handleNotificationClick = (event) => {
  console.log("🔔 Notification clicked:", event);
};

export const initOneSignal = async () => {
  LogBox.ignoreLogs(["new NativeEventEmitter"]);
  OneSignal.Debug.setLogLevel(LogLevel.Verbose);

  const appId = process.env.EXPO_PUBLIC_ONESIGNAL_APP_ID;
  console.log("🔍 Initializing OneSignal with App ID:", appId);

  if (!appId) {
    console.log("❌ OneSignal App ID missing");
    return;
  }

  try {
    OneSignal.initialize(appId);

    await OneSignal.Notifications.requestPermission(true);

    OneSignal.Notifications.addEventListener(
      "foregroundWillDisplay",
      handleForegroundNotification,
    );

    OneSignal.Notifications.addEventListener("click", handleNotificationClick);

    const playerId = await OneSignal.User.pushSubscription.getIdAsync();
    console.log("🆔 OneSignal Player ID:", playerId);
  } catch (error) {
    console.log("❌ OneSignal init error:", error);
  }
};

export const removeOneSignalListeners = () => {
  OneSignal.Notifications.removeEventListener(
    "foregroundWillDisplay",
    handleForegroundNotification,
  );
  OneSignal.Notifications.removeEventListener("click", handleNotificationClick);
};
