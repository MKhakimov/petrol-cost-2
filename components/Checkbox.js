import { TouchableOpacity, StyleSheet, Text, View } from 'react-native';
import { Image } from 'react-native';
import { images, COLORS, SIZES } from '../constants';

const Checkbox = ({onChange, checked}) => {   
    const imageSource = checked ? images.gasLevelF : images.gasLevelE;

    return (
        <TouchableOpacity
            style={[styles.container, {backgroundColor: checked ? COLORS.green : COLORS.red}]}
            onPress={onChange}
        >
            <Image
                source={imageSource}
                resizeMode="cover"
                style={styles.checkbox}
            />            
            <Text style={styles.logoAi}>{checked ? "FULL" : "PART"}</Text>
        </TouchableOpacity>
    );
}

export default Checkbox;


const styles = StyleSheet.create({
    container: {
        width: 50,
        height: 50,
        backgroundColor: COLORS.green,
        borderRadius: SIZES.small,
        justifyContent: "center",
        alignItems: "center",
    },
    checkbox: {
        width: "80%",
        height: "80%"
    },
    logoAi: {
        position: 'absolute',
        fontSize: SIZES.small,
        fontFamily: "DMRegular",
        color: COLORS.primary,
        top: 50,
      },
  });