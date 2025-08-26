import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";

const screenWidth = Dimensions.get("window").width;

const IssueHeader = ({ issue }) => {
  console.log(issue , "medias");
  if (!issue) return null;

  return (
    <View style={styles.headerContainer}>
      <Text style={styles.title}>{issue.title}</Text>

      {issue.mediaUrls?.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.scroll}
        >
          {issue.mediaUrls.map((url, idx) => (
            <Image
              key={idx}
              source={{ uri: url }}
              style={styles.image}
              resizeMode="cover"
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: { marginBottom: 16 },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  scroll: { marginBottom: 12 },
  image: {
    width: screenWidth * 0.85,
    height: 220,
    borderRadius: 12,
    marginRight: 12,
  },
});

export default IssueHeader;
