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

const SignIn = () => {
  const { logIn } = useAuth();
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogIn = async () => {
    if (!email || !password) {
      setError("fill in the all input");
      return;
    }
    setLoading(true);
    try {
      await logIn(email, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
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
        <Text style={styles.title}>Log In</Text>
        <View style={styles.fild}>
          <View style={styles.label}>
            <Text>Email</Text>
          </View>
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
            placeholder="Password"
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>
        {error && <Text style={styles.worn}>{error}</Text>}
        <TouchableOpacity style={styles.botton} onPress={handleLogIn}>
          {loading ? (
            <ActivityIndicator />
          ) : (
            <Text style={styles.bottontext}>Log In</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SignIn;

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
    width: 60,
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
});
