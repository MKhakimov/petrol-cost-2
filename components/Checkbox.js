import { TouchableOpacity, StyleSheet, Text, View } from 'react-native';
import { Image } from 'react-native';
import { images, COLORS, SIZES, FONT } from '../constants';

const Checkbox = ({onChange, checked}) => {   
    // const imageSource = checked ? images.gasLevelF : images.gasLevelE;
    const imageSource = images.gasLevel;
    return (
        <TouchableOpacity
            // style={[styles.container, {backgroundColor: checked ? COLORS.green : COLORS.red}]}
            style={styles.container}
            onPress={onChange}
        >
            <Image
                source={imageSource}
                resizeMode="cover"
                style={styles.checkbox}
            />            
            <Text style={styles.logoAi}>{checked ? "FULL" : "PART"}</Text>
            {/* <Image 
                style={styles.switch}
                resizeMode="cover"
                source={checked ? images.onButton : images.offButton}
            /> */}
        </TouchableOpacity>
    );
}

export default Checkbox;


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
        width: "100%",
        height: "100%"
    },
    switch: {
        width: 40,
        height: 30,
        position: 'absolute',
        // fontSize: SIZES.small,
        // fontFamily: "DMRegular",
        // color: COLORS.primary,
        top: 40,
      },
    logoAi: {
        width: 40,
        height: 30,
        position: 'absolute',
        fontSize: SIZES.medium,
        fontFamily: FONT.bold,
        color: COLORS.primary,
        top: 15,
        left: 5.5
      },
  });