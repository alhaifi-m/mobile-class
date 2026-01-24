import { Text, View } from "react-native";
import ViewTest from "@/components/view-test";
import ImageTest from "@/components/image-test";
import ImageTouchable from "@/components/image-touchable";
import Button from "@/components/button";
import Alert from "@/components/alert";
import Dimension from "@/components/dimension";
import Flex from "@/components/flex";
export default function Index() {
  return (
    <View
      // style={{
      //   flex: 1,
      //   justifyContent: "center",
      //   alignItems: "center",
      // }}
    >
      {/* <ViewTest /> */}
      {/* <ImageTest /> */}
      {/* <ImageTouchable /> */}
      {/* <Button /> */}
      {/* <Alert /> */}
      {/* <Dimension /> */}
      <Flex />
    </View>
  );
}
