import { StyleSheet } from "react-native";

import { FONT, SIZES } from "../constants";

const makeStyles = (COLORS) => StyleSheet.create({
    container: {
        // marginTop: SIZES.medium,
        flexDirection: 'row',
        // padding: 0,
        // width: 200,
        width: "100%",
        height: 60,
        backgroundColor: COLORS.tertiary,
        // borderRadius: SIZES.medium,
        justifyContent: "center",
        alignItems: "center",
        // alignSelf: 'center'
    },
    image: {
        width: "10%",
        height: "70%"
    },
    buttonLabel: {
        fontFamily: FONT.bold,
        fontSize: SIZES.lar,
        color: COLORS.onAccent,
    }
});

export default makeStyles;
