import { useContext } from 'react';
import { View, Text, TouchableOpacity, Image, Alert } from 'react-native';

import styles from '../styles/historycard.style';
import RecordsContext from '../context/RecordsContext';
import { storeRecords, getRecords, asyncAlert } from '../utils';
<<<<<<< HEAD
import { images } from '../constants';
=======
import { icons } from '../constants';
>>>>>>> a2a4ed45b00b4f3d299300486fda13b79fe2b52d

const HistoryCard = ({ record }) => {
    const date = new Date(+record.date);
    const [records, setRecords] = useContext(RecordsContext);

    const removeRecord = async (record) => {
        const res = await asyncAlert();
        if (!res) return;
        const newRecords = [...records];
        newRecords.splice(records.indexOf(record), 1);
        (async function () {
            await storeRecords(newRecords);
            const freshRecords = await getRecords();
            setRecords(freshRecords);
            Alert.alert(`Record ${date.toDateString()} removed`, '', [{text: 'OK'}]);
        })();
    }

    return (
        <TouchableOpacity style={styles.container} onPress={() => {}} onLongPress={() => removeRecord(record)}>
            <TouchableOpacity style={styles.logoContainer} >
                <Image 
                    source={images.drops}
                    resizeMode="contain"
                    style={styles.logoImage} 
                />
                <Text style={styles.logoAi}>{record.ai}</Text>
            </TouchableOpacity>

            <View style={styles.textContainer}>
                <Text style={styles.header} numberOfLines={1}>
                    {date.toDateString()}
                </Text>
                <Text style={styles.text}>{record.liters} liters - {record.cost} sum</Text>
                <Text style={styles.text}>Odometer: {record.odometer}km</Text>
                <View style={styles.consumption}>
                    <Text style={styles.text}>Сonsumption: {record.consumption}</Text>
                    <Text style={[styles.text, styles.consumptionLabel]}>l/100km</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default HistoryCard