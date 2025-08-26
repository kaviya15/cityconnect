import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
} from "react-native";

const FollowCountyModal = ({ visible, onClose, allCounties, onSelect }) => (
  <Modal
    visible={visible}
    animationType="slide"
    transparent
    onRequestClose={onClose}
  >
    <View style={styles.modalOverlay}>
      <View style={styles.modalBox}>
        <Text style={styles.modalTitle}>Select County</Text>
        <ScrollView>
          {allCounties.map((county, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.modalItem}
              onPress={() => onSelect(county.id, county.county_name)}
            >
              <Text style={styles.modalText}>{county.county_name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <TouchableOpacity style={styles.modalClose} onPress={onClose}>
          <Text style={styles.modalCloseText}>Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "80%",
    maxHeight: "70%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  modalItem: { padding: 12, borderBottomWidth: 1, borderBottomColor: "#eee" },
  modalText: { fontSize: 16 },
  modalClose: {
    marginTop: 12,
    alignSelf: "center",
    padding: 10,
    backgroundColor: "#eee",
    borderRadius: 8,
  },
  modalCloseText: { fontWeight: "600" },
});

export default FollowCountyModal;
