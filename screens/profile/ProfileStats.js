import React from "react";
import { View, Text, StyleSheet } from "react-native";

const ProfileStats = ({ issuesCount, countiesCount, savedCount }) => (
  <View style={styles.statsRow}>
    <View style={styles.statBox}>
      <Text style={styles.statNumber}>{issuesCount}</Text>
      <Text style={styles.statLabel}>Issues</Text>
    </View>
    <View style={styles.statBox}>
      <Text style={styles.statNumber}>{countiesCount}</Text>
      <Text style={styles.statLabel}>Counties</Text>
    </View>
    <View style={styles.statBox}>
      <Text style={styles.statNumber}>{savedCount}</Text>
      <Text style={styles.statLabel}>Saved</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  statBox: { alignItems: "center" },
  statNumber: { fontSize: 16, fontWeight: "bold" },
  statLabel: { color: "gray", fontSize: 12 },
});

export default ProfileStats;
