import { StyleSheet } from "react-native";

import { COLORS, FONT, SIZES } from "../constants";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: SIZES.xLarge,
        backgroundColor: COLORS.lightWhite
    },
    inputLabel: {
        fontFamily: FONT.bold,
        fontSize: SIZES.medium,
        color: COLORS.secondary,
        marginBottom: SIZES.xSmall,
    },
    input: {
        fontFamily: FONT.regular,
        fontSize: SIZES.medium,
        backgroundColor: COLORS.white,
        borderRadius: SIZES.medium,
        paddingLeft: SIZES.medium,
        marginBottom: SIZES.large,
        height: 50,
        paddingHorizontal: SIZES.medium,
    },
    submitButton: {
        marginTop: SIZES.medium,
        width: 200,
        height: 50,
        backgroundColor: COLORS.tertiary,
        borderRadius: SIZES.medium,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: 'center'
    },
    submitButtonText: {
        fontFamily: FONT.bold,
        fontSize: SIZES.medium,
        color: COLORS.white,
    },
    
    modalView: {
        margin: 20,
        backgroundColor: "#f7f7f7",
        borderRadius: 20,
        padding: 35,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5
    },
    modalTitleText: {
        marginBottom: 15,
        textAlign: "center",
        fontSize: 20
    },
    modalTextConsumption: {
        textAlign: "center",
        fontSize: 30.0
    },
    modalText: {
        marginBottom: 15,
        textAlign: "center",
        fontSize: 10,
        fontWeight: 'bold',
        fontStyle: 'italic'
    }
});

export default styles;
