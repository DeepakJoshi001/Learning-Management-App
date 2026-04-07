import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../../../components/ui/Button";
import { registerStyles as styles } from "../../../styles/RegistrationScreen.style";

export default function RegistrationScreen() {
  const router = useRouter();
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headerTop}>
            <Text style={styles.logoText}>The Editorial Scholar</Text>
            <View style={styles.logoCircle} />
          </View>

          <View style={styles.content}>
            <Text style={styles.academicGateway}>REGISTRATION</Text>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
              Join our community of scholars and curators. Start your journey
              today.
            </Text>

            <View style={styles.formContainer}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Username</Text>
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === "username" && styles.inputFocused,
                  ]}
                  placeholder="doejohn"
                  placeholderTextColor="#9ca3af"
                  autoCapitalize="none"
                  onFocus={() => setFocusedInput("username")}
                  onBlur={() => setFocusedInput(null)}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email Address</Text>
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === "email" && styles.inputFocused,
                  ]}
                  placeholder="user.email@domain.com"
                  placeholderTextColor="#9ca3af"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  onFocus={() => setFocusedInput("email")}
                  onBlur={() => setFocusedInput(null)}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password</Text>
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === "password" && styles.inputFocused,
                  ]}
                  placeholder="test@123"
                  placeholderTextColor="#9ca3af"
                  secureTextEntry
                  autoCapitalize="none"
                  onFocus={() => setFocusedInput("password")}
                  onBlur={() => setFocusedInput(null)}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Account Role</Text>
                <View style={[styles.input, styles.dropdownContainer]}>
                  <Text style={styles.dropdownText}>USER</Text>
                  <Ionicons name="chevron-down" size={20} color="#6b7280" />
                </View>
              </View>

              <Button
                title="Register"
                onPress={() => {
                  router.push("/login");
                }}
                style={styles.buttonPrimaryOverride}
              />

              <View style={styles.loginRedirectContainer}>
                <Text style={styles.loginRedirectText}>
                  Already have an account?
                </Text>
                <TouchableOpacity
                  onPress={() => router.push("/login")}
                  activeOpacity={0.7}
                >
                  <Text style={styles.loginRedirectLink}>Login</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.footerContainer}>
            <View style={styles.dividerLine} />
            <View style={styles.footerContent}>
              <View style={styles.footerSquare} />
              <Text style={styles.footerText}>SCHOLAR FLOW LMS</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
