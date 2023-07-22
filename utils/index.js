import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Alert,
    FlatList 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';



const checkImageURL = (url) => {
    if (!url) return false
    else {
        const pattern = new RegExp('^https?:\\/\\/.+\\.(png|jpg|jpeg|bmp|gif|webp)$', 'i');
        return pattern.test(url);
    }
};

const deductMSDays = (date, days) =>  {
    let ms = days * 86400000;
    return date - ms
}

const getRecords = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem('@refueling')
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch(e) {
        // Alert.alert('Error while geting records')
        console.log(e);
    }
}

const storeRecords = async (value) => {
    try {
        const jsonValue = JSON.stringify(value)
        await AsyncStorage.setItem('@refueling', jsonValue)
    } catch (e) {
        Alert.alert(e)
    }
}

const calculateCost = (records) => {
    const lastMonthDate = deductMSDays(Date.now(), 30);
    return records.reduce((accumulator, {cost, date}) => {
        if (date > lastMonthDate) return accumulator + (+cost);
        return accumulator
    }, 0);
}

export { getRecords, calculateCost, storeRecords }