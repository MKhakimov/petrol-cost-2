// import { useContext } from 'react';
import { View, Text, TouchableOpacity, Image, Alert } from 'react-native';

import makeStyles from '../styles/historycard.style';
import { useStyles } from '../context/ThemeContext';
import RecordsContext from '../context/RecordsContext';
import { storeRecords, getRecords, asyncAlert, splitFuelType } from '../utils';
import { images } from '../constants';
import { useRouter, Stack } from 'expo-router';

const HistoryCard = ({ record }) => {
    const styles = useStyles(makeStyles);
    const date = new Date(+record.date);
    // const [records, setRecords] = useContext(RecordsContext);
    const router = useRouter();
    const { grade, suffix } = splitFuelType(record.ai);
    // const removeRecord = async (record) => {
    //     const res = await asyncAlert();
    //     if (!res) return;
    //     const newRecords = [...records];
    //     newRecords.splice(records.indexOf(record), 1);
    //     (async function () {
    //         await storeRecords(newRecords);
    //         const freshRecords = await getRecords();
    //         setRecords(freshRecords);
    //         Alert.alert(`Record ${date.toDateString()} removed`, '', [{text: 'OK'}]);
    //     })();
    // }

    return (
        <TouchableOpacity style={styles.container} onPress={() => {}} onLongPress={() => router.push(`./${record.date}`)}>
            <TouchableOpacity style={styles.logoContainer} >
                <Image 
                    source={record.isFull ? images.gasLevelFull : images.gasLevelHalf}
                    resizeMode="contain"
                    style={[styles.logoImage, !!suffix && styles.logoImageWithSuffix]} 
                />
                <Text style={[styles.logoAi, !!suffix && styles.logoAiWithSuffix]}>ai{grade}</Text>
                {!!suffix && <Text style={styles.logoAiSuffix}>{suffix}</Text>}
            </TouchableOpacity>

            <View style={styles.textContainer}>
                <Text style={styles.header} numberOfLines={1}>{date.toDateString()}</Text>
                <Text style={styles.text}>{record.liters} liters - {record.cost} sum</Text>
                <Text style={styles.text}>Odometer: {record.odometer}km</Text>
                <View style={[styles.consumption, !record.consumption && {display: 'none'}]}>
                    <Text style={styles.text}>Сonsumption: {record.consumption}</Text>
                    <Text style={[styles.text, styles.consumptionLabel]}>l/100km</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default HistoryCard