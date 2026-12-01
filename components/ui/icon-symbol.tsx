// Fallback for using MaterialIcons on Android and web.
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight } from "expo-symbols";
import { ComponentProps } from "react";
import { type ColorValue, type StyleProp, type TextStyle } from "react-native";

type MaterialIconName = ComponentProps<typeof MaterialIcons>["name"];
const MAPPING: Record<string, MaterialIconName> = {
  "house.fill": "home",
  "square.grid.2x2.fill": "grid-view",
  "calculator.fill": "calculate",
  "person.crop.circle.fill": "account-circle",
  "auto.awesome": "auto-awesome",
  "paperplane.fill": "send",
  "chevron.left.forwardslash.chevron.right": "code",
  "chevron.right": "chevron-right",
};
type IconSymbolName = keyof typeof MAPPING;

type IconSymbolProps = {
  name: IconSymbolName;
  size?: number;
  color: ColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
};

export function IconSymbol({ name, size = 24, color, style }: IconSymbolProps) {
  return <MaterialIcons color={color as ComponentProps<typeof MaterialIcons>["color"]} size={size} name={MAPPING[name]} style={style} />;
}
