import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import * as Location from "expo-location";
import axios from "axios";
import { IPADDRESS } from "@env";

import MapViewContainer from "./MapScreen/MapViewContainer";
import SearchBar from "./MapScreen/SearchBar";
import FilterModal from "./MapScreen/FilterModal";
import MapView, { PROVIDER_GOOGLE } from "react-native-maps";

const IssueMapScreen = ({ navigation }) => {
  const [location, setLocation] = useState(null);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const [filterVisible, setFilterVisible] = useState(false);
  const [proximity, setProximity] = useState(2);
  const [issueType, setIssueType] = useState("all");

  const fetchIssues = (lat, lng) => {
    console.log("fetching isseyes1", lat, lng);
    const data = JSON.stringify({ lat, lng, proximity, issueType });
    axios
      .post(IPADDRESS + ":5001/api/message/nearby_issues", data, {
        headers: { "Content-Type": "application/json" },
      })
      .then((res) => setIssues(res.data.issues))
      .catch((err) => console.error("❌ Failed to fetch issues", err));
  };

  const geocodeLocation = async (placeName) => {
    try {
      const res = await axios.get(
        `https://nominatim.openstreetmap.org/search?q=${placeName}&format=json&limit=1`
      );
      if (res.data.length > 0) {
        const { lat, lon } = res.data[0];
        const coords = {
          latitude: parseFloat(lat),
          longitude: parseFloat(lon),
        };
        setLocation(coords);
        fetchIssues(coords.latitude, coords.longitude);
      } else {
        alert("Location not found");
      }
    } catch (err) {
      alert("Failed to search location");
    }
  };

  useEffect(() => {
    (async () => {
      console.log("map screens");
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permission to access location was denied");
        return;
      }
      console.log("map status", status);
      const subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 1000,
          distanceInterval: 1,
        },
        (loc) => {
          setLocation(loc.coords);
          setLoading(false);
          fetchIssues(loc.coords.latitude, loc.coords.longitude);
        }
      );
      return () => subscription?.remove();
    })();
  }, []);

  if (loading || !location) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }
  const handleLocateMePress = async () => {
    try {
      const loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
      fetchIssues(loc.coords.latitude, loc.coords.longitude);
    } catch (err) {
      alert("Unable to fetch current locatiwwon");
      console.error(err);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        onSearch={() => geocodeLocation(searchQuery)}
      />
      <MapViewContainer
        location={location}
        issues={issues}
        onRegionChange={(lat, lng) => fetchIssues(lat, lng)}
        navigation={navigation}
        onFilterOpen={() => setFilterVisible(true)}
        onLocateMePress={handleLocateMePress}
        selectedRadiusKm={proximity} 
      />
      <FilterModal
        visible={filterVisible}
        proximity={proximity}
        setProximity={setProximity}
        issueType={issueType}
        setIssueType={setIssueType}
        onClose={() => setFilterVisible(false)}
        onApply={() => {
          setFilterVisible(false);
          setLocation((prev) => ({ ...prev })); // triggers map region reset
          fetchIssues(location.latitude, location.longitude);
        }}
      />
    </View>
  );
};

export default IssueMapScreen;

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  map: {
    flex: 1, // Ensures MapView takes the full container size
  },
});
/**
 *  <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        onSearch={() => geocodeLocation(searchQuery)}
      />

       <MapViewContainer
        location={location}
        issues={issues}
        onRegionChange={(lat, lng) => fetchIssues(lat, lng)}
        navigation={navigation}
        onFilterOpen={() => setFilterVisible(true)}
        onLocateMePress={handleLocateMePress}
        selectedRadiusKm={proximity} // ✅ this makes zoom adapt to radius
      />
 */
