import React, { useContext } from 'react';
import {
  View,
  SafeAreaView
} from 'react-native';

import RecordsContext from '../context/RecordsContext';
import HistoryCard from './HistoryCard';
import styles from '../styles/history.style';

const History = () => {
    const [records] = useContext(RecordsContext);

    return (
        <SafeAreaView style={styles.container}>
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
        </SafeAreaView>
    )
}

export default History;