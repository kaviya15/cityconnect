import React, { useEffect, useState, useRef } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  TouchableOpacity,
  Text,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { Ionicons } from "@expo/vector-icons";

const MapPicker = ({ onLocationSelect }) => {
  const [location, setLocation] = useState(null);
  const [marker, setMarker] = useState(null);
  const mapRef = useRef(null);

  useEffect(() => {
    const getPermission = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permission denied");
      }
    };
    getPermission();
  }, []);

  const handleLocateMe = async () => {
    const loc = await Location.getCurrentPositionAsync({});
    console.log("loc coords", loc);
    const coords = {
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    };
    setLocation(coords);
    setMarker(coords);
    onLocationSelect(coords);
    mapRef.current.animateToRegion({
      ...coords,
      latitudeDelta: 0.005,
      longitudeDelta: 0.005,
    });
  };

  const handleMapPress = (e) => {
    const coords = e.nativeEvent.coordinate;
    console.log("coords", coords);
    setMarker(coords);
    onLocationSelect(coords);
  };

  return (
    <View style={styles.container}>


      <MapView
        ref={mapRef}
        style={{ flex: 1 }}
        // style={styles.map}
        onPress={handleMapPress}
        showsUserLocation={false}
        initialRegion={{
          latitude: 53.34783,
          longitude: -6.268072,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {marker && (
          <Marker
            coordinate={marker}
            draggable
            onDragEnd={(e) => {
              const coords = e.nativeEvent.coordinate;
              setMarker(coords);
              onLocationSelect(coords);
            }}
          />
        )}
      </MapView>

      <TouchableOpacity style={styles.locateBtn} onPress={handleLocateMe}>
        <Ionicons name="locate" size={24} color="#fff" />
        <Text style={{ color: "white", fontWeight: "bold", marginLeft: 6 }}>
          Locate Me
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 350,
    width: Dimensions.get("window").width,
  },
  map: {
   width:"100%",
   height:"100%"
  },
  locateBtn: {
    flexDirection: "row",
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#3B82F6",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignItems: "center",
    elevation: 4,
  },
});

export default MapPicker;
