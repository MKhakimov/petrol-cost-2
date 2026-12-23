import { TouchableOpacity, StyleSheet, Text, View } from 'react-native';
import { Image } from 'react-native';
import { images, SIZES, FONT } from '../constants';
import makeStyles from '../styles/gas-level-checkbox.style.';
import { useStyles } from '../context/ThemeContext';


const GasLevelCheckbox = ({onChange, checked}) => {   
    const styles = useStyles(makeStyles);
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