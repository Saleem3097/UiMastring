import { StyleSheet, Text, View } from "react-native";
import React from "react";
import UserAvatar from "../components/UserAvatar";
import BackButtons from "../components/BackButtons";
import { s, vs } from "react-native-size-matters";
import SocialSection from "../components/SocialSection";

const ContactUs = () => {
  return (
    <>
      <View style={styles.header}>
        <BackButtons />
        <UserAvatar />
      </View>

      <View style={styles.socialContainer}>
        <Text style={styles.screenTitle}>Contact Us</Text>
        <Text style={styles.socialTitle}>Social Media Platforms</Text>
        <SocialSection />
        <SocialSection />
        <SocialSection />
        <SocialSection />
      </View>
    </>
  );
};

export default ContactUs;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: vs(50),
    marginHorizontal: s(17),
    paddingHorizontal: s(18),
    paddingVertical: vs(15),
  },
  socialContainer: {
    backgroundColor: "#F5F5FA",
    borderRadius: s(14),
    paddingHorizontal: s(18),
    paddingVertical: vs(15),
    marginTop: vs(22),
  },
  screenTitle: {
    fontWeight: "semibold",
    fontSize: s(30),
    marginTop: vs(20),
    marginStart: vs(19),
  },
  socialTitle: {
    fontWeight: "semibold",
    fontSize: s(16),
  },
});
