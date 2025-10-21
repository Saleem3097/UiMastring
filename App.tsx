import { StyleSheet, Text, View } from "react-native";
import { IntroScreen } from "./src/screens/IntroScreen";
import Logo from "./src/assets/Logo";
import SunLogo from "./src/assets/SunLogo";

export default function App() {
  return (
    <View style={styles.container}>
      <Logo />
      <SunLogo style={styles.sun} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  sun: {
    position: "absolute",
    bottom: 0,
    right: 0,
  },
});
