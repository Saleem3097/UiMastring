import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import SendIcon from "../assets/SendIcon";
import { s } from "react-native-size-matters";

const sendButton = () => {
  return (
    <TouchableOpacity style={styles.circle}>
      <SendIcon />
    </TouchableOpacity>
  );
};

export default sendButton;

const styles = StyleSheet.create({
  circle: {
    width: s(46),
    height: s(46),
    borderRadius: s(23),
    backgroundColor: "#1077AF",
    justifyContent: "center",
    alignItems: "center",
  },
});
