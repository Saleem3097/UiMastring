import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import Feather from "@expo/vector-icons/Feather";

const AddButton = () => {
  return (
    <TouchableOpacity
      style={{
        marginTop: s(10),
        marginHorizontal: s(24),
        backgroundColor: "#F0F5FA",
        height: vs(57),
        width: s(327),
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
      }}
    >
      <Feather name="plus" size={22} color="#FF7622" />
      <Text style={{ color: "#FF7622", fontSize: s(14), fontWeight: "bold" }}>
        ADD NEW
      </Text>
    </TouchableOpacity>
  );
};

export default AddButton;

const styles = StyleSheet.create({});
