import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
  Dimensions,
  Alert,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { IPADDRESS } from "@env";

const API_BASE_URL = `${IPADDRESS}:5001/api/users`;

const Profile = ({ navigation }) => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      let userId = await AsyncStorage.getItem("userId");
      userId = "6873a110d2a4ab4d5011899a"; // force for dev
      if (!userId) {
        Alert.alert("Error", "User ID not found.");
        return;
      }

      const response = await axios.get(`${API_BASE_URL}/profile/${userId}`);
      setProfileData(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching profile:", error);
      Alert.alert("Error", "Unable to load profile.");
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("userToken");
    await AsyncStorage.removeItem("userId");
    navigation.navigate("Login");
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#1DA1F2" />
      </View>
    );
  }

  if (!profileData) return null;

  const { name, followedCounties, issuesCreated } = profileData;
  const username = name.toLowerCase().replace(/\s+/g, "_");

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.headerBanner} />

      {/* PROFILE PIC */}
      <View style={styles.profileImageWrapper}>
        <Image
          source="" // Replace with user profile pic if available
          style={styles.profileImage}
        />
      </View>

      {/* NAME + HANDLE + BUTTON */}
      <View style={styles.headerContent}>
        <View style={styles.nameRow}>
          <View>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.username}>@{username}</Text>
          </View>
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* FOLLOWED COUNTIES */}
      <View style={styles.infoBlock}>
        <Text style={styles.blockTitle}>Counties You Follow</Text>
        {followedCounties.length > 0 ? (
          followedCounties.map((county, index) => (
            <View key={index} style={styles.countyRow}>
              <Feather name="map-pin" size={16} color="#555" />
              <Text style={styles.countyText}>{county}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>No counties followed.</Text>
        )}
      </View>

      {/* ISSUES CREATED */}
      <View style={styles.infoBlock}>
        <Text style={styles.blockTitle}>Issues Created</Text>
        <Text style={styles.issueCount}>{issuesCreated}</Text>
      </View>

      {/* LOGOUT */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const width = Dimensions.get("window").width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  headerBanner: {
    height: 120,
    width: "100%",
    backgroundColor: "#1DA1F2",
  },
  profileImageWrapper: {
    position: "absolute",
    top: 80,
    left: 20,
    borderWidth: 4,
    borderColor: "#fff",
    borderRadius: 50,
  },
  profileImage: {
    height: 80,
    width: 80,
    borderRadius: 40,
    backgroundColor: "#ccc",
  },
  headerContent: {
    marginTop: 50,
    paddingHorizontal: 20,
  },
  nameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
  },
  username: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  editButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#222",
  },
  infoBlock: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  blockTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  countyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  countyText: {
    fontSize: 15,
    marginLeft: 6,
    color: "#444",
  },
  emptyText: {
    fontSize: 15,
    fontStyle: "italic",
    color: "#888",
  },
  issueCount: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
  },
  logoutButton: {
    margin: 20,
    backgroundColor: "#222",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
});

export default Profile;
