import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import { CashIcon } from "../assets/SendIcon";

const PayMethodcard = () => {
  return (
    <View>
      <View style={{ width: s(85) }}>
        <View style={styles.card}>
          <CashIcon style={{}} />
        </View>
        <Text style={styles.label}>Cash</Text>
      </View>
    </View>
  );
};

export default PayMethodcard;

const styles = StyleSheet.create({
  card: {
    width: s(85),
    height: s(72),
    backgroundColor: "#F0F5FA",
    borderRadius: s(9.62),
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    textAlign: "center",
    backgroundColor: "#464E5",
    fontSize: s(14),
    fontFamily: "sen",
  },
});
