import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";

const CountiesSection = ({ counties, onUnfollow, onOpenFollowModal }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Counties You Follow</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {counties.map((county, idx) => (
        <TouchableOpacity
          key={idx}
          style={styles.countyChip}
          onLongPress={() =>
            Alert.alert("Unfollow?", `Stop following ${county.county_name}?`, [
              { text: "Cancel" },
              { text: "Unfollow", onPress: () => onUnfollow(county.county_id) },
            ])
          }
        >
          <Text style={styles.countyText}>{county.county_name}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity
        style={[styles.countyChip, styles.addChip]}
        onPress={onOpenFollowModal}
      >
        <Text style={styles.countyText}>+ Follow</Text>
      </TouchableOpacity>
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  section: { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: "600", marginBottom: 8 },
  countyChip: {
    backgroundColor: "#f2f2f2",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 8,
  },
  countyText: { fontWeight: "500" },
  addChip: { backgroundColor: "#d6ebff" },
});

export default CountiesSection;
