import { Image, StyleSheet } from "react-native";
import React from "react";
import { s } from "react-native-size-matters";

const UserAvatar = () => {
  return (
    <Image
      style={styles.avatar}
      source={{
        uri: "https://cdn.omlet.com/images/originals/breed_abyssinian_cat.jpg",
      }}
    />
  );
};

export default UserAvatar;

const styles = StyleSheet.create({
  avatar: {
    height: s(32),
    width: s(32),
    borderRadius: s(16),
  },
});
