import { StyleSheet } from "react-native";

import { FONT, SIZES, SHADOWS } from "../constants";

const makeStyles = (COLORS) => StyleSheet.create({
    container: {
        flex: 1, 
        backgroundColor: COLORS.lightWhite,
        position: 'relative'
    },
    header: {
        flexDirection: "row",
        justifyContent: 'center',
        padding: SIZES.small,
        marginBottom: 5,
        backgroundColor: COLORS.lightWhite,
    ...SHADOWS.medium,
    },
    headerTitle: {
        fontSize: SIZES.medium,
        fontFamily: FONT.medium,
        color: COLORS.primary,
    }
});

export default makeStyles;
