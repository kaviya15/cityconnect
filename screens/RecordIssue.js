import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Button, TextInput, Checkbox, Menu } from "react-native-paper";
import { launchImageLibrary } from "react-native-image-picker";

export default function RecordIssue() {
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");
  const [isPoll, setIsPoll] = useState(false);
  let [issueType, setIssueType] = useState("");
  const [menuVisible, setMenuVisible] = useState(false);
  let issueTypes = [
    "Pothole",
    "Roadblock",
    "Water Logging",
    "Fallen Tree",
    "Damaged Signage",
    "Other",
  ];

  const selectImage = () => {
    launchImageLibrary({ mediaType: "photo" }, (response) => {
      if (response.assets && response.assets.length > 0) {
        setImage(response.assets[0]);
      }
    });
  };

  const submitForm = () => {
    if (image && description) {
      console.log("Image:", image.uri);
      console.log("Description:", description);
      console.log("Enter Poll:", isPoll);
      alert("Issue submitted successfully!");
    } else {
      alert("Please fill all fields before submitting.");
    }
  };

  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={{ flex: 1, padding: 5 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
          Report an Issue
        </Text>

        <Menu
          visible={menuVisible}
          onDismiss={() => setMenuVisible(false)}
          anchor={
            <Button onPress={() => setMenuVisible(true)} style={styles.button}>
              {issueType ? issueType : "Select Type of Issue"}
            </Button>
          }
        >
          {issueTypes.map((type, index) => (
            <Menu.Item
              key={index}
              onPress={() => {
                setIssueType(type);
                setMenuVisible(false);
              }}
              title={type}
            />
          ))}
        </Menu>

        <Button
          mode="outlined"
          onPress={selectImage}
          style={{ marginBottom: 10, width: "100%" }}
        >
          {image ? "Change Image" : "Upload Image"}
        </Button>

        {image && (
          <Text style={{ marginBottom: 10 }}>
            Selected Image: {image.fileName}
          </Text>
        )}

        <TextInput
          mode="outlined"
          label="Description"
          placeholder="Describe the issue"
          multiline
          value={description}
          onChangeText={setDescription}
          style={{ marginBottom: 10, width: "100%" }}
        />

        {/* Remove the Poll Checkbox */}
        {/* <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <Checkbox
            status={isPoll ? "checked" : "unchecked"}
            onPress={() => setIsPoll(!isPoll)}
          />
          <Text>Would you like to enter this issue into a poll?</Text>
        </View> */}

        <Button mode="contained" onPress={submitForm} style={{ width: "100%" }}>
          Submit Issue
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  button: {
    width: "100%",
    marginBottom: 10,
  },
});
