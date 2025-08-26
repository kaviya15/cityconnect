import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

const ProfileHeader = ({ user, onEditPress }) => (
  <View style={styles.header}>
    <Image
      source={{ uri: user.avatar || "https://via.placeholder.com/100" }}
      style={styles.avatar}
    />
    <View style={styles.headerInfo}>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.handle}>{user.handle}</Text>
      <TouchableOpacity style={styles.editBtn} onPress={onEditPress}>
        <Text style={styles.editText}>Edit Profile</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    padding: 16,
    alignItems: "center",
    marginTop: 70,
  },
  avatar: { width: 80, height: 80, borderRadius: 40, marginRight: 16 },
  headerInfo: { flex: 1 },
  name: { fontSize: 20, fontWeight: "bold" },
  handle: { color: "gray", marginBottom: 8 },
  editBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 12,
    alignSelf: "flex-start",
  },
  editText: { fontWeight: "600" },
});

export default ProfileHeader;
