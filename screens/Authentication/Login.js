import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  Modal,
  Pressable,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { IPADDRESS } from "@env";
import Icon from "react-native-vector-icons/Feather"; // Install if not already

const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Please enter both username and password");
      return;
    }

    try {
      const response = await fetch(IPADDRESS + ":5001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: username, password }),
      });

      const backendResp = await response.json();

      if (!response.ok) {
        throw new Error(backendResp.message || "Login failed");
      }

      const token = backendResp.token || "sampleUserToken";
      await AsyncStorage.setItem("userToken", token);
      await AsyncStorage.setItem("userId", backendResp.data.id.toString());

      Alert.alert("Success", `Welcome, ${username}!`);
      setIsModalVisible(false);
      navigation.navigate("TabNavigator");
    } catch (err) {
      Alert.alert("Login Error", err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>CityConnect</Text>
      <Text style={styles.heading}>Your city, your voice</Text>
      <Text style={styles.subheading}>Be part of the change</Text>

      <TouchableOpacity style={styles.socialButton}>
        <Text style={styles.socialText}>Sign up with Google</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <Text style={styles.socialText}>Sign up with Apple</Text>
      </TouchableOpacity>

      <View style={styles.dividerContainer}>
        <View style={styles.divider} />
        <Text style={styles.orText}>OR</Text>
        <View style={styles.divider} />
      </View>

      <TouchableOpacity
        style={styles.createButton}
        onPress={() => navigation.navigate("Register")}
      >
        <Text style={styles.createButtonText}>Create account</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>Already have an account?</Text>

      <TouchableOpacity
        onPress={() => setIsModalVisible(true)}
        style={styles.loginButton}
      >
        <Text style={styles.loginText}>Sign in</Text>
      </TouchableOpacity>

      {/* Login Modal */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <TouchableOpacity
              onPress={() => setIsModalVisible(false)}
              style={styles.closeButton}
            >
              <Icon name="x" size={24} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.modalTitle}>Sign in to CityConnect</Text>

            <TouchableOpacity style={styles.socialButton}>
              <Text style={styles.socialText}>Sign in with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialButton}>
              <Text style={styles.socialText}>Sign in with Apple</Text>
            </TouchableOpacity>

            <View style={styles.dividerContainer}>
              <View style={styles.divider} />
              <Text style={styles.orText}>or</Text>
              <View style={styles.divider} />
            </View>

            <TextInput
              style={styles.input}
              placeholder="Phone, email, or username"
              placeholderTextColor="#ccc"
              value={username}
              onChangeText={setUsername}
            />

            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#ccc"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.createButton} onPress={handleLogin}>
              <Text style={styles.createButtonText}>Next</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.forgotLink}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>

            <Text style={styles.modalFooter}>
              Don’t have an account?{" "}
              <Text
                style={styles.signupLink}
                onPress={() => {
                  setIsModalVisible(false);
                  navigation.navigate("Register");
                }}
              >
                Sign up
              </Text>
            </Text>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  logo: {
    fontSize: 28,
    color: "#1DA1F2",
    fontWeight: "bold",
    marginBottom: 40,
  },
  heading: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "700",
    marginBottom: 10,
  },
  subheading: {
    fontSize: 20,
    color: "#fff",
    marginBottom: 40,
  },
  socialButton: {
    backgroundColor: "#fff",
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 40,
    marginBottom: 15,
    width: "100%",
    alignItems: "center",
  },
  socialText: {
    color: "#000",
    fontWeight: "600",
    fontSize: 16,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
    width: "100%",
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#333",
  },
  orText: {
    color: "#888",
    marginHorizontal: 10,
  },
  createButton: {
    backgroundColor: "#1DA1F2",
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 40,
    marginBottom: 20,
    width: "100%",
    alignItems: "center",
  },
  createButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  footer: {
    color: "#fff",
    fontSize: 14,
    marginTop: 30,
    marginBottom: 10,
  },
  loginButton: {
    borderColor: "#fff",
    borderWidth: 1,
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 40,
    width: "100%",
    alignItems: "center",
  },
  loginText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  modalContainer: {
    backgroundColor: "#000",
    padding: 25,
    height: "85%",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  closeButton: {
    position: "absolute",
    top: 15,
    left: 15,
    zIndex: 99,
  },
  modalTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 40,
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#111",
    color: "#fff",
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 15,
    fontSize: 16,
    borderColor: "#333",
    borderWidth: 1,
  },
  forgotLink: {
    marginTop: 10,
    alignItems: "center",
  },
  forgotText: {
    color: "#1DA1F2",
    fontSize: 14,
  },
  modalFooter: {
    textAlign: "center",
    color: "#888",
    marginTop: 40,
    fontSize: 14,
  },
  signupLink: {
    color: "#1DA1F2",
    fontWeight: "600",
  },
});

export default LoginScreen;
