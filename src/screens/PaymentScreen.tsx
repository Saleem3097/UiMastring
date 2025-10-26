import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import BackButtons from "../components/BackButtons";
import PayMethodcard from "../components/PayMethodcard";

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
          alignContent: "center",
          marginBottom: vs(37),
        }}
      >
        <BackButtons />
        <Text
          style={{
            fontSize: s(17),
            color: "#181C2E",
            marginStart: s(12),
          }}
        >
          Payment
        </Text>
      </View>
      <View style={{ flexDirection: "row" }}>
        <PayMethodcard title="Cash" />
        <PayMethodcard title="Card" isSelected={true} />
      </View>
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({});
