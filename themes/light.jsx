import { StyleSheet } from "react-native";

export const lightStyles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
  },
  text: {
    color: "#000000",
  },
  button: {
    backgroundColor: "#007bff",
  },
  buttonText: {
    color: "#fff",
  },
});

export const lightTheme = {
  background: "#FFFFFF",
  text: "#000000",
  statusBar: "dark-content", // text/icons in status bar
  statusBarBg: "#FFFFFF",    // background color of status bar (Android only)
}