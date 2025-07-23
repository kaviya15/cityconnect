import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

const FeedCard = ({
  id,
  county,
  title,
  date,
  description,
  category,
  image,
  navigation,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <Text style={styles.title}>{title}</Text>
        {/* <Text style={styles.county}>📍 {county}</Text> */}

        <View style={styles.county_date}>
          {/* <Text style={styles.category}>🏷️ {category}</Text> */}
          <Text style={styles.county}>{county}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
        <Text style={styles.description}>{description}</Text>
        <View style={styles.actions}>
          {/* <TouchableOpacity style={styles.actionBtn}>
            <FontAwesome name="share" size={18} color="#333" />
            <Text style={styles.actionText}>Share</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <FontAwesome name="thumbs-up" size={18} color="#333" />
            <Text style={styles.actionText}>Vote</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <FontAwesome name="comment" size={18} color="#333" />
            <Text style={styles.actionText}>Comment</Text>
          </TouchableOpacity> */}

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => navigation.navigate("IssueDetails", { id })}
          >
            <Text style={styles.actionText}>Read More</Text>
          </TouchableOpacity>
        </View>
      </View>
      {image && <Image source={{ uri: image }} style={styles.cardImage} />}
    </View>
  );
};

export default FeedCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    margin: 10,
    overflow: "hidden",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    flexDirection: "row",
    alignItems: "center",
  },
  cardImage: {
    width: 150,
    height: 150,
    borderRadius: 10,
    margin: 5,
  },
  cardContent: {
    flex: 1,
    padding: 10,
  },
  county_date: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  county: {
    fontSize: 14,
    // fontWeight: "bold",
    // color: "#007BFF",
  },
  category: {
    fontSize: 12,
    color: "#6c757d",
    marginVertical: 6,
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
  date: {
    fontSize: 12,
    color: "#888",
    marginVertical: 4,
  },
  description: {
    fontSize: 12,
    color: "#444",
    marginVertical: 8,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  actionBtn: {
    backgroundColor: "#3C3CE8", // Solid blue background
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20, // Rounded corners
    alignItems: "center",
    justifyContent: "center",
  },

  actionText: {
    color: "#fff", // White text
    fontSize: 14,
    fontWeight: "bold",
  },
});
