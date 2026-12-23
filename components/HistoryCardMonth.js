import { useState } from 'react';
import { View, Text } from 'react-native';

import makeStyles from '../styles/historycard-month.style';
import { useStyles } from '../context/ThemeContext';
import { useEffect } from 'react';

const HistoryCardMonth = (record) => {
    const styles = useStyles(makeStyles);
    const [consumption, setConsumption] = useState(0);
    useEffect(() => {
        if (!record.consumptions?.length) return;
        const cons = record.consumptions.reduce((acc, cur) => {
            acc += cur;
            return acc;
        }, 0)
        setConsumption(Math.round(cons/record.consumptions.length * 100) / 100);
    }, [record]);

    if (!record.liters) return;

    return (
        <View style={styles.container}>
            <View style={styles.textContainer}>
                <Text style={styles.header} numberOfLines={1}>{record.title}</Text>
                <Text style={styles.text}>{record.liters || 0} liters</Text>
                <Text style={styles.text}>Cost {record.cost || 0} sum</Text>
                <Text style={styles.text}>Avg liter price: {record.literPrice}</Text>
                <Text style={styles.text}>Avg consumption: {consumption || '—'}</Text>
            </View>
        </View>
    )
}

export default HistoryCardMonth