import { StyleSheet, Text, View } from "react-native";
import React from "react";
import UserAvatar from "../components/UserAvatar";
import BackButtons from "../components/BackButtons";
import { s, vs } from "react-native-size-matters";

const ContactUs = () => {
  return (
    <View style={styles.header}>
      <BackButtons />
      <UserAvatar />
    </View>
  );
};

export default ContactUs;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: vs(50),
    marginHorizontal: s(17),
  },
});
