import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import { s, vs } from "react-native-size-matters";

const toArr = ["Live", "Recorded"];
const ACTIVE_BG = "#75563B";
const ACTIVE_TEXT = "#ffffff";
const INACTIVE_TEXT = "#2C2016";

const TopTabs = () => {
  const [activeTab, setActiveTab] = useState("Live");
  return (
    <View style={styles.container}>
      {toArr.map((tabName) => {
        const isActive = activeTab === tabName;
        return (
          <TouchableOpacity
            onPress={() => setActiveTab(tabName)}
            style={[
              styles.tabButton,
              isActive && { backgroundColor: ACTIVE_BG },
            ]}
            key={tabName}
          >
            <Text style={isActive ? styles.activeText : styles.inActiveText}>
              {tabName}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default TopTabs;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F5F5F4",
    height: vs(48),
    borderRadius: s(12),
    flexDirection: "row",
    padding: s(4),
  },
  tabButton: {
    borderRadius: s(8),
    height: s(32),
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  activeText: {
    color: ACTIVE_TEXT,
    fontSize: s(17),
    fontWeight: "semibold",
  },
  inActiveText: {
    color: INACTIVE_TEXT,
    fontSize: s(17),
    fontWeight: "semibold",
  },
});
