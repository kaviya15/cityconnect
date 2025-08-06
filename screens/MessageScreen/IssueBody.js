import React from "react";
import { View, Text, StyleSheet } from "react-native";

const IssueBody = ({ issue }) => {
  return (
    <View>
      <Text style={styles.description}>{issue.fullDescription}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  description: {
    fontSize: 16,
    lineHeight: 22,
    color: "#444",
    textAlign: "justify",
    marginBottom: 16,
  },
});

export default IssueBody;
