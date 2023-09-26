import React, { useState, useEffect, useContext } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Image,
  SafeAreaView
} from 'react-native';
import { useRouter } from 'expo-router';

// import RecordsContext from '../context/RecordsContext';
import RecordsContext from '../context/RecordsContext';
import HistoryCardMonth from '../components/HistoryCardMonth';
import styles from '../styles/history.style';
// import { calculateCost } from '../utils';
// // import { images } from '../constants';
// import GasStationButton from './GasStationButton';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MonthHistory = () => {
    const router = useRouter();
    const [records] = useContext(RecordsContext);
    const [monthRecs, setMonthRecs] = useState([]); 
    useEffect(() => {
        console.log(records.length);
        setMonthRecs(
            records.reduce((acc, rec) => {
                const date = new Date(rec.date);
                const monthNum = date.getMonth();
                if (!acc[monthNum]) {
                    acc[monthNum] = {
                        // km: 0,
                        liters: 0,
                        cost: 0,
                        consumptions: []
                    } 
                }
                // acc[monthNum].km += rec.odometr;

                acc[monthNum].liters += +rec.liters;
                acc[monthNum].cost += +rec.cost;
                acc[monthNum].literPrice = Math.round((+rec.cost)/(+rec.liters));
                acc[monthNum].consumptions.push(rec.consumption);
                acc[monthNum].date += rec.date;
                return acc;
            }, [records])
        )
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.cardsContainer}>
                {(
                    monthRecs.map((record, i) => (
                        <HistoryCardMonth
                            month={MONTHS[i]}
                            liters={record.liters}
                            cost={record.cost}
                            literPrice={record.literPrice}
                            consumptions={record.consumptions}
                            key={`history-card-${record.date}`}
                        />
                    ))
                )}
            </View>
        </SafeAreaView>
    )
}

export default MonthHistory;