import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC, ReactNode } from "react";
import { s, vs } from "react-native-size-matters";
import { CashIcon } from "../assets/SendIcon";
import Entypo from "@expo/vector-icons/Entypo";

interface PayMethodcardProps {
  isSelected?: boolean;
  title: string;
  icon: ReactNode;
  onPress?: () => void;
}
const PayMethodcard: FC<PayMethodcardProps> = ({
  isSelected,
  title,
  icon,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={{ width: s(85) }}>
        {isSelected && (
          <View style={styles.checkMarkContainer}>
            <Entypo name="check" size={18} color="#ffff" />
          </View>
        )}
        <View style={[styles.card, isSelected && styles.selectedCardStyles]}>
          {icon}
        </View>
        <Text style={styles.label}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default PayMethodcard;

const styles = StyleSheet.create({
  card: {
    width: s(85),
    height: s(72),
    backgroundColor: "#F0F5FA",
    borderRadius: s(9.62),
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    textAlign: "center",
    backgroundColor: "#464E5",
    fontSize: s(14),
    fontFamily: "sen",
  },
  selectedCardStyles: {
    backgroundColor: "#ffff",
    borderWidth: s(2),
    borderColor: "#FF7622",
  },
  checkMarkContainer: {
    backgroundColor: "#FF7622",
    height: s(24),
    width: s(24),
    borderRadius: s(12),
    position: "absolute",
    zIndex: 1,
    top: s(-10),
    right: s(0),
    borderWidth: s(2),
    borderColor: "#FFFF",
    justifyContent: "center",
    alignItems: "center",
  },
});
