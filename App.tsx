import { StyleSheet, Text, View } from "react-native";
import ContactUs from "./src/screens/ContactUs";
import { s, vs } from "react-native-size-matters";
import HomeScreen from "./src/screens/HomeScreen";

export default function App() {
  return (
    <View style={styles.container}>
      <HomeScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
