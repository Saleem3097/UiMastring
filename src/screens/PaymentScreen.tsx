import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import BackButtons from "../components/BackButtons";
import PaymentList from "../components/PaymentList";
import BankCardBox from "../components/BankCardBox";
import AddButton from "../components/AddButton";

const PaymentScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        paddingTop: vs(50),
        marginBottom: vs(30),
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignContent: "center",
          marginBottom: vs(37),
          paddingHorizontal: s(20),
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
      <View>
        <PaymentList />
      </View>
      <BankCardBox />
      <AddButton />
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({});
