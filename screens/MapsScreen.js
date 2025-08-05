import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import MapView, { Marker, Callout } from "react-native-maps";
import * as Location from "expo-location";
import axios from "axios";
import { IPADDRESS } from "@env";
const IssueMapScreen = ({ navigation }) => {
  const [location, setLocation] = useState(null);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch issues near given lat/lng
  const fetchIssues = (lat, lng) => {
    console.log("callidng fetch iseues");
    const data = JSON.stringify({ lat, lng });

    const config = {
      method: "post",
      maxBodyLength: Infinity, 
      url: IPADDRESS +":5001/api/message/nearby_issues",
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
    };

    axios
      .request(config)
      .then((response) => {
        console.log("✅ Nearby issues updated,");
        for (let i of response.data.issues) {
          console.log(i.lat, i.lng, "ehejhj");
        }
        setIssues(response.data.issues);
      })
      .catch((error) => {
        console.log("❌ Failed to fetch issues", error);
      });
  };

  // ✅ Get GPS location
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permission to access location was denied");
        return;
      }
      const subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 1000,
          distanceInterval: 1,
        },
        (loc) => {
          console.log("📍 Updated location:", loc.coords);
          setLocation(loc.coords);
          setLoading(false);
          fetchIssues(loc.coords.latitude, loc.coords.longitude);
        }
      );

      // Optional: unsubscribe when unmounting
      return () => subscription?.remove();
    })();
  }, []);

  // ⏳ Loading screen
  if (loading || !location) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }}
      onRegionChangeComplete={(region) => {
        console.log("🗺 Map moved to:", region.latitude, region.longitude);
        fetchIssues(region.latitude, region.longitude); // ✅ Trigger issue fetch on pan/zoom
      }}
      showsUserLocation
    >
      {issues.map((issue) => (
        <Marker
          key={issue._id}
          coordinate={{
            latitude: parseFloat(issue.lat),
            longitude: parseFloat(issue.lng),
          }}
        >
          <Callout
            onPress={() =>
              navigation.navigate("IssueDetails", { id: issue._id })
            }
          >
            <TouchableOpacity>
              <Text style={{ fontWeight: "bold" }}>{issue.title}</Text>
              <Text>{issue.shortDescription}</Text>
            </TouchableOpacity>
          </Callout>
        </Marker>
      ))}
    </MapView>
  );
};

export default IssueMapScreen;

const styles = StyleSheet.create({
  map: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
