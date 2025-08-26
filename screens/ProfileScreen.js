import React, { useState, useEffect } from "react";
import { ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { IPADDRESS } from "@env";

import ProfileHeader from "./profile/ProfileHeader";
import ProfileStats from "./profile/ProfileStats";
import CountiesSection from "./profile/CountiesSection";
import FollowCountyModal from "./profile/FollowCountyModal";
import ProfileTabs from "./profile/ProfileTabs";
import { TabActions } from "@react-navigation/native";
import EditProfileModal from "./profile/EditProfile";

const API_BASE = IPADDRESS + ":5001/api/county";
const MSG_API_BASE = IPADDRESS + ":5001/api/message";
const USER_API_BASE = IPADDRESS + ":5001/api/users";

const ProfileScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState("saved");
  const [counties, setCounties] = useState([]);
  const [allCounties, setAllCounties] = useState([]);
  const [userId, setUserId] = useState(null);
  const [followModalVisible, setFollowModalVisible] = useState(false);
  const [issues, setIssues] = useState([]);
  const [editVisible, setEditVisible] = useState(false);
  const [user, setuser] = useState({});
  const [saved, setSaved] = useState([]);

  // const user = {
  //   name: "kaviya",
  //   handle: "@kaviya",
  //   avatar: "https://via.placeholder.com/100",
  //   issuesCount: 2,
  //   savedCount: 4,
  // };

  const handleSaveProfile = (updated) => {
    setUser((prev) => ({ ...prev, ...updated }));
    setEditVisible(false);

    // TODO: send update request to backend:
    // fetch(`${USER_API_BASE}/update/${userId}`, { method: "PUT", body: JSON.stringify(updated) })
  };

  useEffect(() => {
    (async () => {
      const id = await AsyncStorage.getItem("userId");
      setUserId(id);
    })();
  }, []);

  useEffect(() => {
    if (userId) {
      fetch(`${API_BASE}/get_following_counties`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: userId }),
      })
        .then((res) => res.json())
        .then((data) => setCounties(data.data || []));
    }
    fetch(`${USER_API_BASE}/profile/${userId}`)
      .then((res) => res.json())
      .then((data) => setuser(data));
  }, [userId]); //   userId, counties;

  const loadAllCounties = () => {
    fetch(`${API_BASE}/get_counties/${userId}`)
      .then((res) => res.json())
      .then((data) => setAllCounties(data.data || []));
  };

  const followCounty = (id, countyName) => {
    fetch(`${API_BASE}/follow_counties`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: userId,
        values: [
          {
            county_id: id,
            county_name: countyName,
          },
        ],
      }),
    }).then(() => {
      setCounties((prev) => [...prev, { county_name: countyName }]);
      setFollowModalVisible(false);
    });
  };

  const unfollowCounty = (countyId) => {
    fetch(`${API_BASE}/unfollow_counties`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: userId, county_ids: [countyId] }),
    }).then(() => {
      setCounties((prev) => prev.filter((c) => c.county_id !== countyId));
    });
  };

  useEffect(() => {
    if (activeTab === "issues") {
      // 🔹 fetch my issues
      fetch(`${MSG_API_BASE}/get_my_issues/${userId}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      })
        .then((res) => res.json())
        .then((data) => setIssues(data.issues || []));
    } else if (activeTab === "saved") {
      // 🔹 fetch saved issues
      fetch(`${IPADDRESS}:5001/api/saved/${userId}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      })
        .then((res) => res.json())
        .then((data) => setSaved(data.saved || []));
    }
  }, [activeTab, userId]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ProfileHeader user={user} onEditPress={() => setEditVisible(true)} />
      <ProfileStats
        issuesCount={user.issuesCount}
        countiesCount={counties.length}
        savedCount={saved.length}
      />
      <CountiesSection
        counties={counties}
        onUnfollow={unfollowCounty}
        onOpenFollowModal={() => {
          loadAllCounties();
          setFollowModalVisible(true);
        }}
      />
      <FollowCountyModal
        visible={followModalVisible}
        onClose={() => setFollowModalVisible(false)}
        allCounties={allCounties}
        onSelect={followCounty}
      />
      <ProfileTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        saved={saved} // ✅ real saved issues from backend
        issues={issues}
        navigation={navigation}
      />

      <EditProfileModal
        visible={editVisible}
        onClose={() => setEditVisible(false)}
        user={user}
        onSave={handleSaveProfile}
      />
    </ScrollView>
  );
};

export default ProfileScreen;
