import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  Alert,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { IPADDRESS } from "@env";

const { width } = Dimensions.get("window");
const API_BASE = IPADDRESS + ":5001/api/saved";

const FeedCard = ({
  id,
  county,
  title,
  date,
  description,
  image,
  navigation,
}) => {
  const [saved, setSaved] = useState(false);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    (async () => {
      const uid = await AsyncStorage.getItem("userId");
      setUserId(uid);
    })();
  }, []);

  const toggleSave = async () => {
    if (!userId) {
      Alert.alert("Login required", "You must be logged in to save issues");
      return;
    }

    try {
      if (saved) {
        // 🔹 Unsave
        await fetch(`${API_BASE}/unsave`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId, issueId: id }),
        });
        setSaved(false);
      } else {
        // 🔹 Save
        
        await fetch(`${API_BASE}/save`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId, issueId: id }),
        });
        setSaved(true);
      }
    } catch (err) {
      Alert.alert("Error", "Something went wrong while saving");
      console.error("Save error:", err);
    }
  };

  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.readMoreBtn}
        onPress={() => navigation.navigate("IssueDetails", { id })}
      >
        <View>
          {image && (
            <View>
              <Image source={{ uri: image }} style={styles.image} />
              {/* Save + Share Icons */}
              <View style={styles.iconOverlay}>
                <TouchableOpacity style={styles.iconButton}>
                  <Feather name="share" size={18} color="#fff" />
                </TouchableOpacity>

                {/* Bookmark toggle */}
                <TouchableOpacity
                  style={styles.iconButton}
                  onPress={toggleSave}
                >
                  <Feather
                    name={saved ? "bookmark" : "bookmark"}
                    size={18}
                    color={saved ? "yellow" : "#fff"}
                  />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>

          <Text style={styles.description} numberOfLines={6}>
            {description}
          </Text>

          <View style={styles.metaRow}>
            <Text style={styles.date}>{date}</Text>
            <Text style={styles.county}>Posted by {county}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: width - 20,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 16,
    marginHorizontal: 10,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
  },
  iconOverlay: {
    position: "absolute",
    bottom: 10,
    right: 10,
    flexDirection: "row",
    gap: 12,
  },
  iconButton: {
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 6,
    borderRadius: 16,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: "#333",
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  date: {
    fontSize: 13,
    color: "#999",
  },
  county: {
    fontSize: 13,
    color: "#999",
    fontStyle: "italic",
  },
});

export default FeedCard;
