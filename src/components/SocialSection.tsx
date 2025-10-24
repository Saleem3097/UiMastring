import { StyleSheet, Text, View } from "react-native";
import React, { FC, ReactNode } from "react";
import SocialCircle from "../components/SocialCircle";
import SendButton from "../components/SendButton";
import { s } from "react-native-size-matters";
interface SocialSection {
  title: string;
  icon: ReactNode;
}
const SocialSection: FC<SocialSection> = ({ title, icon }) => {
  return (
    <View style={styles.container}>
      {/* <SocialCircle /> */}
      <View style={styles.circle}>{icon}</View>;
      <Text style={styles.text}>{title}</Text>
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
  circle: {
    width: s(46),
    height: s(46),
    borderRadius: s(23),
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: s(1),
  },
});
