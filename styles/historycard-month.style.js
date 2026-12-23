import { StyleSheet } from "react-native";

import { SHADOWS, SIZES } from "../constants";


const makeStyles = (COLORS) => StyleSheet.create({
  container: {
    // flex: 1,
    // justifyContent: "space-between",
    // alignItems: "center",
    flexDirection: "row",
    padding: SIZES.medium,
    marginHorizontal: 15,
    borderRadius: SIZES.small,
    backgroundColor: COLORS.card,
    ...SHADOWS.medium,
    shadowColor: COLORS.secondary,
  },
  textContainer: {
    flex: 1,
    marginHorizontal: SIZES.medium,
  },
  header: {
    fontSize: SIZES.medium,
    fontFamily: "DMBold",
    color: COLORS.primary,
    paddingBottom: 5
  },
  text: {
    fontSize: SIZES.small + 3,
    // fontSize: SIZES.medium,
    fontFamily: "DMRegular",
    color: COLORS.primary,
    marginTop: 3,
    // textTransform: "capitalize",
  },
//   consumption: {
//     flexDirection: 'row',
//   },
//   consumptionLabel: {
//     fontSize: SIZES.small-4,
//     // // fontSize: SIZES.medium,
//     // fontFamily: "DMRegular",
//     // color: COLORS.gray,
//     // marginTop: 3,
//     // textTransform: "capitalize",
//   },
});

export default makeStyles;
