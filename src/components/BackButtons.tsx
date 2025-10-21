import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import Entypo from "@expo/vector-icons/Entypo";

const BackButtons = () => {
  return (
    <View>
      <TouchableOpacity>
        <Entypo name="chevron-left" size={36} color="black" />
      </TouchableOpacity>
    </View>
  );
};

export default BackButtons;

const styles = StyleSheet.create({});
