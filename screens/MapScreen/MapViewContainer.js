import React from "react";
import { StyleSheet, TouchableOpacity, Text, View } from "react-native";
import MapView, { Polygon } from "react-native-maps";
import IssueMarker from "./IssueMarker";

const MapViewContainer = ({
  location,
  issues,
  onRegionChange,
  navigation,
  onFilterOpen,
  onLocateMePress,
  selectedRadiusKm,
  onGetDirectionOpen,
}) => {
  const radiusZoom = {
    1: 0.005,
    2: 0.01,
    5: 0.05,
    10: 0.1,
    20: 0.2,
    50: 0.5,
  };

  const latitudeDelta = radiusZoom[selectedRadiusKm] || 0.05;
  const longitudeDelta = radiusZoom[selectedRadiusKm] || 0.05;

  return (
    <>
      <MapView
        style={styles.map}
        region={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta,
          longitudeDelta,
        }}
        initialRegion={{
          latitude: 53.33306, // Dublin
          longitude: -6.24889,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        onRegionChangeComplete={(region) => {
          onRegionChange(region.latitude, region.longitude);
        }}
        showsUserLocation
      >
        {issues.map((issue) => {
          // If issue has polygon geometry
          if (issue.geometry?.type === "Polygon") {
            const coords = issue.geometry.coordinates[0].map(([lng, lat]) => ({
              latitude: lat,
              longitude: lng,
            }));
            return (
              <React.Fragment key={issue._id}>
                <Polygon
                  coordinates={coords}
                  strokeColor="#FF0000"
                  fillColor="rgba(255,0,0,0.3)"
                  strokeWidth={2}
                />
                <IssueMarker issue={issue} navigation={navigation} />
              </React.Fragment>
            );
          }

          // Fallback: normal marker
          return (
            <IssueMarker
              key={issue._id}
              issue={issue}
              navigation={navigation}
            />
          );
        })}
      </MapView>

      <View style={styles.floatingControls}>
        <TouchableOpacity style={styles.filterButton} onPress={onFilterOpen}>
          <Text style={styles.filterIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default MapViewContainer;

const styles = StyleSheet.create({
  map: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  floatingControls: {
    position: "absolute",
    right: 15,
    top: 100,
    zIndex: 10,
    alignItems: "center",
  },
  locateButton: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 30,
    marginBottom: 10,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
  },
  filterButton: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 30,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
  },
  locateIcon: {
    fontSize: 20,
  },
  filterIcon: {
    fontSize: 20,
  },
});
