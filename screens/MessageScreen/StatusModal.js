import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  FlatList,
  ScrollView,
} from "react-native";
import { IPADDRESS } from "@env";

const STATUS_STEPS = ["Open", "In Progress", "Resolved"];
const API_BASE = IPADDRESS + ":5001/api/status";

const StatusModal = ({ visible, onClose, issueId }) => {
  const [history, setHistory] = useState([]);

  // fetch history on open
  useEffect(() => {
    console.log(
      "status modal being called",
      visible,
      issueId,
      `${API_BASE}/issue/${issueId}`
    );
    (async () => {
      console.log("callign");
      console.log(await fetch(`${API_BASE}/issue/${issueId}`), "status--");
    })();
    if (visible && issueId) {
      console.log("inside--- status model check");
      fetch(`${API_BASE}/issue/${issueId}`)
        .then((res) => res.json())
        .then(setHistory)
        .catch((err) => console.error("Failed to load status history", err));
      console.log(history, "history");
    }
  }, [visible, issueId]);

  // determine current status from latest history
  const currentStatus =
    history.length > 0 ? history[history.length - 1].stage : "Open";

  const renderHistoryItem = ({ item }) => (
    <View style={styles.timelineItem}>
      <View style={styles.timelineDot} />
      <View style={styles.timelineContent}>
        <View style={styles.timelineHeader}>
          <Text style={styles.timelineStage}>{item.stage}</Text>
          <Text style={styles.timelineDate}>
            {new Date(item.createdAt).toLocaleString()}
          </Text>
        </View>
        <Text style={styles.timelineNote}>{item.infoText}</Text>
      </View>
    </View>
  );

  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View style={styles.backdrop}>
        <View style={styles.modalBox}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Issue Status</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeBtn}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView>
            {/* Status stepper */}
            <Text style={styles.label}>Current Status</Text>
            <View style={styles.statusRow}>
              {STATUS_STEPS.map((s) => (
                <View
                  key={s}
                  style={[
                    styles.statusBtn,
                    currentStatus === s && styles.statusBtnActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusBtnText,
                      currentStatus === s && styles.statusBtnTextActive,
                    ]}
                  >
                    {s}
                  </Text>
                </View>
              ))}
            </View>

            {/* History */}
            {history.length > 0 && (
              <View style={{ marginTop: 16 }}>
                <Text style={styles.label}>Previous Updates</Text>
                <FlatList
                  data={[...history].reverse()}
                  keyExtractor={(_, i) => i.toString()}
                  renderItem={renderHistoryItem}
                />
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: width * 0.9,
    height: height * 0.7,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  title: { fontSize: 18, fontWeight: "bold" },
  closeBtn: { fontSize: 20, color: "#3C3CE8", fontWeight: "bold" },
  label: { fontSize: 14, fontWeight: "600", marginVertical: 6 },
  statusRow: { flexDirection: "row", marginBottom: 12 },
  statusBtn: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 8,
  },
  statusBtnActive: { backgroundColor: "#3C3CE8" },
  statusBtnText: { fontSize: 14, color: "#333" },
  statusBtnTextActive: { color: "#fff" },
  // timeline styles
  timelineItem: {
    flexDirection: "row",
    marginBottom: 12,
  },
  timelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#3C3CE8",
    marginTop: 6,
    marginRight: 8,
  },
  timelineContent: { flex: 1 },
  timelineHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  timelineStage: { fontSize: 13, fontWeight: "600" },
  timelineDate: { fontSize: 11, color: "#666" },
  timelineNote: { fontSize: 12, color: "#444", marginTop: 2 },
});

export default StatusModal;
