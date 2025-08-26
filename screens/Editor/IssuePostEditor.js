import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import * as ImagePicker from "react-native-image-picker";
import TagSlider from "./TagSlider";
import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import axios from "axios";
import { IPADDRESS } from "@env";

export default function IssuePostEditor() {
  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [coverImage, setCoverImage] = useState(null);
  const [location, setLocation] = useState("");

  const pickCoverImage = () => {
    ImagePicker.launchImageLibrary({ mediaType: "photo" }, (response) => {
      if (response?.assets && response.assets.length > 0) {
        setCoverImage(response.assets[0].uri);
      }
    });
  };

  const getLocation = async () => {
    try {
      // Request permission and get current position (latitude and longitude)
      let { status } = await Location.requestForegroundPermissionsAsync();
      console.log("status", status, Location.getCurrentPositionAsync);
      if (status !== "granted") {
        alert("Permission to access location was denied");
        return;
      }
      // alert("Trying to get location");

      const location = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 1000,
          distanceInterval: 1,
        },
        (location) => {
          console.log("📍 Updated location:", location.coords);
          setLocation(
            `${location.coords.latitude}, ${location.coords.longitude}`
          );
        }
      );
    } catch (error) {
      console.error("Error getting location", error);
      // alert("Could not get location. Please enter it manually.");
    }
  };

  const handleSubmit = async () => {
    const formData = new FormData();

    formData.append("title", title);
    formData.append("shortDescription", shortDescription);
    formData.append("fullDescription", description);
    formData.append("tags", selectedTags.join(",")); // Convert tags array to a comma-separated string
    formData.append("lng", "53.2185"); // Use a static or dynamic lat value
    formData.append("lat", "-6.6661"); // Use a static or dynamic lng value

    // If coverImage exists, append it as a file
    if (coverImage) {
      formData.append("media", coverImage); // Append image to formData
    }

    const logFormData = (formData) => {
      // Convert FormData entries to an array
      const formDataEntries = [...formData.entries()];
      console.log("FormData contents:", formDataEntries); // This will show the actual contents
    };

    console.log("Form Data:", logFormData(formData));
    try {
      // Send data to the backend via Axios POST request
      const response = await axios.post(
        IPADDRESS +":5001/api/message/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Important for file uploads
          },
        }
      );

      console.log("Issue created successfully:", response.data);
      // Optionally handle the response or redirect user after submission
    } catch (error) {
      console.error("Error creating issue:", error);
      alert("Error submitting issue");
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Title */}
        <Text style={styles.label}>Title</Text>
        <TextInput
          placeholder="Issue title"
          style={styles.input}
          value={title}
          onChangeText={setTitle}
        />

        {/* Location */}
        <TouchableOpacity onPress={getLocation} style={styles.locationButton}>
          <Ionicons name="location-sharp" size={20} color="#2196F3" />
        </TouchableOpacity>

        {/* Cover Image */}
        <Text style={styles.label}>Cover Image</Text>
        {coverImage && (
          <Image source={{ uri: coverImage }} style={styles.imagePreview} />
        )}
        <TouchableOpacity style={styles.outlineButton} onPress={pickCoverImage}>
          <Ionicons name="image-outline" size={20} color="#2196F3" />
          <Text style={styles.outlineButtonText}>
            {coverImage ? "Change Image" : "Upload Cover Image"}
          </Text>
        </TouchableOpacity>

        {/* Short Description */}
        <Text style={styles.label}>Short Description</Text>
        <TextInput
          placeholder="Short summary for preview"
          style={styles.input}
          value={shortDescription}
          onChangeText={setShortDescription}
        />

        {/* Tags */}
        <Text style={styles.label}>Tags</Text>
        <TagSlider
          selectedTags={selectedTags}
          setSelectedTags={setSelectedTags}
        />

        {/* Full Description */}
        <Text style={styles.label}>Full Description</Text>
        <TextInput
          multiline
          placeholder="Explain the issue in detail"
          style={styles.textArea}
          value={description}
          onChangeText={setDescription}
        />

        {/* Submit */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Raise Issue</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  label: {
    fontSize: 14,
    color: "#555",
    marginBottom: 6,
    marginTop: 18,
    fontWeight: "500",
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
  textArea: {
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    borderColor: "#ddd",
    borderWidth: 1,
    minHeight: 120,
    textAlignVertical: "top",
  },
  locationButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    backgroundColor: "#f5faff",
    marginBottom: 10,
    width: "100%",
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: "#2196F3",
    borderRadius: 8,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 8,
    backgroundColor: "#f5faff",
  },
  outlineButtonText: {
    color: "#2196F3",
    fontWeight: "500",
  },
  imagePreview: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginTop: 10,
  },
  submitButton: {
    backgroundColor: "#2196F3",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 30,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  submitText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
    letterSpacing: 0.5,
  },
});
