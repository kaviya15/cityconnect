import React from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
} from "react-native";

const SearchBar = ({ value, onChange, onSearch }) => (
  <View style={styles.searchContainer}>
    <TextInput
      placeholder="Search location (e.g., Leixlip)"
      value={value}
      onChangeText={onChange}
      onSubmitEditing={onSearch}
      returnKeyType="search"
      style={styles.searchInput}
    />
    {value.length > 0 && (
      <TouchableOpacity onPress={() => onChange("")} style={styles.clearButton}>
        <Text style={styles.clearText}>X</Text>
      </TouchableOpacity>
    )}
  </View>
);

export default SearchBar;

const styles = StyleSheet.create({
  searchContainer: {
    position: "absolute",
    top: 30,
    left: 10,
    right: 10,
    zIndex: 10,
    backgroundColor: "white",
    borderRadius: 10,
    paddingLeft: 12,
    paddingRight: 42,
    paddingVertical: 6,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    flexDirection: "row",
    alignItems: "center",
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
  },
  clearButton: {
    position: "absolute",
    right: 12,
    padding: 5,
  },
  clearText: {
    fontSize: 16,
  },
});
