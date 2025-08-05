// NotificationScreen.js
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons"; // For icons
import { ScrollView, SafeAreaView } from "react-native";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
// Notification Item Component
const NotificationItem = ({ notification, onMarkAsRead }) => (
  <View
    style={[
      styles.notificationItem,
      notification.isRead && styles.readNotification,
    ]}
  >
    <View style={styles.notificationHeader}>
      <Text style={styles.notificationTitle}>{notification.title}</Text>
      {/* {!notification.isRead && (
        <TouchableOpacity
          style={styles.markAsReadButton}
          onPress={() => onMarkAsRead(notification.id)}
        >
          <Text style={styles.markAsReadText}>Mark as Read</Text>
        </TouchableOpacity>
      )} */}
    </View>
    <Text style={styles.notificationMessage}>{notification.message}</Text>
    <Text style={styles.notificationTime}>
      {new Date(notification.timestamp).toLocaleString()}
    </Text>
  </View>
);

const NotificationScreen = () => {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  // Example state for notifications
  const [notifications, setNotifications] = useState([
    {
      id: "1",
      title: "New Issue Reported",
      message: "A pothole has been reported near Main Street.",
      timestamp: Date.now(),
      isRead: false,
    },
    {
      id: "2",
      title: "Disruption Alert",
      message: "Scheduled roadwork on Park Avenue, expect delays.",
      timestamp: Date.now(),
      isRead: false,
    },
    {
      id: "3",
      title: "New Comment",
      message: "Someone commented on your reported issue.",
      timestamp: Date.now(),
      isRead: true,
    },
    {
      id: "4",
      title: "New Comment",
      message: "Someone commented on your reported issue.",
      timestamp: Date.now(),
      isRead: true,
    },
    {
      id: "5",
      title: "New Comment",
      message: "Someone commented on your reported issue.",
      timestamp: Date.now(),
      isRead: true,
    },
    {
      id: "6",
      title: "New Comment",
      message: "Someone commented on your reported issue.",
      timestamp: Date.now(),
      isRead: true,
    },
    {
      id: "7",
      title: "New Comment",
      message: "Someone commented on your reported issue.",
      timestamp: Date.now(),
      isRead: true,
    },
    {
      id: "8",
      title: "New Comment",
      message: "Someone commented on your reported issue.",
      timestamp: Date.now(),
      isRead: true,
    },
  ]);

  // Function to mark a notification as read
  const markAsRead = (notificationId) => {
    setNotifications((prevNotifications) =>
      prevNotifications.map((notification) =>
        notification.id === notificationId
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        paddingBottom: tabBarHeight + insets.bottom + 20,
        paddingHorizontal: 16,
        paddingTop: 10,
        gap: 16,
      }}
    >
      <View style={styles.container}>
        <Text style={styles.header}>Notifications</Text>
        <FlatList
          data={notifications}
          renderItem={({ item }) => (
            <NotificationItem notification={item} onMarkAsRead={markAsRead} />
          )}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    // backgroundColor: "#f9f9f9",
    marginTop: 40,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 40,
    color: "#333",
  },
  notificationItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    borderLeftWidth: 5,
    borderLeftColor: "#007BFF",
  },
  readNotification: {
    backgroundColor: "#e0e0e0",
  },
  notificationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  markAsReadButton: {
    backgroundColor: "#007BFF",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  markAsReadText: {
    color: "#fff",
    fontSize: 12,
  },
  notificationMessage: {
    fontSize: 14,
    color: "#555",
    marginTop: 5,
  },
  notificationTime: {
    fontSize: 12,
    color: "#999",
    marginTop: 5,
  },
});

export default NotificationScreen;
