import { StyleSheet, Text, View } from "react-native";
import React from "react";
import UserAvatar from "../components/UserAvatar";
import BackButtons from "../components/BackButtons";
import { s, vs } from "react-native-size-matters";
import SocialSection from "../components/SocialSection";
import { FontAwesome, Feather, FontAwesome5 } from "@expo/vector-icons";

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
        <SocialSection
          title="What Up"
          icon={<FontAwesome name="whatsapp" size={24} color="#00A2F3" />}
        />
        <SocialSection
          title="X . com"
          icon={<Feather name="instagram" size={24} color="#00A2F3" />}
        />
        <SocialSection
          title="Instagram"
          icon={<FontAwesome name="instagram" size={24} color="#00A2F3" />}
        />
        <SocialSection
          title="Snapchat"
          icon={
            <FontAwesome5 name="snapchat-ghost" size={24} color="#00A2F3" />
          }
        />
        <SocialSection
          title="Tik Tok"
          icon={<FontAwesome5 name="tiktok" size={24} color="#00A2F3" />}
        />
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
