import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../../../components/ui/Button";
import { Colors } from "../../../constants/theme";
import { loginStyles as styles } from "../../../styles/LoginScreen.style";

export default function LoginScreen() {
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
            <View style={styles.logoContainer}>
              <View style={styles.logoIconBg}>
                <Ionicons name="book" size={24} color={Colors.onPrimary} />
              </View>
              <Text style={styles.logoText}>The Editorial Scholar</Text>
            </View>
          </View>

          <View style={styles.content}>
            <Text style={styles.academicGateway}>ACADEMIC GATEWAY</Text>
            <Text style={styles.title}>
              Welcome to your{"\n"}curated learning.
            </Text>
            <Text style={styles.subtitle}>
              Access your library and resume your{"\n"}journey into higher
              discourse.
            </Text>

            <View style={styles.formContainer}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email Address</Text>
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === "email" && styles.inputFocused,
                  ]}
                  placeholder="scholar@editorial.edu"
                  placeholderTextColor="#9ca3af"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  onFocus={() => setFocusedInput("email")}
                  onBlur={() => setFocusedInput(null)}
                />
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.passwordHeader}>
                  <Text style={styles.label}>Password</Text>
                  <Button
                    title="Forgot Password?"
                    variant="tertiary"
                    onPress={() => {}}
                    textStyle={styles.forgotPassword}
                  />
                </View>
                <TextInput
                  style={[
                    styles.input,
                    focusedInput === "password" && styles.inputFocused,
                  ]}
                  placeholder="••••••••"
                  placeholderTextColor="#9ca3af"
                  secureTextEntry
                  autoCapitalize="none"
                  onFocus={() => setFocusedInput("password")}
                  onBlur={() => setFocusedInput(null)}
                />
              </View>

              <Button
                title="Login"
                onPress={() => {
                  router.push("/home");
                }}
                icon="arrow-forward"
                style={{
                  ...styles.buttonSpacing,
                  ...styles.buttonPrimaryOverride,
                }}
              />
            </View>

            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
              <View style={styles.dividerLine} />
            </View>

            <Button
              title="Register Account"
              variant="secondary"
              onPress={() => router.push("/(auth)/register")}
              style={styles.buttonSecondaryOverride}
              textStyle={styles.buttonSecondaryText}
            />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              By accessing this portal, you agree to our{"\n"}
              <Text style={styles.footerLink}>Terms of Inquiry</Text>
              {" and "}
              <Text style={styles.footerLink}>Privacy Framework</Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
