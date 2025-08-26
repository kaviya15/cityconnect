import React, { useEffect, useState, useRef } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { io } from "socket.io-client";
import { IPADDRESS } from "@env";

const API_BASE = `${IPADDRESS}:5001/api/conversation`;
const SOCKET_URL = `${IPADDRESS}:5001`;
const socket = io(SOCKET_URL, { transports: ["websocket"] });

const ChatWithAdminModal = ({ visible, onClose, issueId }) => {
  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [currentUserId, setCurrentUserId] = useState(null);
  const flatListRef = useRef(null);

  // Load logged-in userId once
  useEffect(() => {
    const loadUserId = async () => {
      const uid = await AsyncStorage.getItem("userId");
      setCurrentUserId(uid);
    };
    loadUserId();
  }, []);

  // Load existing conversation (if any) when modal opens
  useEffect(() => {
    if (!visible) return;

    const loadConversation = async () => {
      try {
        const res = await fetch(`${API_BASE}/check_convo/${issueId}`);
        const conv = await res.json();

        if (conv) {
          console.log("conv" , conv)
          setConversation(conv);
          setMessages(conv.messages || []);
          socket.emit("conversation:join", conv._id);
        } else {
          console.log("No conversation yet for this issue");
        }
      } catch (err) {
        console.error("Error loading conversation:", err);
      }
    };

    loadConversation();

    // Listen for new messages
    socket.on("message:new", (msg) => {
      if (msg.conversationId === conversation?._id) {
        setMessages((prev) => [...prev, msg]);
      }
    });

    // Cleanup
    return () => {
      if (conversation?._id) {
        socket.emit("conversation:leave", conversation._id);
      }
      socket.off("message:new");
    };
  }, [visible]);

  // Send message (create conversation if needed)
  const handleSend = async () => {
    if (!newMessage.trim()) return;
    let userId = await AsyncStorage.getItem("userId");

    let conv = conversation;

    // If conversation doesn't exist yet → create
    if (!conv) {
      try {
        const res = await fetch(`${API_BASE}/start`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            issueId,
            starterId: userId,
            starterType: "user",
          }),
        });
        conv = await res.json();
        setConversation(conv);
        socket.emit("conversation:join", conv._id);
      } catch (err) {
        console.error("Error creating conversation:", err);
        return;
      }
    }

    // Emit message via socket
    socket.emit("message:send", {
      conversationId: conv._id,
      senderId: userId,
      senderType: "user",
      message: newMessage.trim(),
    });

    setNewMessage("");
  };

  return (
    <Modal animationType="fade" transparent visible={visible}>
      <KeyboardAvoidingView behavior="padding" style={styles.backdrop}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Chat with Admin</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Chat List */}
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(item, idx) => idx.toString()}
            contentContainerStyle={styles.messageList}
            renderItem={({ item }) => {
              // console.log("item" , item)
              const isMe = item.senderId === currentUserId;
              return (
                <View
                  style={[
                    styles.messageBubble,
                    isMe ? styles.userBubble : styles.adminBubble,
                  ]}
                >
                  <Text style={styles.sender}>
                    {isMe ? "You" : item.senderType=="admin" ? item.senderType:item.senderName}
                  </Text>
                  <Text>{item.message}</Text>
                  <Text style={styles.timestamp}>
                    {new Date(item.createdAt).toLocaleTimeString()}
                  </Text>
                </View>
              );
            }}
            onContentSizeChange={() =>
              flatListRef.current?.scrollToEnd({ animated: true })
            }
          />

          {/* Input Row */}
          <View style={styles.inputRow}>
            <TextInput
              value={newMessage}
              onChangeText={setNewMessage}
              placeholder="Type your message..."
              style={styles.input}
              placeholderTextColor="#666"
            />
            <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
              <Ionicons name="send" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: width * 0.9,
    height: height * 0.75,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  close: {
    fontSize: 20,
    color: "#3C3CE8",
    fontWeight: "bold",
  },
  messageList: {
    flexGrow: 1,
    paddingVertical: 10,
  },
  messageBubble: {
    padding: 10,
    borderRadius: 10,
    marginVertical: 4,
    maxWidth: "75%",
  },
  userBubble: {
    backgroundColor: "#d1fae5",
    alignSelf: "flex-end",
  },
  adminBubble: {
    backgroundColor: "#e0e7ff",
    alignSelf: "flex-start",
  },
  sender: {
    fontWeight: "bold",
    marginBottom: 2,
  },
  timestamp: {
    fontSize: 11,
    color: "#999",
    marginTop: 2,
    textAlign: "right",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 25,
    fontSize: 16,
    marginRight: 10,
  },
  sendButton: {
    backgroundColor: "#3C3CE8",
    padding: 10,
    borderRadius: 25,
  },
});

export default ChatWithAdminModal;
