import { StatusBar, StyleSheet, Text, View } from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import AdminTopSec from "../com/AdminTopSec.js";
import Pending from "../pages/Pending.js";
import Accepted from "../pages/Accepted.js";
import Reject from "../pages/Reject.js";
import { databases } from "@/hooks/appwriteConfig.js";
import { Query } from "appwrite";
import { useFocusEffect } from "@react-navigation/native";

const AdminHome = ({ route }) => {
  const { role } = route.params;
  const [currentTab, setCurrentTab] = useState(1);
  const [data, setData] = useState([]);
  const [userCollection, setUserCollection] = useState([]);
  const [combinedData, setCombinedData] = useState([]);
  const [chang, setchang] = useState("");

  const fetchUserData = async () => {
    try {
      if (role === "App Admin") {
        const response = await databases.listDocuments(
          "6756dd4e000d3bac7a05", // Replace with your database ID
          "6757b425002398c26b15" // Replace with your collection ID
        );

        setData(response.documents);
      } else {
        const response = await databases.listDocuments(
          "6756dd4e000d3bac7a05", // Replace with your database ID
          "6757b425002398c26b15", // Replace with your collection ID
          [Query.equal("department", role)] // Filter by userId
        );
        setData(response.documents);
      }

      // Fetch the user collection
      const userResponse = await databases.listDocuments(
        "6756dd4e000d3bac7a05",
        "6756dd5600016a4563cd"
      );
      setUserCollection(userResponse.documents);
    } catch (error) {
      console.error("Error fetching user data:", error.message);
      throw error;
    }
  };

  useEffect(() => {
    const combined = data.map((dataItem) => {
      const user = userCollection.find((user) => user.$id === dataItem.userId);

      console.log(dataItem.userId);
      return { ...dataItem, user };
    });

    setCombinedData(combined);
    console.log("kkkkkkkk", combined);
  }, [data, userCollection]);

  useEffect(() => {
    fetchUserData();
  }, [role, chang]);

  useFocusEffect(
    useCallback(() => {
      fetchUserData();
    }, [])
  );
  return (
    <View>
      <StatusBar
        backgroundColor="#183d00" // Set your desired background color
        barStyle="light-content" // Choose 'light-content' or 'dark-content'
      />
      <AdminTopSec
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        role={role}
      />
      {currentTab === 1 ? (
        <Pending data={combinedData} state={"pending"} setchang={setchang} />
      ) : currentTab === 2 ? (
        <Accepted data={combinedData} state={"approve"} setchang={setchang} />
      ) : (
        <Reject data={combinedData} state={"reject"} setchang={setchang} />
      )}
    </View>
  );
};

export default AdminHome;

const styles = StyleSheet.create({});
