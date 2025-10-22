import { StyleSheet, Text, View } from "react-native";
import React from "react";
import SocialCircle from "../components/SocialCircle";
import SendButton from "../components/SendButton";
import { s } from "react-native-size-matters";

const SocialSection = () => {
  return (
    <View style={styles.container}>
      <SocialCircle />
      <Text style={styles.text}>Whatsapp</Text>
      <SendButton />
    </View>
  );
};

export default SocialSection;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomColor: "#E4E6E8",
    borderBottomWidth: 0.5,
    paddingVertical: s(15),
  },
  text: {
    flex: 1,
    color: "#8083A3",
    marginStart: s(14),
    fontSize: s(12),
  },
});
