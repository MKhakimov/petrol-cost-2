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
import styles from '../styles/gas-station.style.';
import { COLORS } from '../constants';
import { Picker } from '@react-native-picker/picker';
import { GasLevelCheckbox } from '../components';
import { storeRecords, getRecords, asyncAlert } from '../utils';

const EditRecord = () => {
    const router = useRouter();
    const { recordDate } = useLocalSearchParams();
    const date = new Date(+recordDate);
    const [records, setRecords, updateRecords] = useContext(RecordsContext);
    const ref_input2 = useRef();
    const ref_input4 = useRef();

    const [record, setRecord] = useState();

    useEffect(() => {
        const record = records.find(record => +record.date === +recordDate);
        console.log(record);
        setRecord(record);
    }, []) 

    const onEditSubmit = async () => {
        if (record.liters !== '' && record.cost !== '' && record.odometer !== '' && record.ai !== '') {
            const newRecords = [...records];
            const recordIndex = newRecords.findIndex(record => +record.date === +recordDate);
            newRecords[recordIndex] = record;
            await storeRecords(newRecords);
            const freshRecords = await getRecords();
            setRecords(freshRecords);
            
            
            // await storeRecords(records);
            // updateRecords();
            router.push('/');
        }
    }

    const deleteRecord = async () => {
        const res = await asyncAlert();
        if (!res) return;
        const newRecords = [...records];
        newRecords.splice(newRecords.findIndex(record => +record.date === +recordDate), 1);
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
                        editable={false}
                        style={[styles.input, {width: "35%", marginBottom: 0}]} 
                        onChangeText={(value) => {
                            setRecord({...record, liters: value});
                        }}
                        value={record?.liters}
                        keyboardType="numeric"
                        autoFocus={true}
                    />

                    <View style={styles.pickerWrapper}>
                        <Picker
                            style={styles.picker}
                            selectedValue={record?.ai}
                            onValueChange={(value) => setRecord({...record, ai: value})}
                            // mode='dropdown'
                            // prompt='Choice gasoline'
                        >
                            <Picker.Item label="Ai 80" value="80" />
                            <Picker.Item label="Ai 91" value="91" />
                            <Picker.Item label="Ai 92" value="92" />
                            <Picker.Item label="Ai 95" value="95" />
                            <Picker.Item label="Ai 98" value="98" />
                            <Picker.Item label="Ai 100" value="100" />
                        </Picker>
                    </View>
                    <GasLevelCheckbox onChange={() => {}} checked={record?.isFull}/>
                    
                </View>

                <Text style={styles.inputLabel}>Cost</Text>
                <TextInput
                    style={styles.input} 
                    onChangeText={(value) => {
                        setRecord({...record, cost: value});
                    }}
                    value={record?.cost}
                    keyboardType="numeric"
                    ref={ref_input2}
                />

                <Text style={styles.inputLabel}>Odometer</Text>
                <TextInput
                    editable={false}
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