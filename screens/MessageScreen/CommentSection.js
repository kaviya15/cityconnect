import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const CommentSection = ({ comments, comment, setComment, onSend }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Comments</Text>

      <FlatList
        data={comments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.commentBox}>
            <Text style={styles.user}>{item.user}</Text>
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
        <TouchableOpacity style={styles.sendButton} onPress={onSend}>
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
});

export default CommentSection;
