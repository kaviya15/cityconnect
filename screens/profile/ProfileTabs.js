import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";

const ProfileTabs = ({
  activeTab,
  setActiveTab,
  saved,
  issues,
  navigation,
}) => {
  return (
    <>
      {/* Tab Switcher */}
      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === "saved" && styles.activeTab]}
          onPress={() => setActiveTab("saved")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "saved" && styles.activeTabText,
            ]}
          >
            Saved
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === "issues" && styles.activeTab]}
          onPress={() => setActiveTab("issues")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "issues" && styles.activeTabText,
            ]}
          >
            My Issues
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tab Content */}
      {activeTab === "saved" ? (
        <FlatList
          data={saved}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.savedCard}
              onPress={() =>
                navigation.navigate("IssueDetails", { id: item.issue._id })
              }
            >
              <Image
                source={{
                  uri:
                    item.issue.mediaUrls && item.issue.mediaUrls.length > 0
                      ? item.issue.mediaUrls[0]
                      : "https://via.placeholder.com/150",
                }}
                style={styles.savedImage}
              />
              <View style={styles.savedContent}>
                <Text style={styles.savedTitle}>{item.issue.title}</Text>
                <Text style={styles.savedDescription} numberOfLines={2}>
                  {item.issue.shortDescription}
                </Text>
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item._id}
        />
      ) : (
        <View style={{ padding: 16 }}>
          {issues.map((issue, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.issueCard}
              onPress={() =>
                navigation.navigate("IssueDetails", { id: issue._id })
              }
            >
              <Text style={styles.issueTitle}>{issue.title}</Text>
              <Text style={styles.issueText}>{issue.shortDescription}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  tabRow: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  tabBtn: { flex: 1, alignItems: "center", padding: 12 },
  tabText: { fontSize: 14, fontWeight: "500", color: "gray" },
  activeTab: { borderBottomWidth: 2, borderColor: "black" },
  activeTabText: { color: "black", fontWeight: "bold" },

  // Saved List
  savedCard: {
    flexDirection: "row",
    backgroundColor: "#fafafa",
    borderRadius: 8,
    margin: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#eee",
  },
  savedImage: { width: 100, height: 100 },
  savedContent: { flex: 1, padding: 10, justifyContent: "center" },
  savedTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 4 },
  savedDescription: { fontSize: 14, color: "gray" },

  // Issue Cards
  issueCard: {
    backgroundColor: "#fafafa",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#eee",
  },
  issueTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 4 },
  issueText: { fontWeight: "500", color: "gray" },
});

export default ProfileTabs;
