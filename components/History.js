import React, { useState, useEffect, useContext } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Image 
} from 'react-native';
import { useRouter } from 'expo-router';

import RecordsContext from '../context/RecordsContext';
import HistoryCard from './HistoryCard';
import styles from '../styles/history.style';
import { calculateCost } from '../utils';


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
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>
                        Last month spent {monthCost} sum
                    </Text>
                </View>
                <TouchableOpacity style={styles.headerBtnContainer} onPress={() => router.push(`/gas-station`)}>
                    <Image 
                        source={{ uri: 'https://e7.pngegg.com/pngimages/673/605/png-clipart-biofuel-gasoline-oil-refinery-petroleum-others-miscellaneous-fuel-pump-thumbnail.png' }}
                        resizeMode="stretch"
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