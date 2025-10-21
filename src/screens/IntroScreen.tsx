import { Image, StyleSheet, View } from "react-native";
import React from "react";

export const IntroScreen = () => {
  return (
    <View>
      <Image source={require("../assets/Logo.png")} />
    </View>
  );
};

const styles = StyleSheet.create({});
