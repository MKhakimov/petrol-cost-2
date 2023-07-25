import { View, Text, TouchableOpacity, Image } from 'react-native';

import styles from '../styles/historycard.style';


const HistoryCard = ({ record }) => {
    const date = new Date(+record.date);
    return (
        <TouchableOpacity style={styles.container} onPress={() => {}}>
            <TouchableOpacity style={styles.logoContainer} >
                <Image 
                    source={{ uri: 'https://w7.pngwing.com/pngs/959/772/png-transparent-motor-oil-petroleum-lubricant-graphy-a-drop-of-oil-miscellaneous-orange-diesel-fuel-thumbnail.png' }}
                    resizeMode="contain"
                    style={styles.logoImage} 
                />
                <Text style={styles.logoAi}>{record.ai}</Text>
            </TouchableOpacity>

            <View style={styles.textContainer}>
                <Text style={styles.header} numberOfLines={1}>
                    {date.toDateString()}
                </Text>
                <Text style={styles.text}>{record.liters} liters - {record.cost} sum</Text>
                <Text style={styles.text}>Odometer: {record.odometer}km</Text>
                <View style={styles.consumption}>
                    <Text style={styles.text}>Сonsumption: {record.consumption}</Text>
                    <Text style={[styles.text, styles.consumptionLabel]}>l/100km</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default HistoryCard