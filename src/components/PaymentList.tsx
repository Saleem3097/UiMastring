import { FlatList, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { CashIcon, MasterIcon, PayPalIcon, VisaIcon } from "../assets/SendIcon";
import PayMethodcard from "./PayMethodcard";
import { s, vs } from "react-native-size-matters";

const paymentMethods = [
  { label: "Cash", icon: <CashIcon /> },
  { label: "Visa", icon: <VisaIcon /> },
  { label: "Mastercard", icon: <MasterIcon /> },
  { label: "PayPal", icon: <PayPalIcon /> },
];
const PaymentList = () => {
  const [selectedMethod, setSelectedMethod] = useState("");
  return (
    <View>
      <FlatList
        data={paymentMethods}
        keyExtractor={(item) => item.label}
        renderItem={({ item }) => (
          <PayMethodcard
            title={item.label}
            icon={item.icon}
            onPress={() => setSelectedMethod(item.label)}
            isSelected={selectedMethod === item.label}
          />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          gap: s(16),
          paddingHorizontal: s(16),
          paddingTop: vs(10),
        }}
      />
    </View>
  );
};

export default PaymentList;

const styles = StyleSheet.create({});
