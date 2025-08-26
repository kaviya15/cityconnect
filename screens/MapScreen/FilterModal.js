import React from "react";
import { Modal, View, Text, Pressable, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

const FilterModal = ({
  visible,
  proximity,
  setProximity,
  issueType,
  setIssueType,
  onClose,
  onApply,
}) => (
  <Modal visible={visible} animationType="slide" transparent>
    <View style={styles.modalContainer}>
      <View style={styles.modalContent}>
        <Text style={styles.modalTitle}>Filter Issues</Text>

        <Text>Proximity Radius (km):</Text>
        <Picker
          selectedValue={proximity}
          onValueChange={(val) => setProximity(val)}
          style={styles.picker}
        >
          <Picker.Item label="1 km" value={1} />
          <Picker.Item label="2 km" value={2} />
          <Picker.Item label="5 km" value={5} />
          <Picker.Item label="10 km" value={10} />
        </Picker>

        <Text>Issue Type:</Text>
        <Picker
          selectedValue={issueType}
          onValueChange={(val) => setIssueType(val)}
          style={styles.picker}
        >
          <Picker.Item label="All" value="all" />
          <Picker.Item label="Roadblock" value="roadblock" />
          <Picker.Item label="Pothole" value="pothole" />
          <Picker.Item label="Construction" value="construction" />
        </Picker>

        <View style={styles.modalButtons}>
          <Pressable onPress={onClose}>
            <Text>Cancel</Text>
          </Pressable>
          <Pressable onPress={onApply}>
            <Text style={{ fontWeight: "bold" }}>Apply</Text>
          </Pressable>
        </View>
      </View>
    </View>
  </Modal>
);

export default FilterModal;

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  picker: {
    height: 50,
    marginBottom: 10,
  },
});
