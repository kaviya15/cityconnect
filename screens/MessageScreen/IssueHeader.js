import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

const IssueHeader = ({ issue }) => {
  if (!issue) return null;

  return (
    <View>
      <Text style={styles.title}>{issue.title}</Text>
      {issue.coverImageUrl && (
        <Image source={{ uri: issue.coverImageUrl }} style={styles.image} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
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
});

export default IssueHeader;
