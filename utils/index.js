import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Alert,
    FlatList 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import backupData from '../backupData';

const deductMSDays = (date, days) =>  {
    let ms = days * 86400000;
    return date - ms
}

const getRecords = async () => {
    try {
        let jsonValue = await AsyncStorage.getItem('@refueling')
        if (jsonValue == null) {
            await AsyncStorage.setItem('@refueling', JSON.stringify(backupData)); 
            jsonValue = await AsyncStorage.getItem('@refueling');
            alert('backup data restored')
        } 
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch(e) {
        alert(e);
    }
}

const storeRecords = async (value) => {
    try {
        const jsonValue = JSON.stringify(value)
        await AsyncStorage.setItem('@refueling', jsonValue)
    } catch (e) {
        alert(e)
    }
}
const removeRecords = async () => {
    try {
        await AsyncStorage.removeItem('@refueling')
    } catch (e) {
        alert(e)
    }
}

const calculateCost = (records) => {
    const lastMonthDate = deductMSDays(Date.now(), 30);
    return records.reduce((accumulator, {cost, date}) => {
        if (date > lastMonthDate) return accumulator + (+cost);
        return accumulator
    }, 0);
}

export { getRecords, calculateCost, storeRecords, removeRecords }