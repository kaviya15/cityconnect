import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  Pressable,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { IPADDRESS } from "@env";
import Icon from "react-native-vector-icons/Feather";

const RegisterScreen = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(true);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [verifyPassword, setVerifyPassword] = useState("");

  const validateEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

  const handleNext = async () => {
    if (!email || !password || !verifyPassword || !name) {
      Alert.alert("Error", "All fields are required!");
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert("Error", "Please enter a valid email address!");
      return;
    }

    if (password !== verifyPassword) {
      Alert.alert("Error", "Passwords do not match!");
      return;
    }

    try {
      const response = await fetch(IPADDRESS + ":5001/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          verify_password: verifyPassword,
        }),
      });

      const backendResp = await response.json();

      if (backendResp.status === 200) {
        const token = "sampleUserToken";
        await AsyncStorage.setItem("userToken", token);
        await AsyncStorage.setItem("userId", backendResp.data.id.toString());
        Alert.alert("Success", "Account created successfully!");
        setModalVisible(false);
        navigation.navigate("County");
      } else {
        Alert.alert("Error", backendResp.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Registration error:", error);
      Alert.alert("Error", "Failed to connect to the server.");
    }
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => {
          setModalVisible(false);
          navigation.goBack();
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* Close button */}
            <Pressable
              onPress={() => {
                setModalVisible(false);
                navigation.goBack();
              }}
              style={styles.closeButton}
            >
              <Icon name="x" size={24} color="#fff" />
            </Pressable>

            {/* Optional Step Indicator */}
            <Text style={styles.stepText}>Step 1 of 1</Text>

            <Text style={styles.modalTitle}>Create your account</Text>

            <TextInput
              style={styles.input}
              placeholder="Name"
              placeholderTextColor="#ccc"
              autoCapitalize="none"
              value={name}
              onChangeText={setName}
            />

            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#ccc"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#ccc"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <TextInput
              style={styles.input}
              placeholder="Re-enter password"
              placeholderTextColor="#ccc"
              secureTextEntry
              value={verifyPassword}
              onChangeText={setVerifyPassword}
            />

            <TouchableOpacity style={styles.button} onPress={handleNext}>
              <Text style={styles.buttonText}>Next</Text>
            </TouchableOpacity>

            <Text style={styles.footerText}>
              Already have an account?
              <Text
                style={styles.loginLink}
                onPress={() => {
                  setModalVisible(false);
                  navigation.navigate("Login");
                }}
              >
                {" "}
                Login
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
    zIndex: 10,
  },
  stepText: {
    position: "absolute",
    top: 18,
    right: 20,
    color: "#1DA1F2",
    fontSize: 14,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginTop: 50,
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: "#333",
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 20,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: "#111",
    color: "#fff",
  },
  button: {
    backgroundColor: "#1DA1F2",
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  footerText: {
    marginTop: 30,
    color: "#aaa",
    textAlign: "center",
    fontSize: 14,
  },
  loginLink: {
    color: "#1DA1F2",
    fontWeight: "bold",
  },
});

export default RegisterScreen;
