import React from "react";
import { Text as RNText, StyleSheet } from "react-native";

export const Text = ({ style, children, ...rest }) => {
  return (
    <RNText style={[styles.default, style]} {...rest}>
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    color: "#222",
  },
});
