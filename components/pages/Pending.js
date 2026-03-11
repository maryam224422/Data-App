import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { databases } from "@/hooks/appwriteConfig";
import Lightbox from "react-native-lightbox-v2";

const Pending = ({ data, state, setchang }) => {
  const [valu, setValu] = useState([]);
  const [loading, setloading] = useState(false);

  const filter = () => {
    const filteredData = data.filter((item) => item.status === state);
    setValu(filteredData);
  };

  useEffect(() => {
    // Filter data based on stateValue

    filter();
  }, [data]);

  // Update the attribute of a document
  const updateAttribute = async (documentId, newAttributeValue) => {
    setloading(true);
    try {
      await databases.updateDocument(
        "6756dd4e000d3bac7a05",
        "6757b425002398c26b15",
        documentId,
        {
          status: newAttributeValue,
        }
      );

      // Refresh the data
      setchang("jjjkjj");
    } catch (error) {
      console.error("Error updating document:", error);
      Alert.alert("Error", "Failed to update attribute");
    }
    setloading(false);
  };

  return (
    <View>
      {loading && <ActivityIndicator />}
      <View>
        <View style={styles.content}>
          <FlatList
            data={valu}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <View style={styles.itemt}>
                  <Text style={styles.titi}>
                    {item.user ? item.user.name : "loading"}
                  </Text>
                  <Text style={styles.subt}>
                    {item.user ? item.user.regno : "loading"}
                  </Text>
                </View>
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
                <View style={styles.itemt}>
                  <Text style={styles.titi}>{item.department}</Text>
                  <Text style={styles.subt}>{item.details}</Text>
                </View>
                <Text style={styles.status}>{item.status}</Text>
                <View style={styles.bottons}>
                  <TouchableOpacity
                    style={styles.botton}
                    onPress={() => updateAttribute(item.$id, "approve")}
                  >
                    <Text style={styles.bottont}>Approve</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.bottonr}
                    onPress={() => updateAttribute(item.$id, "reject")}
                  >
                    <Text style={styles.bottont}>Reject</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        </View>
      </View>
    </View>
  );
};

export default Pending;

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
  bottont: {
    justifyContent: "center",
    alignItems: "center",
    width: 50,
    color: "#fff",
  },
  botton: {
    width: 100,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "green",
    paddingVertical: 10,
    borderRadius: 10,
  },
  bottonr: {
    width: 100,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "red",
    paddingVertical: 10,
    borderRadius: 10,
  },
  bottons: {
    flexDirection: "row",
    gap: 10,
  },
  itemt: {
    flexDirection: "column",
    gap: 10,
  },
  content: {
    paddingHorizontal: 10,
    paddingVertical: 15,
    gap: 10,
  },
  item: {
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "gray",
    borderLeftWidth: 1,
    borderLeftColor: "gray",
    borderRadius: 10,
    gap: 10,
    backgroundColor: "lightgreen",
  },
  titi: {
    fontSize: 20,
    fontWeight: "500",
    marginBottom: -10,
  },
});
