// ✅ Refactored IssueDetailsScreen based on your new design sketch

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { IPADDRESS } from "@env";

// 🧩 Modular components
import IssueHeader from "./IssueHeader";
import IssueBody from "./IssueBody";
import ActionButtons from "./ActionButtons";
import CommentSection from "./CommentSection";
import ChatWithAdminModal from "./ChatwithAdminModel";
import StatusModal from "./StatusModal";

const IssueDetailsScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState("");
  const [showAdminChat, setShowAdminChat] = useState(false);
  const [showStatus, setShowStatus] = useState(false);

  const staticComments = [
    { id: "1", user: "Alice", text: "This needs urgent attention!" },
    { id: "2", user: "Bob", text: "I noticed this too yesterday." },
    {
      id: "3",
      user: "Charlie",
      text: "Has anyone reported this to the council?",
    },
  ];

  useEffect(() => {
    let config = {
      method: "get",
      url: `${IPADDRESS}:5001/api/message/msg/${id}`,
    };

    axios
      .request(config)
      .then((response) => {
        setIssue(response.data.data[0]);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3C3CE8" />
      </View>
    );
  }

  if (!issue) {
    return (
      <View style={styles.center}>
        <Text>Could not load the issue details.</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={80}
    >
      <View style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#3C3CE8" />
          </TouchableOpacity>

          <IssueHeader issue={issue} />
          <IssueBody issue={issue} />

          <ActionButtons
            onSpeakToAdmin={() => setShowAdminChat(true)}
            onCheckStatus={() => setShowStatus(true)}
          />

          <CommentSection
            comments={staticComments}
            comment={comment}
            setComment={setComment}
            onSend={() => {
              if (comment.trim()) {
                console.log("Send comment:", comment);
                setComment("");
              }
            }}
          />
        </ScrollView>

        {/* Modals */}
        <ChatWithAdminModal
          visible={showAdminChat}
          onClose={() => setShowAdminChat(false)}
          issueId={id}
        />

        <StatusModal
          visible={showStatus}
          onClose={() => setShowStatus(false)}
          status={issue.status || "Initiated"}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
    paddingBottom: 100,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "#e6f0ff",
    alignSelf: "flex-start",
    marginBottom: 16,
  },
});

export default IssueDetailsScreen;
