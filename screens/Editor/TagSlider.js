import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  View,
} from "react-native";
import Prompt from "../promptModel/prompt";

const genres = [
  "Adventure",
  "Mystery",
  "Thriller",
  "Drama",
  "Comedy",
  "Sci-Fi",
  "Historical",
  "Action",
  "Horror",
  "Fiction",
  "Non-fiction",
  "Short Story",
  "Classic",
  "Crime",
  "Biography",
  "Young Adult",
  "Children",
];

const TagSlider = () => {
  const [selectedTags, setSelectedTags] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const unselectedTags = genres.filter((tag) => !selectedTags.includes(tag));

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scroll}
      >
        {selectedTags.map((tag, index) => (
          <TouchableOpacity
            key={`selected-${index}`}
            style={[styles.tag, styles.tagSelected]}
            onPress={() => toggleTag(tag)}
          >
            <Text style={[styles.tagText, styles.tagTextSelected]}>
              {tag} ×
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scroll}
      >
        {unselectedTags.map((tag, index) => (
          <TouchableOpacity
            key={`unselected-${index}`}
            style={styles.tag}
            onPress={() => toggleTag(tag)}
          >
            <Text style={styles.tagText}>{tag} +</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={styles.tag}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.tagText}>Custom Tag +</Text>
        </TouchableOpacity>
      </ScrollView>

      <Prompt
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={(newTag) => {
          if (!selectedTags.includes(newTag)) {
            setSelectedTags([...selectedTags, newTag]);
          }
          setModalVisible(false);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  scroll: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: "bold",
    marginBottom: 6,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: "#eee",
  },
  tagSelected: {
    backgroundColor: "#333",
  },
  tagText: {
    fontSize: 14,
    color: "#333",
  },
  tagTextSelected: {
    color: "white",
  },
});

export default TagSlider;
