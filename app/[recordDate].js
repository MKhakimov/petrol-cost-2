import { useLocalSearchParams } from 'expo-router';
import { Alert } from 'react-native';
import { useState, useRef, useContext, useEffect } from 'react';
import {
    Text,
    View,
    TextInput,
    TouchableOpacity,
} from 'react-native';
import { useRouter, Stack } from 'expo-router';

import RecordsContext from '../context/RecordsContext';
import makeStyles from '../styles/gas-station.style.';
import { useStyles, useTheme } from '../context/ThemeContext';
import { FUEL_TYPES } from '../constants';
import { Picker } from '@react-native-picker/picker';
import { GasLevelCheckbox } from '../components';
import { storeRecords, getRecords, asyncAlert, recalculateConsumption, validateOdometer, validateLiters, onlyDigits, onlyDecimal } from '../utils';

const EditRecord = () => {
    const styles = useStyles(makeStyles);
    const { COLORS } = useTheme();
    const router = useRouter();
    const { recordDate } = useLocalSearchParams();
    const date = new Date(+recordDate);
    const [records, setRecords, updateRecords] = useContext(RecordsContext);
    const ref_input2 = useRef();
    const ref_input4 = useRef();

    const [record, setRecord] = useState();

    useEffect(() => {
        const record = records?.find(record => +record.date === +recordDate);
        setRecord(record);
    }, []) 

    const onEditSubmit = async () => {
        if (!record) return;
        if (record.liters === '' || record.cost === '' || record.odometer === '' || record.ai === '') return;
        const otherRecords = records.filter(item => +item.date !== +recordDate);
        const error = validateLiters(record.liters) || validateOdometer(otherRecords, +recordDate, record.odometer);
        if (error) {
            Alert.alert(error, '', [{text: 'OK'}]);
            return;
        }
        const newRecords = recalculateConsumption([record, ...otherRecords]);
        await storeRecords(newRecords);
        const freshRecords = await getRecords();
        setRecords(freshRecords);
        router.push('/');
    }

    const deleteRecord = async () => {
        const res = await asyncAlert();
        if (!res) return;
        const newRecords = recalculateConsumption(records.filter(record => +record.date !== +recordDate));
        (async function () {
            await storeRecords(newRecords);
            const freshRecords = await getRecords();
            setRecords(freshRecords);

            Alert.alert(
                `Record ${date.toDateString()} removed`,
                '',
                [
                    {text: 'Ok', onPress: () => router.push('/') },
                ],
                { cancelable: false }
            )
        })();
    }

    return (
        <View style={[styles.container]}>
            <Stack.Screen
                options={{
                    headerStyle: { backgroundColor: COLORS.lightWhite },
                    headerShadowVisible: true,
                    headerTitle: `Edit: ${date.toDateString()}`,
                    headerTitleAlign: "center"
                }}
            />

            <View>
                <Text style={styles.inputLabel}>Liters</Text>
                <View style={ styles.inputGroup }>
                    <TextInput
                        style={[styles.input, {width: "35%", marginBottom: 0}]} 
                        onChangeText={(value) => {
                            setRecord({...record, liters: onlyDecimal(value)});
                        }}
                        value={record?.liters}
                        keyboardType="numeric"
                    />

                    <View style={styles.pickerWrapper}>
                        <Picker
                            style={styles.picker}
                            dropdownIconColor={COLORS.primary}
                            selectedValue={record?.ai}
                            onValueChange={(value) => setRecord({...record, ai: value})}
                            // mode='dropdown'
                            // prompt='Choice gasoline'
                        >
                            {FUEL_TYPES.map(({label, value}) => (
                                <Picker.Item key={value} label={label} value={value} />
                            ))}
                        </Picker>
                    </View>
                    <GasLevelCheckbox onChange={() => setRecord({...record, isFull: !record?.isFull})} checked={record?.isFull}/>
                    
                </View>

                <Text style={styles.inputLabel}>Cost</Text>
                <TextInput
                    style={styles.input} 
                    onChangeText={(value) => {
                        setRecord({...record, cost: onlyDigits(value)});
                    }}
                    value={record?.cost}
                    keyboardType="numeric"
                    ref={ref_input2}
                />

                <Text style={styles.inputLabel}>Odometer</Text>
                <TextInput
                    style={styles.input} 
                    onChangeText={(value) => {
                        setRecord({...record, odometer: value});
                    }}
                    value={record?.odometer}
                    keyboardType="numeric"
                    ref={ref_input4}
                />
            </View>

            <TouchableOpacity onPress={onEditSubmit} style={styles.submitButton}>
                <Text style={styles.submitButtonText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={deleteRecord} style={styles.deleteButton}>
                <Text style={styles.submitButtonText}>Delete</Text>
            </TouchableOpacity>

        </View>
    )
}

export default EditRecord;