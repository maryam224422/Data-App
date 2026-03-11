import { useNavigation } from "@react-navigation/native";
import { account, databases } from "./appwriteConfig.js";
import React, { createContext, useContext, useState, useEffect } from "react";

const databaseId = "6756dd4e000d3bac7a05";
const collectionId = "6756dd5600016a4563cd";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userId, setUserId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const navigation = useNavigation();

  useEffect(() => {
    const checkUser = async () => {
      try {
        const user = await account.get();
        setUserId(user.$id);
      } catch {
        setUserId(null);
      }
      setLoading(false);
    };
    checkUser();
  }, []);

  const signUp = async (name, regno, email, password) => {
    const user = await account.create("unique()", email, password, name);
    await account.createEmailPasswordSession(email, password);
    await databases.createDocument(databaseId, collectionId, user.$id, {
      name,
      regno,
      email,
    });
    setUserId(user.$id);
  };

  const logIn = async (email, password) => {
    await account.createEmailPasswordSession(email, password);
    const user = await account.get();
    setUserId(user.$id);
    navigation.navigate("Home");
  };

  const signOut = async () => {
    await account.deleteSessions();
    setUserId(null);
    navigation.navigate("WellcomePage");
  };

  return (
    <AuthContext.Provider
      value={{ userId, signUp, logIn, signOut, loading, error }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
