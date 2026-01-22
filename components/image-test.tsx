import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";

const ImageTest = () => {
  return (
    <View>
      {/* Local Image */}
      <Image
        source={require("@/assets/images/icon.png")}
        style={{ width: 300, height: 300 }}
      />
      {/* Remote Image */}
      <Image
        source={{ uri: "https://images.pexels.com/photos/19907804/pexels-photo-19907804.jpeg", width: 300, height: 300 }}
      />
    </View>
  );
};

export default ImageTest;

const styles = StyleSheet.create({});
