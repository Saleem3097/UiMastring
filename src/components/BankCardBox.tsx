import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import { BankCardBoxIcon } from "../assets/SendIcon";
import LottieView from "lottie-react-native";

const BankCardBox = () => {
  return (
    <View style={styles.container}>
      <BankCardBoxIcon />
      {/* <LottieView
        autoPlay
        // ref={animation}
        style={{
          width: 150,
          height: 150,
        }}
        source={require("../assets/BankCardAnimation.json")}
      /> */}
      <Text
        style={{
          fontSize: s(16),
          fontWeight: "bold",
          marginTop: vs(17.8),
          color: "#32343E",
        }}
      >
        No master card added
      </Text>
      <Text
        style={{
          fontSize: s(15),
          fontWeight: "regular",
          marginTop: s(6),
          color: "#2D2D2D",
          textAlign: "center",
        }}
      >
        You can add a mastercard and save it for later
      </Text>
    </View>
  );
};

export default BankCardBox;

const styles = StyleSheet.create({
  container: {
    height: s(260),
    width: s(327),
    borderRadius: s(10),
    backgroundColor: "#F7F8F9",
    marginLeft: s(12),
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: s(30),
    marginTop: vs(10),
  },
});
