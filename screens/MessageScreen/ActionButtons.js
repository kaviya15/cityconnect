import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

const ActionButtons = ({ onSpeakToAdmin, onCheckStatus }) => {
  return (
    <View style={styles.row}>
      <TouchableOpacity style={styles.button} onPress={onSpeakToAdmin}>
        <Text style={styles.text}>Speak to Admin</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={onCheckStatus}>
        <Text style={styles.text}>Check Status</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 10,
  },
  button: {
    flex: 1,
    backgroundColor: "#3C3CE8",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontWeight: "600",
  },
});

export default ActionButtons;
