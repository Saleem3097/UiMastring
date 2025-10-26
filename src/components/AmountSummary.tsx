import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { s } from "react-native-size-matters";

const AmountSummary = () => {
  return (
    <View style={styles.total}>
      <Text
        style={{
          color: "#A0A5BA",
          fontSize: s(18),
        }}
      >
        TOTAL :
      </Text>
      <Text
        style={{
          color: "#181C2E",
          fontSize: s(30),
          fontWeight: "400",
          marginLeft: s(9),
        }}
      >
        $96
      </Text>
    </View>
  );
};

export default AmountSummary;

const styles = StyleSheet.create({
  total: {
    flexDirection: "row",
    justifyContent: "flex-start",
    margin: s(25),
    alignItems: "center",
    marginLeft: s(19),
  },
});
