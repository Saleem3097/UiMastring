import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import BackButtons from "../components/BackButtons";

const PaymentScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        paddingTop: vs(50),
        paddingHorizontal: s(20),
        marginBottom: vs(37),
      }}
    >
      <View
        style={{
          flexDirection: "row",
          flex: 1,
          alignContent: "center",
        }}
      >
        <BackButtons />
        <Text
          style={{
            fontSize: s(17),
            color: "#181C2E",
            marginStart: s(17),
          }}
        >
          Payment
        </Text>
      </View>
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({});
