import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  StyleSheet,
  Image,
  CheckBox,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import axios from "axios";
import MapView, { Marker } from "react-native-maps";
import MapPicker from "../maps/MapScreen";
import { Modal, FlatList, Pressable } from "react-native";
import { IPADDRESS } from "@env";

export default function IssueEditor() {
  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  const [isPoll, setIsPoll] = useState(false);
  const [location, setLocation] = useState("");
  const [mapRegion, setMapRegion] = useState(null);
  const [selectedCoords, setSelectedCoords] = useState(null);
  const [tagList, setTagList] = useState([
    "Pothole",
    "Littering",
    "Broken Light",
  ]);
  const [selectedTag, setSelectedTag] = useState("");
  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const [customTag, setCustomTag] = useState("");
  const pickCoverImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert("Permission to access media library is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      setCoverImage(result.assets[0].uri);
    }
  };

  const getLocation = async () => {
    try {
      // Request permission and get current position (latitude and longitude)
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permission to access location was denied");
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      alert(location);
      setLocation(`${location.coords.latitude}, ${location.coords.longitude}`);
    } catch (error) {
      console.error("Error getting location", error);
      alert("Could not get location. Please enter it manually.");
    }
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("shortDescription", shortDescription);
    formData.append("fullDescription", description);
    formData.append("tags", selectedTag);
    formData.append("lng", location.longitude);
    formData.append("lat", location.latitude);

    if (coverImage) {
      formData.append("image", coverImage);
    }

    try {
      const response = await axios.post(
        IPADDRESS +":5001/api/message/",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      console.log("Issue created:", response.data);
      alert("Issue submitted successfully!");
    } catch (error) {
      console.error("Submit error:", error);
      alert("Error submitting issue.");
    }
  };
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

          setMapRegion({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          });
        }
      );
    })();
  }, []);

  useEffect(() => {
    console.log("location", location);
  }, [location]);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Report an issue</Text>
        <Text style={styles.label}>Title</Text>
        <TextInput
          placeholder="Issue title"
          style={styles.input}
          value={title}
          onChangeText={setTitle}
        />

        {/* Type of Issue */}

        <Text style={styles.label}>Type of Issue</Text>
        <TouchableOpacity
          style={styles.dropdownBox}
          onPress={() => setDropdownVisible(true)}
        >
          <Text style={{ color: selectedTag ? "#000" : "#999" }}>
            {selectedTag || "Select or add a type"}
          </Text>
          <Ionicons name="chevron-down" size={20} color="#999" />
        </TouchableOpacity>
        <Modal visible={isDropdownVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>Choose or Add Issue Type</Text>

              <FlatList
                data={tagList}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                  <Pressable
                    style={styles.tagItem}
                    onPress={() => {
                      setSelectedTag(item);
                      setDropdownVisible(false);
                    }}
                  >
                    <Text>{item}</Text>
                  </Pressable>
                )}
              />

              <TextInput
                placeholder="Add custom tag"
                style={styles.input}
                value={customTag}
                onChangeText={setCustomTag}
              />
              <TouchableOpacity
                style={styles.addTagButton}
                onPress={() => {
                  if (customTag.trim()) {
                    setTagList((prev) => [...prev, customTag]);
                    setSelectedTag(customTag);
                    setCustomTag("");
                    setDropdownVisible(false);
                  }
                }}
              >
                <Text style={styles.submitText}>Add</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setDropdownVisible(false)}>
                <Text
                  style={{ color: "red", marginTop: 10, textAlign: "center" }}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* <View style={styles.dropdownPlaceholder}>
          <Text style={{ color: "#999" }}>Select a type</Text>
          <Ionicons name="chevron-down" size={20} color="#999" />
        </View> */}
        <Text style={styles.label}>Short Description</Text>
        <TextInput
          placeholder="Short summary for preview"
          style={styles.input}
          value={shortDescription}
          onChangeText={setShortDescription}
        />
        {/* Description */}
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={styles.descriptionBox}
          multiline
          placeholder="Describe the issue..."
          value={description}
          onChangeText={setDescription}
        />

        {/* Upload Image */}
        <Text style={styles.label}>Upload image/video</Text>
        <TouchableOpacity style={styles.uploadBox} onPress={pickCoverImage}>
          {coverImage ? (
            <Image source={{ uri: coverImage }} style={styles.uploadedImage} />
          ) : (
            <>
              <Ionicons name="add-circle-outline" size={32} color="#999" />
              <Text style={{ color: "#999", marginTop: 8 }}>
                Upload image/video
              </Text>
            </>
          )}
        </TouchableOpacity>

        {/* Poll */}
        <View style={styles.pollBox}>
          {/* <CheckBox
            value={isPoll}
            onValueChange={setIsPoll}
            tintColors={{ true: "#3C3CE8", false: "#ccc" }} // optional for color styling
          /> */}
          {/* <Text style={{ marginLeft: 8 }}>Make it as a poll</Text> */}
        </View>

        <Text style={styles.label}>Select Location on Map</Text>

        <MapPicker onLocationSelect={setLocation} />
        {/* <View
          style={{
            height: 200,
            borderRadius: 10,
            overflow: "hidden",
            marginTop: 10,
          }}
        >
          {mapRegion && (
            <MapView
              style={{ flex: 1 }}
              initialRegion={mapRegion}
              onPress={(e) => setSelectedCoords(e.nativeEvent.coordinate)}
            >
              {selectedCoords && <Marker coordinate={selectedCoords} />}
            </MapView>
          )}
        </View> */}

        {/* Submit */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: { padding: 20 },
  heading: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 20,
    textAlign: "center",
  },
  label: {
    fontSize: 14,
    color: "#333",
    marginBottom: 6,
    marginTop: 20,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    borderColor: "#ddd",
    borderWidth: 1,
    marginBottom: 6,
  },
  dropdownPlaceholder: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  descriptionBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 14,
    minHeight: 120,
    textAlignVertical: "top",
  },
  uploadBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingVertical: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  uploadedImage: {
    width: "100%",
    height: 180,
    borderRadius: 10,
  },
  pollBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },
  mapPreview: {
    width: "100%",
    height: 150,
    borderRadius: 10,
    marginTop: 10,
  },
  submitButton: {
    backgroundColor: "#3C3CE8",
    marginTop: 30,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  submitText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  dropdownBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  modalBox: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    maxHeight: "70%",
  },

  modalTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    textAlign: "center",
  },

  tagItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  addTagButton: {
    backgroundColor: "#3C3CE8",
    marginTop: 10,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
});
