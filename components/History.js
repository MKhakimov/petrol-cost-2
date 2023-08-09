import React, { useState, useEffect, useContext } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Image,
  SafeAreaView
} from 'react-native';
import { useRouter } from 'expo-router';

import RecordsContext from '../context/RecordsContext';
import HistoryCard from './HistoryCard';
import styles from '../styles/history.style';
import { calculateCost } from '../utils';
// import { images } from '../constants';
import GasStationButton from './GasStationButton';

const History = () => {
    const router = useRouter();
    const [monthCost, setMonthCost] = useState(0);
    const [records] = useContext(RecordsContext);
    useEffect(() => {
        records 
        ? setMonthCost(calculateCost(records))
        : setMonthCost(0)
    }, [records]);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>
                        Last month spent {monthCost} sum
                    </Text>
                </View>
            </View>
            
            <View style={styles.cardsContainer}>
            <GasStationButton onPush={() => router.push(`/gas-station`)}/>
                {(
                    records?.map((record) => (
                        <HistoryCard 
                            record={record}
                            key={`history-card-${record?.date}`}
                        />
                    ))
                )}
            </View>
        </SafeAreaView>
    )
}

export default History;