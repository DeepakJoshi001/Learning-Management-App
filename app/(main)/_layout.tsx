import { Stack } from "expo-router";

export default function MainLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="home"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="profile"
        options={{
          headerShown: true,
          title: "Profile",
          headerTitleStyle: {
            color: "#a3b18a",
            fontSize: 20,
            fontWeight: "bold",
          },
          headerTintColor: "#a3b18a",
          headerStyle: {
            backgroundColor: "#1e1e1e",
          },
          headerTitleAlign: "center",
        }}
      />
    </Stack>
  );
}
