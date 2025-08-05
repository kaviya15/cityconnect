import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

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
      <View style={styles.cardContent}>
        <Text style={styles.title}>{title}</Text>

        <View style={styles.county_date}>
          <Text style={styles.county}>{county}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>

        <Text style={styles.description}>{description}</Text>

        <View style={styles.actions}>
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
    backgroundColor: "#1e1e1e",
    borderRadius: 12,
    margin: 10,
    overflow: "hidden",
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  cardImage: {
    width: 120,
    height: 120,
    borderRadius: 8,
    margin: 10,
  },
  cardContent: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  county_date: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
  },
  county: {
    fontSize: 13,
    color: "#cccccc",
  },
  date: {
    fontSize: 12,
    color: "#888888",
  },
  description: {
    fontSize: 13,
    color: "#bbbbbb",
    marginTop: 6,
    marginBottom: 10,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  actionBtn: {
    backgroundColor: "#3C3CE8",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  actionText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 13,
  },
});
