import { StyleSheet } from "react-native";

import { COLORS, FONT, SIZES } from "../constants";

const styles = StyleSheet.create({
    modalView: {
        // marginHorizontal: '15%',
        // marginVertical: '50%',
        height: '100%',
        width: '80%',
        backgroundColor: COLORS.lightWhite,
        // padding: SIZES.xLarge,
        paddingLeft: SIZES.xLarge,
        paddingTop: SIZES.xLarge,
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
        margin: 10,
        width: 40,
        height: 40,
        backgroundColor: COLORS.white,
        borderRadius: SIZES.small / 1.25,
        justifyContent: "center",
        alignItems: "center",
        zIndex: 10
    },
    closeButtonText: {
        fontFamily: FONT.bold,
        fontSize: SIZES.large,
        color: COLORS.secondary, 
    }
});

export default styles;
