import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { IPADDRESS } from "@env";
import SocialButton from "./Auth/SocialButton";
import LoginModal from "./Auth/LoginModal";

const LoginScreen = ({ navigation }) => {
  IPADDRESS = "http://149.157.46.224";
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Please enter both username and password");
      return;
    }

    try {
      console.log(
        "network requeswt1",
        username,
        password,
        `${IPADDRESS}:5001/api/users/login`
      );
      const response = await fetch(`${IPADDRESS}:5001/api/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: username, password }),
      });

      const backendResp = await response.json();

      console.log(backendResp);
      if (!response.ok) throw new Error(backendResp.message || "Login failed");

      await AsyncStorage.setItem("userToken", backendResp.data.token);
      await AsyncStorage.setItem("userId", backendResp.data._id.toString());

      console.log(await AsyncStorage.getItem("userToken"));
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

      <SocialButton text="Sign up with Google" />

      <TouchableOpacity
        style={styles.createButton}
        onPress={() => navigation.navigate("Register")}
      >
        <Text style={styles.createText}>Create account</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>Already have an account?</Text>
      <TouchableOpacity
        onPress={() => setIsModalVisible(true)}
        style={styles.loginBtn}
      >
        <Text style={styles.loginText}>Sign in</Text>
      </TouchableOpacity>

      <LoginModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onLogin={handleLogin}
        username={username}
        setUsername={setUsername}
        password={password}
        setPassword={setPassword}
        navigateToRegister={() => navigation.navigate("Register")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 25,
    justifyContent: "center",
  },
  logo: {
    fontSize: 28,
    color: "#1DA1F2",
    fontWeight: "bold",
    marginBottom: 40,
    textAlign: "center",
  },
  heading: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "700",
    marginBottom: 10,
    textAlign: "center",
  },
  subheading: {
    fontSize: 20,
    color: "#fff",
    marginBottom: 40,
    textAlign: "center",
  },
  createButton: {
    backgroundColor: "#1DA1F2",
    borderRadius: 30,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 15,
  },
  createText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  footer: {
    color: "#aaa",
    textAlign: "center",
    marginTop: 30,
    marginBottom: 10,
  },
  loginBtn: {
    borderColor: "#fff",
    borderWidth: 1,
    borderRadius: 30,
    paddingVertical: 12,
    alignItems: "center",
  },
  loginText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});

export default LoginScreen;
