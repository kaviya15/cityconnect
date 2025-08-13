import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/Authentication/Register";
import counties from "./screens/Authentication/counties";
import TabNavigator from "./screens/HomeScreen";
import IssueDetailsScreen from "./screens/MessageScreen/MessageScreen";
import { Platform } from "react-native";

const Stack = createStackNavigator();
import { IPADDRESS } from "@env";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(null);
  const [feeds, setFeeds] = useState([]);

  useEffect(() => {
    console.log("rendering app");
    const checkTokenWithBackend = async () => {
      try {
        const token = await AsyncStorage.getItem("userToken");
        console.log("Token", token);
        if (!token) {
          setIsLoggedIn(false);
          return;
        }

        const res = await axios.get(
          `${IPADDRESS}:5001/api/users/auth/validate_token`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        console.log(res, "response");

        if (res.data.valid) {
          setIsLoggedIn(true);
        } else {
          setIsLoggedIn(false);
          await AsyncStorage.removeItem("userToken");
          await AsyncStorage.removeItem("userId");
        }
      } catch (err) {
        console.error("Error during token validation:", err.message);
        setIsLoggedIn(false);
      }
    };

    checkTokenWithBackend();
  }, []);

  if (isLoggedIn === null) return null; // Show loading screen if needed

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
        <Stack.Screen name="TabNavigator" options={{ headerShown: false }}>
          {(props) => <TabNavigator {...props} feeds={feeds} />}
        </Stack.Screen>
        <Stack.Screen
          name="IssueDetails"
          component={IssueDetailsScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
