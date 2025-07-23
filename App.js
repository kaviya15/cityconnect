import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import LoginScreen from "./screens/Authentication/Login";
import RegisterScreen from "./screens/Authentication/Register";
import { StyleSheet } from "react-native";
import counties from "./screens/Authentication/counties";
import TabNavigator from "./screens/HomeScreen"; // Import TabNavigator
import AsyncStorage from "@react-native-async-storage/async-storage";
import IssueDetailsScreen from "./screens/MessageScreen/MessageScreen";
const Stack = createStackNavigator();

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  // Check if session exists when the app starts
  useEffect(() => {
    const checkSession = async () => {
      try {
        const token = await AsyncStorage.getItem("userToken");
        if (token) {
          setIsLoggedIn(true); // If token exists, the user is logged in
        } else {
          setIsLoggedIn(false); // If no token, user is not logged in
        }
      } catch (error) {
        console.error("Error checking session:", error);
      }
    };

    checkSession();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={isLoggedIn ? "TabNavigator" : "Login"}>
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="County"
          component={counties}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="TabNavigator" // Navigate here once logged in
          component={TabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="IssueDetails"
          component={IssueDetailsScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    color: "black",
  },
});

export default App;
