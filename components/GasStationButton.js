import { TouchableOpacity, Text, Image } from 'react-native';
import { images, COLORS, SIZES, FONT } from '../constants';
import styles from '../styles/gas-station-button.style.';


const GasStationButton = ({onPush}) => {   
    return (
        <TouchableOpacity style={styles.container} onPress={onPush}>
            <Image 
                source={images.drops}
                resizeMode="center"
                style={styles.image}
            />
            <Text style={styles.buttonLabel}>ADD</Text>
        </TouchableOpacity>
    );
}

export default GasStationButton;