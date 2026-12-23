import { Appearance } from "react-native";

const LIGHT_COLORS = {
    primary: "#312651",
    secondary: "#444262",
    tertiary: "#FF7754",
    waring: "#cc3300",
        
    gray: "#83829A",
    gray2: "#C1C0C8",
    green: "#a8ffbd",
    red: "#ffb082",
    white: "#F3F4F8",
    lightWhite: "#FAFAFC",
    card: "#FFFFFF",
    onAccent: "#F3F4F8",
};

const DARK_COLORS = {
    ...LIGHT_COLORS,
    primary: "#EDEDED",
    secondary: "#C7C7CC",
    gray: "#8E8E93",
    gray2: "#2C2C2E",
    white: "#2C2C2E",
    lightWhite: "#000000",
    card: "#1C1C1E",
};

const COLOR_SCHEME = Appearance.getColorScheme() === "dark" ? "dark" : "light";
const COLORS = COLOR_SCHEME === "dark" ? DARK_COLORS : LIGHT_COLORS;

const FONT = {
  regular: "DMRegular",
  medium: "DMMedium",
  bold: "DMBold",
};

const SIZES = {
  xSmall: 10,
  small: 12,
  medium: 16,
  large: 20,
  xLarge: 24,
  xxLarge: 32,
  xxxLarge: 50,
};

const SHADOWS = {
  small: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 5.84,
    elevation: 5,
  },
};

export { COLORS, COLOR_SCHEME, FONT, SIZES, SHADOWS };
