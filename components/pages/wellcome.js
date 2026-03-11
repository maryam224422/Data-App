import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";

const Wellcome = () => {
  const navigation = useNavigation();

  const hadleSignUp = () => {
    navigation.navigate("SignUp");
  };
  const hadleSignIn = () => {
    navigation.navigate("SignIn");
  };
  return (
    <View style={styles.wellcomemaincon}>
      <TouchableOpacity
        style={styles.wellcomeadmin}
        onPress={() => {
          navigation.navigate("AdminLogin");
        }}
      >
        <MaterialIcons name="admin-panel-settings" size={24} color="#fff" />
      </TouchableOpacity>
      <Image
        style={styles.wellcomeimage}
        source={require("../../assets/images/logol.png")}
      />
      <View style={styles.wellcometext}>
        <Text style={styles.wellcometitle}>
          Welcome to the Clearance Submission Portal!{" "}
        </Text>
        <Text style={styles.wellcomesub}>
          Submit your clearance for approval and track its status effortlessly.
          click on the botton below to get started.
        </Text>
      </View>
      <View style={styles.wellcomebutton}>
        <TouchableOpacity style={styles.buttext} onPress={hadleSignUp}>
          <Text style={styles.login}>Sign In</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttext} onPress={hadleSignIn}>
          <Text style={styles.login}>log In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Wellcome;

const styles = StyleSheet.create({
  login: {
    color: "#fff",
    fontWeight: "500",
  },
  wellcomemaincon: {
    backgroundColor: "white",
    height: "100%",
    width: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
  },

  wellcomeimage: {
    height: 500,
    width: 500,
    position: "absolute",
    top: -60,
    left: 50,
  },

  wellcomeadmin: {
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
  buttext: {
    backgroundColor: "#183d00",
    paddingVertical: 13,
    alignItems: "center",
    borderRadius: 15,
  },

  wellcomebutton: {
    width: "90%",
    gap: 10,
    marginBottom: 20,
  },
  wellcometext: {
    marginBottom: 20,
    width: "90%",
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  wellcometitle: {
    fontSize: 23,
    fontWeight: "700",
  },
  wellcomesub: {
    color: "#2e4221",
  },
});
