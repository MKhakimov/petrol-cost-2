import { StyleSheet } from "react-native";

import { COLORS, SHADOWS, SIZES } from "../constants";


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    padding: SIZES.medium,
    borderRadius: SIZES.small,
    backgroundColor: "#FFF",
    ...SHADOWS.medium,
    shadowColor: COLORS.secondary,
  },
  logoContainer: {
    // position: 'relative',
    width: 50,
    height: 50,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.medium,
    justifyContent: "center",
    alignItems: "center",
  },
  logoImage: {
    width: "55%",
    height: "55%",
  },
  logoAi: {
    position: 'absolute',
    fontSize: SIZES.small,
    fontFamily: "DMRegular",
    color: COLORS.primary,
    top: 32,
    right: 12
  },
  textContainer: {
    flex: 1,
    marginHorizontal: SIZES.medium,
  },
  header: {
    fontSize: SIZES.medium,
    fontFamily: "DMBold",
    color: COLORS.primary,
  },
  text: {
    fontSize: SIZES.small + 3,
    // fontSize: SIZES.medium,
    fontFamily: "DMRegular",
    color: COLORS.gray,
    marginTop: 3,
    // textTransform: "capitalize",
  },
  consumption: {
    flexDirection: 'row',
  },
  consumptionLabel: {
    fontSize: SIZES.small-4,
    // // fontSize: SIZES.medium,
    // fontFamily: "DMRegular",
    // color: COLORS.gray,
    // marginTop: 3,
    // textTransform: "capitalize",
  },
});

export default styles;
