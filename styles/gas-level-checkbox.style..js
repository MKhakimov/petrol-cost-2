import { StyleSheet } from "react-native";

import { COLORS, FONT, SIZES } from "../constants";

const styles = StyleSheet.create({
    container: {
        width: 50,
        height: 50,
        backgroundColor: COLORS.white,
        borderColor: COLORS.tertiary,
        borderWidth: 1,
        borderRadius: SIZES.small,
        justifyContent: "center",
        alignItems: "center",
    },
    checkbox: {
        width: "80%",
        height: "80%"
    },
    switch: {
        width: 40,
        height: 30,
        position: 'absolute',
        top: 40,
    },
    logoAiText: {
        position: 'absolute',
        fontSize: SIZES.xSmall,
        fontFamily: FONT.bold,
        color: COLORS.primary,
        top: 35,
        right: 10
    }
});

export default styles;
