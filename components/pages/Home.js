import {
  ActivityIndicator,
  Button,
  FlatList,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth.js";
import { account, databases } from "@/hooks/appwriteConfig.js";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Query } from "appwrite";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import Lightbox from "react-native-lightbox-v2";

const Home = () => {
  const navigation = useNavigation();
  const { signOut, userId } = useAuth();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  const fetchUserData = async () => {
    try {
      const response = await databases.listDocuments(
        "6756dd4e000d3bac7a05", // Replace with your database ID
        "6757b425002398c26b15", // Replace with your collection ID
        [
          Query.equal("userId", userId), // Filter by userId
          Query.orderDesc("$createdAt"),
        ] // Filter by userId
      );
      setData(response.documents);
      return response.documents; // Returns an array of matching documents
    } catch (error) {
      console.error("Error fetching user data:", error.message);
      throw error;
    }
  };
  useEffect(() => {
    fetchUserData();
  }, [userId]);

  useFocusEffect(
    useCallback(() => {
      fetchUserData();
    }, [])
  );

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await databases.getDocument(
          "6756dd4e000d3bac7a05",
          "6756dd5600016a4563cd",
          userId
        );

        setName(response.name);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [userId]);
  return (
    <View style={styles.maincon}>
      <StatusBar
        backgroundColor="#183d00" // Set your desired background color
        barStyle="light-content" // Choose 'light-content' or 'dark-content'
      />
      <TouchableOpacity
        style={styles.addclerance}
        onPress={() => {
          navigation.navigate("AddClerance");
        }}
      >
        <AntDesign name="addfile" size={24} color="#fff" />
      </TouchableOpacity>
      <View style={styles.header}>
        {loading ? (
          <ActivityIndicator />
        ) : (
          <Text style={styles.wellcom}>Welcome, {name}!</Text>
        )}
        <TouchableOpacity onPress={signOut} style={styles.logout}>
          <MaterialIcons name="logout" size={18} color="#fff" />
          <Text style={styles.logtext}>Log Out</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <FlatList
          data={data}
          renderItem={({ item }) => (
            <View style={styles.item}>
              {item.image && (
                <Lightbox
                  underlayColor="white"
                  swipeToDismiss={true}
                  renderContent={() => (
                    <Image
                      source={{ uri: item.image }}
                      alt="Uploaded"
                      style={styles.imgg}
                    />
                  )}
                >
                  <Image
                    source={{ uri: item.image }}
                    alt="Uploaded"
                    style={styles.img}
                  />
                </Lightbox>
              )}

              <View>
                <View style={styles.itemt}>
                  <Text style={styles.titi}>{item.department}</Text>
                  <Text style={styles.subt}>{item.details}</Text>
                </View>
                <Text style={styles.status}>{item.status}</Text>
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  img: {
    width: "100%",
    height: 250,
    resizeMode: "cover",
    borderRadius: 10,
  },
  imgg: {
    width: "100%",
    height: "100%",
    borderWidth: 1,
    resizeMode: "contain",
  },
  logtext: {
    color: "#fff",
  },
  status: {
    fontWeight: "800",
  },
  titi: {
    fontSize: 20,
    fontWeight: "500",
  },
  item: {
    gap: 10,
    flexDirection: "column",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#b5f8b8",
    borderLeftWidth: 1,
    borderLeftColor: "#b5f8b8",
    borderRadius: 10,
    backgroundColor: "#ebffec",
  },
  content: {
    paddingHorizontal: 10,
    paddingVertical: 0,
    flex: 1,
    gap: 10,
  },
  maincon: {
    flex: 1,
  },
  header: {
    backgroundColor: "#183d00",
    borderBottomColor: "lightgreen",
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  logout: {
    flexDirection: "row",
    gap: 5,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#153301",
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 10,
  },

  wellcom: {
    fontSize: 20,
    fontWeight: "500",
    color: "#fff",
  },

  addclerance: {
    position: "absolute",
    bottom: 20,
    right: 20,
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 10,
    backgroundColor: "#153301",
    zIndex: 1000,
  },
});
