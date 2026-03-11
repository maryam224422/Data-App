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
import React, { useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../hooks/useAuth.js";

const SignUp = () => {
  const { signUp } = useAuth();
  const navigation = useNavigation();
  const [name, setName] = useState("");
  const [regno, setRegno] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignUp = async () => {
    if (!name || !regno || !email || !password) {
      setError("fill in the all input");
      return;
    }
    setLoading(true);
    try {
      await signUp(name, regno, email, password);
      navigation.navigate("Home");
    } catch (err) {
      setError(err.message);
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
        <Text style={styles.title}>Sign Up</Text>
        <View style={styles.fild}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Name"
            value={name}
            onChangeText={setName}
          />
        </View>
        <View style={styles.fild}>
          <Text style={styles.label}>Reg no</Text>
          <TextInput
            style={styles.input}
            placeholder="Reg. No."
            value={regno}
            onChangeText={setRegno}
          />
        </View>
        <View style={styles.fild}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>
        <View style={styles.fild}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>
        {error && <Text style={styles.worn}>{error}</Text>}
        <TouchableOpacity style={styles.botton} onPress={handleSignUp}>
          {loading ? (
            <ActivityIndicator />
          ) : (
            <Text style={styles.bottontext}>SignUp</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  maincon: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  worn: {
    color: "red",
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
