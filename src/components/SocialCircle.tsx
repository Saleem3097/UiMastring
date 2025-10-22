import { StyleSheet, Text, View } from "react-native";
import React from "react";
import SendIcon from "../assets/SendIcon";
import { s } from "react-native-size-matters";

const sendButton = () => {
  return (
    <View style={styles.circle}>
      <SendIcon />
    </View>
  );
};

export default sendButton;

const styles = StyleSheet.create({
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
