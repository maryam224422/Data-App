import {
  Alert,
  Button,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { databases } from "@/hooks/appwriteConfig";
import { Query } from "appwrite";
import { Picker } from "@react-native-picker/picker";

const AdminLogin = () => {
  const navigation = useNavigation();
  const [role, setRole] = useState("App Admin");
  const [password, setPassword] = useState("");
  const [worn, setWorn] = useState("");

  const DB_ID = "6756dd4e000d3bac7a05";
  const ADMIN = "6757b5240030eb4797c1";

  const handleLogIn = async () => {
    try {
      const response = await databases.listDocuments(DB_ID, ADMIN, [
        Query.equal("department", role),
        Query.equal("password", password),
      ]);

      if (response.documents.length > 0) {
        const userRole = response.documents[0].role;
        navigation.navigate("AdminHome", { role: role });
      } else {
        setWorn("Invalid role or password");
      }
    } catch (error) {
      console.error(error);
      setWorn("Network request failed. Please try again.");
    }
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
        <Text style={styles.title}>Admin Log In</Text>

        <View style={styles.fild}>
          <Text style={styles.label}>Name</Text>
          <View style={styles.input}>
            <Picker
              selectedValue={role}
              onValueChange={(value) => setRole(value)}
              style={styles.input}
            >
              <Picker.Item label="App Admin" value="App Admin" />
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
          <Text style={styles.label}>Password</Text>
          <TextInput
            placeholder="Password"
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>
        {worn && <Text style={styles.worn}>{worn}</Text>}
        <TouchableOpacity style={styles.botton} onPress={handleLogIn}>
          <Text style={styles.bottontext}>Log In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AdminLogin;

const styles = StyleSheet.create({
  worn: {
    color: "red",
  },
  maincon: {
    width: "100%",
    height: "100%",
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
    backgroundColor: "white",
    marginBottom: -10,
    width: 60,
    zIndex: 100,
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
});
