import { useState } from 'react';
import { View, Text, TouchableOpacity, Image, Alert } from 'react-native';

// import styles from '../styles/historycard.style';
import styles from '../styles/historycard-month.style';
import { useEffect } from 'react';
// import RecordsContext from '../context/RecordsContext';
// import { storeRecords, getRecords, asyncAlert } from '../utils';
// import { images } from '../constants';

const HistoryCardMonth = (record) => {
    if (!record.liters) return;
    const [consumption, setConsumption] = useState(0);
    useEffect(() => {
        if (!record || !record.consumptions) return;
        const cons = record.consumptions.reduce((acc, cur) => {
            acc += cur;
            return acc;
        }, 0)
        setConsumption(Math.round(cons/record.consumptions.length * 100) / 100);
    }, [record]);
    
    return (
        <View style={styles.container}>
            <View style={styles.textContainer}>
                <Text style={styles.header} numberOfLines={1}>{record.month}</Text>
                <Text style={styles.text}>{record.liters || 0} liters</Text>
                <Text style={styles.text}>Cost {record.cost || 0} sum</Text>
                <Text style={styles.text}>Avg liter price: {record.literPrice}</Text>
                <Text style={styles.text}>Avg consumption: {consumption}</Text>
            </View>
        </View>
    )
}

export default HistoryCardMonth