import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import BackButtons from "../components/BackButtons";
import PaymentList from "../components/PaymentList";
import BankCardBox from "../components/BankCardBox";
import AddButton from "../components/TheButton";
import AmountSummary from "../components/AmountSummary";
import TheButton from "../components/TheButton";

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
      <TheButton bgc={"#F0F5FA"} ColorText={"#FF7622"} buttonContent={"ADD"} />
      <AmountSummary />
      <TheButton
        bgc={"#FF7622"}
        ColorText={"#F0F5FA"}
        buttonContent={"PAY & CONFIRM"}
      />
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({});
