import React from "react";
import { Marker, Callout } from "react-native-maps";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

const IssueMarker = ({ issue, navigation }) => (
  <Marker
    coordinate={{
      latitude: parseFloat(issue.lat),
      longitude: parseFloat(issue.lng),
    }}
    pinColor="#1E88E5" // Blue pin instead of default red
  >
    <Callout
      onPress={() => navigation.navigate("IssueDetails", { id: issue._id })}
    >
      <TouchableOpacity style={styles.callout}>
        <Text style={styles.title}>{issue.title}</Text>
        <Text numberOfLines={2} style={styles.description}>
          {issue.shortDescription}
        </Text>
      </TouchableOpacity>
    </Callout>
  </Marker>
);

export default IssueMarker;

const styles = StyleSheet.create({
  callout: {
    maxWidth: 200,
  },
  title: {
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 2,
  },
  description: {
    fontSize: 12,
    color: "#555",
  },
});
