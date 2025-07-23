import React, { useEffect, useState } from "react";
import { ScrollView, SafeAreaView, Text, View, StyleSheet } from "react-native";
import FeedCard from "./FeedCard";
import SearchBar from "../searchbar";
import axios from "axios";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
const FeedScreen = ({ navigation }) => {
  const [feeds, setFeeds] = useState([]);
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  useEffect(() => {
    // Sample feed items with categories and images

    let data = JSON.stringify({
      user_id: "6873a110d2a4ab4d5011899a",
    });

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "http://192.168.1.7:5001/api/message/get_feeds",
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
    };

    axios
      .request(config)
      .then((response) => {
        // console.log(JSON.stringify(response.data));

        console.log(typeof response.data, response.data.data);
        setFeeds(response.data.data);
      })
      .catch((error) => {
        console.log(error);
      });

    // setFeeds([
    //   {
    //     id: 1,
    //     county: "Dublin",
    //     title: "New Road Construction",
    //     date: "April 6, 2025",
    //     description: "Roadwork near Blanchardstown to ease traffic congestion.",
    //     category: "Infrastructure",
    //     image:
    //       "https://mediaim.expedia.com/destination/2/8b2280bf1f4c9a0c184503c9cdaf31a4.jpg",
    //   },
    //   {
    //     id: 2,
    //     county: "Galway",
    //     title: "Park Renovation in Eyre Square",
    //     date: "April 5, 2025",
    //     description: "New benches and playgrounds coming soon.",
    //     category: "Community",
    //     image:
    //       "https://mediaim.expedia.com/destination/2/8b2280bf1f4c9a0c184503c9cdaf31a4.jpg",
    //   },
    //   {
    //     id: 3,
    //     county: "Cork",
    //     title: "Bridge Maintenance Alert",
    //     date: "April 4, 2025",
    //     description: "Shandon Bridge closed from 10 AM–4 PM.",
    //     category: "Alert",
    //     image:
    //       "https://mediaim.expedia.com/destination/2/8b2280bf1f4c9a0c184503c9cdaf31a4.jpg",
    //   },
    //   {
    //     id: 4,
    //     county: "Limerick",
    //     title: "Library Expansion Begins",
    //     date: "April 3, 2025",
    //     description: "New digital facilities under construction.",
    //     category: "Development",
    //     image:
    //       "https://mediaim.expedia.com/destination/2/8b2280bf1f4c9a0c184503c9cdaf31a4.jpg",
    //   },
    //   {
    //     id: 5,
    //     county: "Meath",
    //     title: "Affordable Housing Project",
    //     date: "March 30, 2025",
    //     description: "Construction in Navan. Completion in 2026.",
    //     category: "Housing",
    //     image:
    //       "https://mediaim.expedia.com/destination/2/8b2280bf1f4c9a0c184503c9cdaf31a4.jpg",
    //   },
    // ]);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View>
        <Text style={styles.headerText}>CityConnect</Text>

        <SearchBar />
        <ScrollView
          contentContainerStyle={{
            paddingBottom: tabBarHeight + insets.bottom + 20,
            paddingHorizontal: 16,
            paddingTop: 10,
            gap: 16,
          }}
        >
          {feeds.map((feed) => (
            <FeedCard
              key={feed._id}
              id={feed._id}
              county={feed.location_name}
              title={feed.title}
              date={feed.createdAt}
              description={feed.shortDescription}
              category={feed.tags.join(" ")}
              image={feed.coverImageUrl}
              navigation={navigation}
            />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  headerText: {
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
  },
  scrollView: {
    // paddingBottom: 120,
    // paddingHorizontal: 10,
  },
});

export default FeedScreen;
