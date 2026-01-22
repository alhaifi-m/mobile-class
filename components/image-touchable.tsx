//rnfes
import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";
import React from "react";

const ImageTouchable = () => {
  return (
    <View>
      <TouchableOpacity activeOpacity={0.7} onPress={() => alert("Hello")}>
        <Image
          source={{
            uri: "https://picsum.photos/300/300",
            width: 300,
            height: 300,
          }}
        />
      </TouchableOpacity>
    </View>
  );
};

export default ImageTouchable;

const styles = StyleSheet.create({});
