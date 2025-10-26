import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import { s, vs } from "react-native-size-matters";
import Feather from "@expo/vector-icons/Feather";

interface TheButtonProps {
  bgc?: String;
  ColorText?: String;
  buttonContent?: String;
}
const TheButton: FC<TheButtonProps> = ({ bgc, ColorText, buttonContent }) => {
  return (
    <TouchableOpacity
      style={{
        marginTop: s(10),
        marginLeft: s(12),
        backgroundColor: bgc,
        height: vs(57),
        width: s(327),
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        borderRadius: s(15),
      }}
    >
      <Feather name="plus" size={22} color={ColorText} />
      <Text style={{ color: ColorText, fontSize: s(14), fontWeight: "bold" }}>
        {buttonContent}
      </Text>
    </TouchableOpacity>
  );
};

export default TheButton;

const styles = StyleSheet.create({});
