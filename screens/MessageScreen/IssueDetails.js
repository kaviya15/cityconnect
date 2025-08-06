import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

const IssueDetails = ({ issue }) => {
  if (!issue) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{issue.title}</Text>

      {issue.coverImageUrl && (
        <Image
          source={{ uri: issue.coverImageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
      )}

      <View style={styles.metaContainer}>
        <Text style={styles.metaText}>
          Location: <Text style={styles.bold}>{issue.location_name}</Text>
        </Text>
        <Text style={styles.metaText}>
          Created:{" "}
          <Text style={styles.bold}>
            {new Date(issue.createdAt).toLocaleString()}
          </Text>
        </Text>
      </View>

      <Text style={styles.description}>{issue.fullDescription}</Text>

      <View style={styles.likesRow}>
        <Text style={styles.likesText}>{issue.likes || 0} Likes</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  metaContainer: { marginBottom: 12 },
  metaText: { fontSize: 14, color: "#555" },
  bold: { fontWeight: "bold" },
  description: {
    fontSize: 15,
    color: "#333",
    marginBottom: 12,
    textAlign: "justify",
  },
  likesRow: { flexDirection: "row", marginTop: 8 },
  likesText: { color: "#999" },
});

export default IssueDetails;
