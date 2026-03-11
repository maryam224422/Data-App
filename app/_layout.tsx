import "react-native-reanimated";
import Wellcome from "../components/pages/wellcome.js";
import SignUp from "../components/pages/SignUp.js";
import SignIn from "../components/pages/SignIn.js";
import Home from "../components/pages/Home.js";
import AdminLogin from "../components/pages/AdminLogin.js";
import AdminHome from "../components/pages/AdminHome.js";
import AddClerance from "../components/pages/AddClerance.js";
import { createStackNavigator } from "@react-navigation/stack";
import { AuthProvider, useAuth } from "../hooks/useAuth.js";
import { StatusBar } from "react-native";

const AppNavigator = () => {
  const { userId, loading } = useAuth();
  const Stack = createStackNavigator();
  if (loading) return null; // Show a loader if needed

  return (
    <Stack.Navigator
      initialRouteName={userId ? "Home" : "WellcomePage"}
      screenOptions={{
        headerShown: false,
        presentation: "card",
      }}
    >
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="AddClerance" component={AddClerance} />

      <Stack.Screen name="WellcomePage" component={Wellcome} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="SignIn" component={SignIn} />
      <Stack.Screen name="AdminLogin" component={AdminLogin} />
      <Stack.Screen name="AdminHome" component={AdminHome} />
    </Stack.Navigator>
  );
};

export default function RootLayout() {
  const Stack = createStackNavigator();
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}
