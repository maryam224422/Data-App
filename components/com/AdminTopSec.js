import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import AntDesign from "@expo/vector-icons/AntDesign";
import { databases } from "@/hooks/appwriteConfig";
import { useFocusEffect } from "expo-router";
import { Query } from "appwrite";

const AdminTopSec = ({ currentTab, setCurrentTab, role }) => {
  return (
    <View style={styles.main}>
      <View style={styles.top}>
        <Text style={styles.logo}>{role}</Text>
      </View>
      <View style={styles.buttom}>
        <TouchableOpacity
          style={styles.item}
          onPress={() => {
            setCurrentTab(1);
          }}
        >
          <Text style={styles.text}>Pending Clerance</Text>
          {currentTab === 1 ? <View style={styles.indecator}></View> : ""}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.item}
          onPress={() => {
            setCurrentTab(2);
          }}
        >
          <Text style={styles.text}>Accepted </Text>
          {currentTab === 2 ? <View style={styles.indecator}></View> : ""}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.item}
          onPress={() => {
            setCurrentTab(3);
          }}
        >
          <Text style={styles.text}>Rejected </Text>
          {currentTab === 3 ? <View style={styles.indecator}></View> : ""}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AdminTopSec;

const styles = StyleSheet.create({
  text: {
    color: "#fff",
  },
  main: {
    backgroundColor: "#183d00",
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 5,
    paddingHorizontal: 10,
    marginTop: 5,
  },
  logo: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "500",
  },
  setting: {
    height: 40,
    width: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#153301",
  },
  buttom: {
    flexDirection: "row",
    marginTop: 5,
  },
  item: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
  },
  indecator: {
    position: "absolute",
    height: 4,
    backgroundColor: "#fff",
    width: "100%",
    bottom: 0,
  },
});
