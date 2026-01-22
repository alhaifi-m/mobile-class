import { Text, View } from "react-native";
import ViewTest from "@/components/view-test";
import ImageTest from "@/components/image-test";
import ImageTouchable from "@/components/image-touchable";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* <ViewTest /> */}
      {/* <ImageTest /> */}
      <ImageTouchable />
    </View>
  );
}
