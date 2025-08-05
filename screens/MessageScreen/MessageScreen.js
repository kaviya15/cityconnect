import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";import { IPADDRESS } from "@env";

import axios from "axios";
const IssueDetailsScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: IPADDRESS+`:5001/api/message/msg/${id}`,
      headers: {},
    };

    axios
      .request(config)
      .then((response) => {
        setIssue(response.data.data[0]);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

  useEffect(() => {
    console.log(issue);
    setLoading(false);
  }, [issue]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3C3CE8" />
      </View>
    );
  }

  if (!issue && loading == false) {
    return (
      <View style={styles.center}>
        <Text>Could not load the issue details.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{issue.title}</Text>

      <Image
        source={{ uri: issue.coverImageUrl }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.metaContainer}>
        <Text style={styles.metaText}>
          Location: <Text style={styles.bold}>{issue.location_name}</Text>
        </Text>
        <Text style={styles.metaText}>
          Issue happened:{" "}
          <Text style={styles.bold}>
            {new Date(issue.createdAt).toLocaleString()}
          </Text>
        </Text>
      </View>

      {/* <Text style={styles.descriptionHeader}>📝 Description:</Text> */}
      <Text style={styles.description}>{issue.fullDescription}</Text>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginBottom: 20,
  },
  metaContainer: {
    marginBottom: 20,
  },
  metaText: {
    fontSize: 16,
    marginBottom: 4,
    color: "#333",
  },
  bold: {
    fontWeight: "600",
  },
  descriptionHeader: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
  },
  description: {
    fontSize: 16,
    lineHeight: 22,
    color: "#444",
    textAlign: "justify",
  },
  backButton: {
    marginTop: 30,
    backgroundColor: "#3C3CE8",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  backButtonText: {
    color: "#fff",
    fontSize: 16,
  },
});

export default IssueDetailsScreen;
