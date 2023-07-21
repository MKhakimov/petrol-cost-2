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
            </TouchableOpacity>

            <View style={styles.textContainer}>
                <Text style={styles.header} numberOfLines={1}>
                    {date.toDateString()}
                </Text>
                <Text style={styles.text}>Odometer: {record.odometer}km</Text>
                <Text style={styles.text}>{record.liters} liters</Text>
                <Text style={styles.text}>Ai {record.ai}</Text>
                <Text style={styles.text}>{record.cost} sum</Text>
                <Text style={styles.text}>Сonsumption: {record.consumption}</Text>
            </View>
        </TouchableOpacity>
    )
}

export default HistoryCard