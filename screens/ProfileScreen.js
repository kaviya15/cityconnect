import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons"; // Profile icon from Expo icons
import AsyncStorage from "@react-native-async-storage/async-storage"; // For clearing session

const Profile = ({ navigation }) => {
  const [userName, setUserName] = useState("John Doe"); // Example user name
  const [selectedCounties, setSelectedCounties] = useState([
    "County 1",
    "County 2",
    "County 3",
  ]); // Example counties list

  // Handle logout
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("userToken"); // Clear session token
      console.log("User logged out");

      // Redirect to login screen
      navigation.navigate("Login");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  useEffect(() => {
    const fetchFollowingCounties = async () => { };
  });
  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        {/* Profile Icon */}
        <MaterialCommunityIcons
          name="account-circle"
          size={100}
          color="#1DA1F2"
        />

        {/* User Name */}
        <Text style={styles.userName}>{userName}</Text>
      </View>

      <View style={styles.countiesContainer}>
        <Text style={styles.sectionTitle}>Selected Counties:</Text>
        {/* Display selected counties */}
        {selectedCounties.length > 0 ? (
          selectedCounties.map((county, index) => (
            <Text key={index} style={styles.countyItem}>
              - {county}
            </Text>
          ))
        ) : (
          <Text>No counties selected</Text>
        )}
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f8fa", // Background color
  },
  profileHeader: {
    alignItems: "center",
    marginBottom: 30,
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 10,
    color: "#333",
  },
  countiesContainer: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#4A148C",
  },
  countyItem: {
    fontSize: 16,
    color: "#555",
    marginBottom: 5,
  },
  logoutButton: {
    backgroundColor: "#FF6347",
    paddingVertical: 14,
    borderRadius: 25,
    marginTop: 20,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default Profile;
