import { ImageBackground, StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import { VideoIcon } from "../assets/SendIcon";

const Meditation = () => {
  return (
    <ImageBackground
      source={{
        uri: "https://cdn.ecuad.ca/assets/events-images/vecteezy_cute-little-boy-meditating-in-the-park-cartoon-illustration.jpg",
      }}
      style={styles.imageContainer}
      imageStyle={styles.image}
    >
      <View style={styles.overlay} />
      <View style={styles.livePage}>
        <Text style={styles.livePageText}>Live</Text>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.title}>Meditations</Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <VideoIcon />
          <Text style={styles.dateText}>31st Jan - 09:00 am</Text>
        </View>
      </View>
    </ImageBackground>
  );
};

export default Meditation;

const styles = StyleSheet.create({
  imageContainer: {
    height: vs(161),
    width: s(165),
    borderRadius: s(12),
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    opacity: 0.7,
  },
  cardContent: {
    position: "absolute",
    left: s(10),
    bottom: s(10),
  },
  title: {
    color: "#FFFFFF",
    fontSize: s(12),
    fontWeight: "semibold",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  dateText: {
    fontSize: s(12),
    color: "#ffff",
    marginLeft: s(7),
  },
  livePage: {
    width: s(39),
    height: s(22),
    backgroundColor: "#E41111",
    position: "absolute",
    borderRadius: s(90),
    top: vs(6),
    right: s(5.5),
    justifyContent: "center",
    alignItems: "center",
  },
  livePageText: {
    color: "#FFFFFF",
    fontSize: s(11),
  },
});
