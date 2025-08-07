// components/Auth/SocialButton.js
import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

const SocialButton = ({ text, onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.text}>{text}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#fff",
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 40,
    marginBottom: 15,
    width: "100%",
    alignItems: "center",
  },
  text: {
    color: "#000",
    fontWeight: "600",
    fontSize: 16,
  },
});

export default SocialButton;
