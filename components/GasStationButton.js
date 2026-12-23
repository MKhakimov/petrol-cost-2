import { TouchableOpacity, Text, Image } from 'react-native';
import { images } from '../constants';
import makeStyles from '../styles/gas-station-button.style.';
import { useStyles } from '../context/ThemeContext';


const GasStationButton = ({onPush}) => {   
    const styles = useStyles(makeStyles);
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