import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
} from "react-native";
import axios from "axios";
import { Ionicons } from "@expo/vector-icons";
import { IPADDRESS } from "@env";
const CommentSection = ({ messageId }) => {
  const [allComments, setAllComments] = useState([]);
  const [visibleCount, setVisibleCount] = useState(3);
  const [comment, setComment] = useState("");

  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    try {
      const response = await axios.get(
        `${IPADDRESS}:5001/api/comments/${messageId}`
      );

      setAllComments(response.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendComment = async () => {
    if (!comment.trim()) return;
    try {
      const res = await axios.post(IPADDRESS + ":5001/api/comments", {
        messageId,
        userId: "6873a110d2a4ab4d5011899a", // Replace with actual auth user
        text: comment.trim(),
      });
      setAllComments((prev) => [...prev, res.data]);
      setComment("");
    } catch (err) {
      console.error(err);
    }
  };

  const handleLoadPrevious = () => {
    setVisibleCount((prev) => Math.min(prev + 3, allComments.length));
  };

  const visibleComments = allComments.slice(0, visibleCount);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Comments</Text>

      {visibleCount < allComments.length && (
        <TouchableOpacity onPress={handleLoadPrevious}>
          <Text style={styles.loadPrevious}>See previous messages</Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={visibleComments}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.commentBox}>
            <Text style={styles.user}>{item.userId?.name || "User"}</Text>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        )}
        scrollEnabled={false}
      />

      <View style={styles.inputRow}>
        <TextInput
          value={comment}
          onChangeText={setComment}
          placeholder="Write a comment..."
          placeholderTextColor="#555"
          style={styles.input}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSendComment}>
          <Ionicons name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  header: { fontWeight: "bold", marginBottom: 8, fontSize: 16 },
  commentBox: {
    backgroundColor: "#f2f2f2",
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  user: { fontWeight: "600", marginBottom: 4 },
  text: { color: "#444" },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 30,
    backgroundColor: "#eee",
    marginRight: 8,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: "#3C3CE8",
    padding: 10,
    borderRadius: 30,
  },
  loadPrevious: {
    color: "#888",
    textAlign: "center",
    marginBottom: 10,
    fontStyle: "italic",
  },
});

export default CommentSection;
