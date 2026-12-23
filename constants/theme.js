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
    primary: "#F1F1F3",
    secondary: "#C5C7CC",
    gray: "#8D9099",
    gray2: "#25282F",
    white: "#25282F",
    lightWhite: "#121419",
    card: "#191C21",
};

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

export { LIGHT_COLORS, DARK_COLORS, FONT, SIZES, SHADOWS };
