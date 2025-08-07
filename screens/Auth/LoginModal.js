// components/Auth/LoginModal.js
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/Feather";
import AuthInput from "./AuthInput";
import SocialButton from "./SocialButton";

const LoginModal = ({
  visible,
  onClose,
  onLogin,
  username,
  setUsername,
  password,
  setPassword,
  navigateToRegister,
}) => (
  <Modal
    visible={visible}
    animationType="slide"
    transparent
    onRequestClose={onClose}
  >
    <View style={styles.overlay}>
      <View style={styles.container}>
        <TouchableOpacity onPress={onClose} style={styles.close}>
          <Icon name="x" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.title}>Sign in to CityConnect</Text>

        <SocialButton text="Sign in with Google" />

        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.orText}>or</Text>
          <View style={styles.divider} />
        </View>

        <AuthInput
          placeholder="Email"
          value={username}
          onChangeText={setUsername}
        />
        <AuthInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.loginBtn} onPress={onLogin}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.forgot}>Forgot password?</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Don’t have an account?{" "}
          <Text style={styles.link} onPress={navigateToRegister}>
            Sign up
          </Text>
        </Text>
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  container: {
    backgroundColor: "#000",
    padding: 25,
    height: "85%",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  close: {
    position: "absolute",
    top: 15,
    left: 15,
    zIndex: 99,
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 40,
    marginBottom: 20,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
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
  loginBtn: {
    backgroundColor: "#1DA1F2",
    borderRadius: 30,
    paddingVertical: 12,
    marginTop: 10,
    alignItems: "center",
  },
  loginText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  forgot: {
    color: "#1DA1F2",
    textAlign: "center",
    marginTop: 12,
  },
  footer: {
    textAlign: "center",
    color: "#888",
    marginTop: 30,
  },
  link: {
    color: "#1DA1F2",
    fontWeight: "600",
  },
});

export default LoginModal;
