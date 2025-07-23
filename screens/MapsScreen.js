import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import MapView, { Marker, Callout } from "react-native-maps";
import * as Location from "expo-location";
import axios from "axios";

const IssueMapScreen = () => {
  const [location, setLocation] = useState(null);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permission to access location was denied");
        return;
      }
      const location = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 1000,
          distanceInterval: 1,
        },
        (location) => {
          console.log("📍 Updated location:", location.coords);
          setLocation(location.coords);
          setLoading(false);
        }
      );
    })();
  }, []);
  useEffect(() => {
    if (location && location.latitude) {
      let data = JSON.stringify({
        lat: location.latitude,
        lng: location.longitude,
      });

      let config = {
        method: "post",
        maxBodyLength: Infinity,
        url: "http://192.168.1.7:5001/api/message/nearby_issues",
        headers: {
          "Content-Type": "application/json",
        },
        data: data,
      };

      axios
        .request(config)
        .then((response) => {
          console.log(JSON.stringify(response.data.issues));
          setIssues(response.data.issues);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  }, [location]);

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
          <Callout>
            <Text style={{ fontWeight: "bold" }}>{issue.title}</Text>
            <Text>{issue.shortDescription}</Text>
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
