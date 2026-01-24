import { StyleSheet, Text, View } from "react-native";
import React from "react";
const Flex = () => {
  return (
    <View style={styles.container}>

      <View style={styles.item1}>

        <Text>1</Text>
      </View>
      <View style={styles.item2}>

        <Text>2</Text>
      </View>
      <View style={styles.item3}>

        <Text>3</Text>
      </View>
      <View style={styles.item4}>

        <Text>4</Text>
      </View>
    </View>
  );
};
export default Flex;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 2,
    borderColor: "black",
    alignItems: "flex-end",
    // width: "100%",
  },
  item1: { height: "20%", width: 50, backgroundColor: "#FF0000" },
  item2: { backgroundColor: "#00FF00", height: "10%", width: 50 },
  item3: { backgroundColor: "#FFFF00", height: "20%", width: 50 },
  item4: { backgroundColor: "#FF00FF", height: "20%", width: 50 },
});
