import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { FC } from "react";
import { s, vs } from "react-native-size-matters";
import { VideoIcon } from "../assets/SendIcon";

const phonewidth = Dimensions.get("window").width;
const cardWidth = (phonewidth - s(16) * 3) / 2;

interface MeditationCardProps {
  imageURL: String;
  title: String;
  date: String;
}

const Meditation: FC<MeditationCardProps> = ({ imageURL, title, date }) => {
  return (
    <ImageBackground
      source={{
        uri: imageURL,
      }}
      style={styles.imageContainer}
      imageStyle={styles.image}
    >
      <View style={styles.overlay} />
      <View style={styles.livePage}>
        <Text style={styles.livePageText}>Live</Text>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.title}>{title}</Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <VideoIcon />
          <Text style={styles.dateText}>{date}</Text>
        </View>
      </View>
    </ImageBackground>
  );
};

export default Meditation;

const styles = StyleSheet.create({
  imageContainer: {
    height: vs(140),
    width: cardWidth,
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
