import { StyleSheet } from "react-native";

import { COLORS, FONT, SIZES, SHADOWS } from "../constants";

const styles = StyleSheet.create({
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

export default styles;
