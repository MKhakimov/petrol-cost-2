import { StyleSheet } from "react-native";

import { SHADOWS, SIZES } from "../constants";


const makeStyles = (COLORS) => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    padding: SIZES.medium,
    borderRadius: SIZES.small,
    backgroundColor: COLORS.card,
    ...SHADOWS.medium,
    shadowColor: COLORS.secondary,
  },
  logoContainer: {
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
  logoImageWithSuffix: {
    marginBottom: 12,
  },
  logoAiWithSuffix: {
    top: 27,
  },
  logoAiSuffix: {
    position: 'absolute',
    fontSize: 8,
    fontFamily: "DMRegular",
    color: COLORS.primary,
    top: 40,
    right: 12
  },
  textContainer: {
    flex: 1,
    marginHorizontal: SIZES.medium,
  },
  header: {
    fontSize: SIZES.medium,
    fontFamily: "DMRegular",
    color: COLORS.primary,
  },
  text: {
    fontSize: SIZES.small + 3,
    fontFamily: "DMRegular",
    color: COLORS.gray,
    marginTop: 3,
  },
  consumption: {
    flexDirection: 'row',
  },
  consumptionLabel: {
    fontSize: SIZES.small-4,
  },
});

export default makeStyles;
