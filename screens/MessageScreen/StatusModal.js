import React from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";

const STATUS_STEPS = ["Started", "In Progress", "Hold", "Completed"];

const StatusModal = ({ visible, onClose, status }) => {
  const currentStepIndex = STATUS_STEPS.findIndex(
    (step) => step.toLowerCase() === status.toLowerCase()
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

          {/* Stepper */}
          <View style={styles.stepperContainer}>
            {STATUS_STEPS.map((label, index) => {
              const isActive = index <= currentStepIndex;

              return (
                <View key={label} style={styles.stepContainer}>
                  {/* Circle */}
                  <View
                    style={[
                      styles.circle,
                      isActive ? styles.activeCircle : styles.inactiveCircle,
                    ]}
                  />
                  {/* Line */}
                  {index !== STATUS_STEPS.length - 1 && (
                    <View
                      style={[styles.line, isActive && styles.activeLine]}
                    />
                  )}
                  {/* Label */}
                  <Text style={styles.stepLabel}>{label}</Text>
                </View>
              );
            })}
          </View>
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
    height: height * 0.5,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    justifyContent: "flex-start",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  closeBtn: {
    fontSize: 20,
    color: "#3C3CE8",
    fontWeight: "bold",
  },
  stepperContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
    marginTop: 20,
    paddingHorizontal: 5,
  },
  stepContainer: {
    alignItems: "center",
    flex: 1,
  },
  circle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    zIndex: 1,
  },
  activeCircle: {
    backgroundColor: "#3C3CE8",
  },
  inactiveCircle: {
    backgroundColor: "#d1d5db",
  },
  line: {
    position: "absolute",
    top: 10,
    left: "50%",
    width: "100%",
    height: 2,
    backgroundColor: "#d1d5db",
    zIndex: 0,
  },
  activeLine: {
    backgroundColor: "#3C3CE8",
  },
  stepLabel: {
    marginTop: 6,
    fontSize: 12,
    textAlign: "center",
    color: "#333",
  },
});

export default StatusModal;
