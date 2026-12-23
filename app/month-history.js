import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  SafeAreaView,
  ScrollView
} from 'react-native';
import { Stack } from 'expo-router';

import { SIZES } from '../constants';
import RecordsContext from '../context/RecordsContext';
import HistoryCardMonth from '../components/HistoryCardMonth';
import styles from '../styles/month-history.styles';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const MonthHistory = () => {
    const [ records ] = useContext(RecordsContext);
    const [ monthRecs, setMonthRecs ] = useState([]); 
    useEffect(() => {
        setMonthRecs(
            (records || []).reduce((acc, rec) => {
                const date = new Date(rec.date);
                const monthNum = date.getMonth();
                const year = date.getFullYear();
                const key = `${MONTHS[monthNum]} ${year}`
                if (!acc[key]) {
                    acc[key] = {
                        year,
                        liters: 0,
                        cost: 0,
                        consumptions: []
                    } 
                }
                acc[key].date = rec.date;
                acc[key].liters += +rec.liters;
                acc[key].cost += +rec.cost;
                acc[key].literPrice = Math.round(acc[key].cost / acc[key].liters);
                rec.consumption && acc[key].consumptions.push(rec.consumption);
                return acc;
            }, {})
        )
    }, [records]);

    return (
        <ScrollView showsVerticalScrollIndicator={true}>
            <Stack.Screen
                options={{
                    headerShadowVisible: true,
                    headerTitle: "History by months",
                    headerTitleAlign: "center"
                }}
            />
            <View style={{ padding: SIZES.medium }}>
                <SafeAreaView>
                    <View style={styles.cardsContainer}>
                        {(
                            Object.entries(monthRecs).map(([key, record]) => (
                                <HistoryCardMonth
                                    title={key}
                                    liters={record.liters}
                                    cost={record.cost}
                                    literPrice={record.literPrice}
                                    consumptions={record.consumptions}
                                    key={`history-card-month-${record.date}`}
                                />
                            ))
                        )}
                    </View>
                </SafeAreaView>
            </View>
        </ScrollView>
    )
}

export default MonthHistory;