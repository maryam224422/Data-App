import {
  ActivityIndicator,
  Alert,
  Button,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../hooks/useAuth.js";
import { ID } from "appwrite";
import { databases, storage } from "@/hooks/appwriteConfig.js";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system";
import { Cloudinary } from "cloudinary-core";

const AddClerance = () => {
  const { userId } = useAuth();
  const navigation = useNavigation();
  const [department, setDepartment] = useState("Account Office");
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [image, setImage] = useState(null);

  const CLERANCE_ID = "6757b425002398c26b15";
  const DB_ID = "6756dd4e000d3bac7a05";

  const handleImagePick = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images, // Correct media type
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setImage(result.assets[0].uri); // Set the URI of the picked image
      } else {
        console.log("Image picking was canceled or no assets found.");
      }
    } catch (error) {
      console.error("Error picking image: ", error);
    }
  };

  const cloudinary = new Cloudinary({
    cloud_name: "dxspjixju",
    secure: true,
  }); // Replace with your Cloudinary Cloud Name

  const handleLogIn = async () => {
    setLoading(true);
    try {
      const response = await fetch(image);
      const blob = await response.blob();

      // Extract data from the blob
      const { size, type } = blob._data; // Access size and type from _data

      if (size > 5 * 1024 * 1024) {
        // Check if file exceeds 5MB (example limit)
        throw new Error("File size exceeds the limit of 5MB.");
      }

      const mimeType = type || "image/png"; // Default MIME type if unavailable
      console.log("Blob size:", size, "Type:", mimeType);

      try {
        // Upload the image to Cloudinary
        const formData = new FormData();
        formData.append("file", {
          uri: image,
          type: mimeType,
          name: `image_${Date.now()}.png`, // You can change the name as needed
        });
        formData.append("upload_preset", "clerance"); // Replace with your Cloudinary upload preset

        const uploadResponse = await fetch(
          "https://api.cloudinary.com/v1_1/dxspjixju/image/upload",
          {
            method: "POST",
            body: formData,
          }
        );

        const uploadResult = await uploadResponse.json();

        const imageUrl = uploadResult.secure_url;
        console.log(",,,,,,,,,,,,;", imageUrl);
        console.log(",,,,,,,,,,,,;", uploadResult.secure_url);
        console.log("hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh");

        if (imageUrl) {
          // Ensure that the image object is valid

          await databases.createDocument(DB_ID, CLERANCE_ID, ID.unique(), {
            userId: userId, // Replace with actual logged-in user ID
            department,
            details,
            status: "pending",
            image: imageUrl,
          });
        }
      } catch (error) {
        console.log("eeeee", error);
      }

      ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////

      setImage(null);
      Alert.alert("Success", "Clearance request submitted.");
      console.log("good");
      navigation.goBack();
    } catch (error) {
      console.log(error);

      Alert.alert("Error", error.message);
    }
    setLoading(false);
  };

  const handleGoBack = () => {
    navigation.goBack();
  };
  return (
    <View style={styles.maincon}>
      <TouchableOpacity style={styles.back} onPress={handleGoBack}>
        <Ionicons name="chevron-back" size={24} color="#fff" />
      </TouchableOpacity>
      <Image
        style={styles.wellcomeimage}
        source={require("../../assets/images/logol.png")}
      />
      <View style={styles.form}>
        <Text style={styles.title}>Submit Clerance</Text>
        <View style={styles.fild}>
          <View style={styles.label}>
            <Text>Department</Text>
          </View>
          <View style={styles.input}>
            <Picker
              selectedValue={department}
              onValueChange={(value) => setDepartment(value)}
              style={styles.input}
            >
              <Picker.Item label="Account Office" value="Account Office" />
              <Picker.Item label="Library" value="Library" />
              <Picker.Item label="Admin" value="Admin" />
              <Picker.Item label="HOD" value="HOD" />
              <Picker.Item
                label="Project Supervisor"
                value="Project Supervisor"
              />
            </Picker>
          </View>
        </View>

        <View style={styles.fild}>
          <Text style={styles.label}>Note</Text>
          <TextInput
            placeholder="Shote Note"
            style={styles.input}
            value={details}
            onChangeText={setDetails}
          />
        </View>
        {error && <Text style={styles.worn}>{error}</Text>}
        {image && <Image source={{ uri: image }} style={styles.image} />}
        <TouchableOpacity style={styles.botton} onPress={handleImagePick}>
          {loading ? (
            <ActivityIndicator />
          ) : (
            <Text style={styles.bottontext}>
              {loading ? "loading.." : "Add an image"}
            </Text>
          )}
        </TouchableOpacity>
        <TouchableOpacity style={styles.botton} onPress={handleLogIn}>
          {loading ? (
            <w />
          ) : (
            <Text style={styles.bottontext}>
              {loading ? "loading.." : "submite"}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AddClerance;

const styles = StyleSheet.create({
  worn: {
    color: "red",
  },
  maincon: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  wellcomeimage: {
    height: 300,
    width: 300,
    position: "absolute",
    top: -60,
    right: -50,
  },
  form: {
    width: "90%",
    gap: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
  },
  fild: {
    display: "flex",
  },
  input: {
    borderWidth: 1,
    height: 50,
    borderRadius: 10,
    paddingHorizontal: 10,
  },
  label: {
    backgroundColor: "#fff",
    marginBottom: -10,
    width: 80,
    zIndex: 1000,
  },
  botton: {
    backgroundColor: "#183d00",
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  bottontext: {
    fontWeight: "700",
    color: "#fff",
  },
  back: {
    position: "absolute",
    top: 10,
    left: 10,
    height: 40,
    width: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#183d00",
  },
  image: {
    height: "300",
    width: "90%",
    borderRadius: 10,
  },
});
