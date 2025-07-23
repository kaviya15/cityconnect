import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/Ionicons";
import MapsScreen from "./MapsScreen";
import NotificationsScreen from "./NotificationsScreen";
import ProfileScreen from "./ProfileScreen";
import FeedScreen from "./Feeds/FeedScreen";
import IssuePostEditor from "./Editor/IssuePostEditor";
import IssueEditor from "./Editor/IssueEditor";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === "Home") {
            iconName = "home-outline";
          } else if (route.name === "Location") {
            iconName = "location-outline";
          } else if (route.name === "Issue") {
            iconName = "document-text-outline";
          } else if (route.name === "Notifications") {
            iconName = "notifications-outline";
          } else if (route.name === "Profile") {
            iconName = "person-outline";
          }
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#5B3CC4",
        tabBarInactiveTintColor: "gray",
      })}
    >
      <Tab.Screen
        options={{ headerShown: false }}
        name="Home"
        component={FeedScreen}
      />
      <Tab.Screen
        options={{ headerShown: false }}
        name="Location"
        component={MapsScreen}
      />
      <Tab.Screen
        options={{ headerShown: false }}
        name="Issue"
        component={IssueEditor}
      />
      {/* <Tab.Screen
        options={{ headerShown: false }}
        name="Issue"
        component={IssuePostEditor}
      /> */}
      <Tab.Screen
        options={{ headerShown: false }}
        name="Notifications"
        component={NotificationsScreen}
      />
      <Tab.Screen
        options={{ headerShown: false }}
        name="Profile"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}
