import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import TopTabs from "../components/TopTabs";
import Meditation from "../components/Meditation";
import { dummyData } from "../data/data";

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

      <FlatList
        data={dummyData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Meditation
            title={item.title}
            imageURL={item.image}
            date={item.date}
          />
        )}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        columnWrapperStyle={{
          marginBottom: vs(16),
          justifyContent: "space-between",
        }}
        contentContainerStyle={{
          paddingBottom: vs(200),
          paddingTop: vs(24),
        }}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
