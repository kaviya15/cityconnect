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
import AsyncStorage from "@react-native-async-storage/async-storage";

const IssueDetailsScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState("");
  const [showAdminChat, setShowAdminChat] = useState(false);
  const [showStatus, setShowStatus] = useState(false);
  const [listComments, setListComments] = useState([]);

  const getMessage = () => {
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
  };
  const getComments = async () => {
    try {
      const response = await axios.get(`${IPADDRESS}:5001/api/comments/${id}`);
      setListComments(response.data); // make sure your backend sends plain array
      console.log(response.data, "comment daata", id);
    } catch (error) {
      console.log("Error fetching comments:", error);
    }
  };
  const handleLikeComment = async (commentId) => {
    // send to backend, then update local state
  };
  const handleSendComment = async () => {
    if (!comment.trim()) return;
    let userId = await AsyncStorage.getItem("userId");
    const payload = {
      messageId: id, // Replace with dynamic id if needed
      userId: userId, // Replace with actual logged-in user ID
      text: comment.trim(),
    };

    try {
      const response = await axios.post(
        `${IPADDRESS}:5001/api/comments`,
        payload
      );

      const newComment = response.data;

      // Update UI with the new comment at the top of the list
      setListComments((prev) => [newComment, ...prev]);
      setComment(""); // Clear the input box
    } catch (error) {
      console.error("Error sending comment:", error);
    }
  };

  const handleReplyToComment = async (parentId, replyText) => {
    const newReply = {
      messageId: id,
      userId: "YOUR_USER_ID",
      text: replyText,
      parentId: parentId,
    };

    const res = await axios.post(`${IPADDRESS}:5001/api/comments`, newReply);

    // add reply to correct comment
    setListComments((prev) =>
      prev.map((comment) =>
        comment._id === parentId
          ? { ...comment, replies: [...(comment.replies || []), res.data] }
          : comment
      )
    );
  };
  useEffect(() => {
    getMessage();
    getComments();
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

          <CommentSection messageId={id} />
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
