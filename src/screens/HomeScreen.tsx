import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import TopTabs from "../components/TopTabs";
import Meditation from "../components/Meditation";

const HomeScreen = () => {
  return (
    <View
      style={{
        paddingTop: vs(50),
        paddingHorizontal: s(16),
      }}
    >
      <Text
        style={{
          fontFamily: "Montserrat",
          fontWeight: "bold",
          fontSize: s(20),
          paddingBottom: s(6),
          color: "#1D150F",
        }}
      >
        Meditations
      </Text>
      <Text
        style={{
          fontFamily: "Montserrat",
          fontWeight: "400",
          fontSize: s(14),
          color: "#2C2016",
          marginBottom: s(16),
        }}
      >
        Lorem Ipsum is simply dummy text
      </Text>
      <TopTabs />
      <Meditation />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
