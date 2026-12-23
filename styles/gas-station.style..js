import { StyleSheet } from "react-native";

import { FONT, SIZES } from "../constants";

const makeStyles = (COLORS) => StyleSheet.create({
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
    inputGroup: {
        flexDirection: "row", 
        gap: 10,
        alignItems: "center",
        marginBottom: SIZES.large,
        // alignItems: "space",
        justifyContent: "space-between"
    },
    groupedInput: {
        // width: "30%",
        fontFamily: FONT.regular,
        fontSize: SIZES.medium,
        backgroundColor: COLORS.white,
        borderRadius: SIZES.medium,
        marginBottom: SIZES.large,
        height: 50,
        paddingHorizontal: SIZES.medium,
    },
    input: {
        fontFamily: FONT.regular,
        fontSize: SIZES.medium,
        color: COLORS.primary,
        backgroundColor: COLORS.white,
        borderRadius: SIZES.medium,
        marginBottom: SIZES.large,
        height: 50,
        paddingHorizontal: SIZES.medium,
    },
    picker: { 
        marginBottom: 0,
        fontFamily: FONT.regular,
        fontSize: SIZES.medium,
        color: COLORS.primary,
        backgroundColor: COLORS.white,
        marginBottom: SIZES.large,
        height: 50,
        paddingHorizontal: SIZES.medium,
    },
    pickerWrapper: {        
        width: "35%",
        borderRadius: SIZES.medium,
        overflow: "hidden",
        height: 50,
    },
    pickerOption: {
        fontFamily: FONT.regular,
        fontSize: SIZES.medium,
    }, 
    submitButton: {
        marginTop: SIZES.medium,
        // width: 200,
        width: "100%",
        height: 50,
        backgroundColor: COLORS.tertiary,
        borderRadius: SIZES.medium,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: 'center'
    },
    deleteButton: {
        marginTop: SIZES.medium,
        // width: 200,
        width: "100%",
        height: 50,
        backgroundColor: COLORS.waring,
        borderRadius: SIZES.medium,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: 'center'
    },
    submitButtonText: {
        fontFamily: FONT.bold,
        fontSize: SIZES.medium,
        color: COLORS.onAccent,
    },
    
    modalView: {
        marginHorizontal: '15%',
        marginVertical: '50%',
        height: '50%',
        backgroundColor: COLORS.lightWhite,
        borderRadius: SIZES.small,
        padding: SIZES.xLarge,
        alignItems: "center",
        justifyContent: 'space-between',
        paddingVertical: 70,
        elevation: 20
    },
    modalTitleText: {
        fontFamily: FONT.bold,
        fontSize: SIZES.large,
        color: COLORS.secondary,
        marginBottom: SIZES.xSmall,
    },
    modalTextConsumption: {
        fontFamily: FONT.bold,
        fontSize: SIZES.xxxLarge,
        color: COLORS.primary,
    },
    modalText: {
        fontFamily: FONT.regular,
        fontSize: SIZES.small,
        color: COLORS.secondary,
    }
});

export default makeStyles;
