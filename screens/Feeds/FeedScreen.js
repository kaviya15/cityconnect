import React, { useEffect, useState } from "react";
import { ScrollView, SafeAreaView, Text, View, StyleSheet } from "react-native";
import FeedCard from "./FeedCard";
import SearchBar from "../searchbar";
import axios from "axios";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { IPADDRESS } from "@env";
import MapView from "react-native-maps";

const FeedScreen = ({ navigation }) => {
  console.log("rendering feed");
  const [feeds, setFeeds] = useState([]);
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  useEffect(() => {
    // Sample feed items with categories and images
    //  let userId = await AsyncStorage.getItem("userId");  //change this
    let data = JSON.stringify({
      user_id: "6873a110d2a4ab4d5011899a",
    });

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: IPADDRESS + ":5001/api/message/get_feeds",
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
    };
    console.log(config, "213");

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
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View>
        <Text style={styles.headerText}>CityConnect</Text>
      </View>

      <SearchBar />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingBottom: tabBarHeight + insets.bottom + 20,
          paddingHorizontal: 0,
          paddingTop: 0,
          gap: 0,
        }}
      >
        {feeds.map((feed) => (
          <FeedCard
            key={feed._id}
            id={feed._id}
            county={feed.location_name}
            title={feed.title}
            date={feed.createdAt.split("T")[0]}
            description={feed.fullDescription}
            category={feed.tags.join(" ")}
            image={feed.mediaUrls ? feed.mediaUrls[0] : null}
            navigation={navigation}
          />
        ))}
        {/* Debug View */}
        {/* <View style={{ height: 100, backgroundColor: "white" }} /> */}
      </ScrollView>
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
