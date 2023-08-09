import { TouchableOpacity, StyleSheet, Text, View } from 'react-native';
import { Image } from 'react-native';
import { images, COLORS, SIZES, FONT } from '../constants';
import styles from '../styles/gas-level-checkbox.style.';


const GasLevelCheckbox = ({onChange, checked}) => {   
    const imageSource = checked ? images.gasLevelFull : images.gasLevelHalf;

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onChange}
        >
            <Image
                source={imageSource}
                resizeMode="cover"
                style={styles.checkbox}
            />            
            <Text style={styles.logoAiText}>{checked ? "FULL" : "PART"}</Text>
        </TouchableOpacity>
    );
}

export default GasLevelCheckbox;