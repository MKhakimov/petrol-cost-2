import { StyleSheet, StatusBar } from "react-native";

import { FONT, SIZES } from "../constants";

const makeStyles = (COLORS) => StyleSheet.create({
    modalView: {
        // marginHorizontal: '15%',
        // marginVertical: '50%',
        height: '100%',
        width: '80%',
        backgroundColor: COLORS.lightWhite,
        // padding: SIZES.xLarge,
        paddingLeft: SIZES.xLarge,
        paddingTop: SIZES.xLarge + StatusBar.currentHeight,
        // alignItems: "center",
        // justifyContent: 'space-between',
        // paddingVertical: 70,
        elevation: 20,
        zIndex: 0
    },
    title: {
        fontFamily: FONT.bold,
        fontSize: SIZES.large,
        color: COLORS.secondary,
        marginBottom: SIZES.xxxLarge,
    },
    menuItemLabel: {
        fontFamily: FONT.regular,
        fontSize: SIZES.medium,
        color: COLORS.primary,
        marginBottom: SIZES.large
    },
    modalText: {
        fontFamily: FONT.regular,
        fontSize: SIZES.small,
        color: COLORS.secondary,
    },
    closeButton: {
        position: "absolute",
        right: 0,
        top: StatusBar.currentHeight,
        margin: 10,
        width: 40,
        height: 40,
        backgroundColor: COLORS.white,
        borderRadius: SIZES.small / 1.25,
        justifyContent: "center",
        alignItems: "center",
        zIndex: 10
    },
    themeSwitch: {
        position: "absolute",
        left: SIZES.xLarge,
        bottom: SIZES.xxLarge,
        flexDirection: "row",
        padding: 4,
        gap: 4,
        backgroundColor: COLORS.white,
        borderRadius: SIZES.small,
    },
    themeButton: {
        width: 44,
        height: 36,
        borderRadius: SIZES.small / 1.5,
        justifyContent: "center",
        alignItems: "center",
    },
    themeButtonActive: {
        backgroundColor: COLORS.tertiary,
    },
    closeButtonText: {
        fontFamily: FONT.bold,
        fontSize: SIZES.large,
        color: COLORS.secondary, 
    }
});

export default makeStyles;
