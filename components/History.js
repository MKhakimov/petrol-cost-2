import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Image 
} from 'react-native';
import { useRouter } from 'expo-router';

import HistoryCard from './HistoryCard';
import styles from '../styles/history.style';
import { getRecords, calculateCost } from '../utils';


const History = () => {
    const router = useRouter();
    const [monthCost, setMonthCost] = useState(0)
    const [records, setRecords] = useState(null)
    useEffect(() => {
        (async function () {
            const recordsData = await getRecords();
            setRecords(recordsData);
        })();
    }, [])

    useEffect(() => {
        if (!records) return;
        setMonthCost(calculateCost(records));
    }, [records]);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Hello Max</Text>
                    <Text style={styles.headerTitle}>
                        Last month spent {monthCost} sum
                    </Text>
                </View>
                <TouchableOpacity style={styles.headerBtnContainer} onPress={() => router.push(`/gas-station`)}>
                    <Image 
                        source={{ uri: 'https://www.pngmart.com/files/7/Gas-Station-PNG-Free-Download.png' }}
                        resizeMode="contain"
                        style={styles.headerBtn}
                    /> 
                </TouchableOpacity>
            </View>
            <View style={styles.cardsContainer}>
                {(
                    records?.map((record) => (
                        <HistoryCard 
                            record={record}
                            key={`history-card-${record?.date}`}
                        />
                    ))
                )}
            </View>
        </View>
    )
}

export default History;