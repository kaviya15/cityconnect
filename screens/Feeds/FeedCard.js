import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons"; // Make sure you have expo/vector-icons

const { height } = Dimensions.get("window");

const FeedCard = ({
  id,
  county,
  title,
  date,
  description,
  image,
  navigation,
}) => {
  return (
    <View style={styles.card}>
      {image && <Image source={{ uri: image }} style={styles.image} />}

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={3}>
          {title}
        </Text>

        <View style={styles.metaRow}>
          <Text style={styles.county}>{county}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>

        <Text style={styles.description} numberOfLines={5}>
          {description}
        </Text>

        <TouchableOpacity
          style={styles.readMoreBtn}
          onPress={() => navigation.navigate("IssueDetails", { id })}
        >
          <Text style={styles.readMoreText}>Read More</Text>
        </TouchableOpacity>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="heart-outline" size={22} color="#444" />
            <Text style={styles.actionText}>Like</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <Feather name="share" size={20} color="#444" />
            <Text style={styles.actionText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 12,
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    marginHorizontal: 12,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  image: {
    width: "100%",
    height: height * 0.35,
    resizeMode: "cover",
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 8,
    lineHeight: 28,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  county: {
    fontSize: 14,
    fontWeight: "600",
    color: "#444",
  },
  date: {
    fontSize: 13,
    color: "#999",
  },
  description: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24,
    marginBottom: 16,
  },
  readMoreBtn: {
    alignSelf: "flex-start",
    backgroundColor: "#000",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 30,
    marginBottom: 12,
  },
  readMoreText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: 24,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  actionText: {
    fontSize: 14,
    color: "#444",
  },
});

export default FeedCard;
