import React from "react";
import { View, Text, StyleSheet } from "react-native";

const IssueStatusPanel = ({ status }) => {
  const getColor = () => {
    switch (status) {
      case "Initiated":
        return "#f59e0b";
      case "Work in Progress":
        return "#3b82f6";
      case "Hold":
        return "#f87171";
      case "Completed":
        return "#10b981";
      default:
        return "#999";
    }
  };

  return (
    <View style={[styles.statusContainer, { backgroundColor: getColor() }]}>
      <Text style={styles.statusText}>Status: {status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  statusContainer: {
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  statusText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
});

export default IssueStatusPanel;
