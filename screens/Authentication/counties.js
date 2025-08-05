import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Button, TextInput } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";
import { IPADDRESS } from "@env";

import AsyncStorage from "@react-native-async-storage/async-storage";
const CountiesList = ({ navigation }) => {
  const [sel_counties, setselCounties] = useState([]);
  const [unsel_counties, setunselCounties] = useState([]);
  const [movedElement, setMovedElement] = useState(null);
  const [search, setSearch] = useState("");

  const updateSelectedCounties = (data) => {
    setselCounties((prev) => [...data.filter((element) => element.selected)]);
    setunselCounties((prev) => [
      ...data.filter((element) => !element.selected),
    ]);
  };

  useEffect(() => {
    const fetchCounties = async () => {
      try {
        const response = await fetch(
          IPADDRESS + ":5001/api/county/get_counties"
        );
        const result = await response.json();
        if (result && result.data) {
          updateSelectedCounties(result.data);
        } else {
          console.error("Invalid response format:", result);
        }
      } catch (error) {
        console.error("Error fetching counties:", error);
      }
    };

    fetchCounties();
  }, []);

  const toggleSelection = (id) => {
    setunselCounties((prevCounties) => {
      const element = prevCounties.find((county) => county.id === id);
      if (element) setselCounties((prevCounties) => [...prevCounties, element]);
      return prevCounties.filter((county) => county.id !== id);
    });
  };

  const toggleUnSelection = (id) => {
    setselCounties((prevCounties) => {
      const element = prevCounties.find((county) => county.id === id);
      if (element)
        setunselCounties((prevCounties) => [...prevCounties, element]);
      return prevCounties.filter((county) => county.id !== id);
    });
  };

  const skip = () => {
    navigation.navigate("TabNavigator");
  };

  const saveCounties = async () => {
    try {
      let id = await AsyncStorage.getItem("userId");
      id = parseInt(id);
      const response = fetch(
        IPADDRESS +":5001/api/county/follow_counties",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: id,
            values: sel_counties.map((item) => parseInt(item.id)),
          }),
        }
      );
      console.log(
        "counties response",
        sel_counties,
        JSON.stringify({
          id: id,
          values: sel_counties.map((item) => parseInt(item.id)),
        })
      );
      if (response) {
        navigation.navigate("TabNavigator");
      }
    } catch (err) {}
  };
  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.topWrapper}>
        <TouchableOpacity onPress={() => skip()}>
          <Text style={styles.skip_text}>skip for now</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Select Counties</Text>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#9E9E9E" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Search"
          placeholderTextColor="#9E9E9E"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <View style={styles.container}>
        {sel_counties.length > 0 ? (
          sel_counties.map((county) => (
            <TouchableOpacity
              onPress={() => toggleUnSelection(county.id)}
              key={county.id}
              style={styles.selected}
            >
              <Text style={styles.selectedText}>{county.counties_name}</Text>
              <Text style={styles.checkmark}>✔</Text>
            </TouchableOpacity>
          ))
        ) : (
          <Text style={{ marginHorizontal: 16 }}>No Counties Selected</Text>
        )}
      </View>

      <View style={styles.line}></View>

      <View style={styles.container}>
        {unsel_counties.map((county) => (
          <TouchableOpacity
            onPress={() => toggleSelection(county.id)}
            key={county.id}
            style={styles.unselected}
          >
            <Text style={styles.unselectedText}>{county.counties_name}</Text>
            <Text style={styles.plus}>+</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={saveCounties}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: "#FAFAFA",
    paddingTop: 10,
  },
  button: {
    backgroundColor: "#1DA1F2",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    marginHorizontal: 20,
    marginTop: 30,
    marginBottom: 50,
    alignSelf: "center",
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
  label: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4A148C",
    marginVertical: 12,
    marginHorizontal: 16,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFEFEF",
    borderRadius: 24,
    paddingHorizontal: 12,
    height: 44,
    width: "90%",
    alignSelf: "center",
    marginBottom: 15,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    height: 44,
    backgroundColor: "transparent",
    paddingVertical: 0,
  },
  selected: {
    backgroundColor: "#D1C4E9",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
    margin: 5,
  },
  unselected: {
    backgroundColor: "#E0E0E0",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
    margin: 5,
  },
  selectedText: {
    color: "#4A148C",
    fontWeight: "bold",
    marginRight: 5,
  },
  unselectedText: {
    color: "#333",
    fontWeight: "600",
    marginRight: 5,
  },
  checkmark: {
    fontSize: 14,
    color: "#4A148C",
  },
  plus: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#555",
  },
  line: {
    width: "92%",
    alignSelf: "center",
    height: 1,
    backgroundColor: "#CCC",
    marginVertical: 15,
  },
  skip_text: {
    fontSize: 14,
    color: "#1DA1F2",
    paddingHorizontal: 16,
    paddingBottom: 8,
    paddingTop: 4,
    textDecorationLine: "underline",
    fontWeight: "600",
    alignSelf: "flex-start",
  },
  topWrapper: {
    paddingTop: 40, // ensures it's below notch/status bar
    paddingHorizontal: 16,
    alignSelf: "flex-start",
  },
  skip_text: {
    fontSize: 14,
    color: "#1DA1F2",
    textDecorationLine: "underline",
    fontWeight: "600",
  },
});

export default CountiesList;
