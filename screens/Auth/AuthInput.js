// components/Auth/AuthInput.js
import React from "react";
import { TextInput, StyleSheet } from "react-native";

const AuthInput = ({
  placeholder,
  secureTextEntry = false,
  value,
  onChangeText,
}) => (
  <TextInput
    style={styles.input}
    placeholder={placeholder}
    placeholderTextColor="#ccc"
    secureTextEntry={secureTextEntry}
    value={value}
    onChangeText={onChangeText}
  />
);

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#111",
    color: "#fff",
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 15,
    fontSize: 16,
    borderColor: "#333",
    borderWidth: 1,
  },
});

export default AuthInput;
