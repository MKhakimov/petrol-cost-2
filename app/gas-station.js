import { useState, useRef, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    Modal,
    Keyboard,
    Alert,
    SafeAreaView, 
    Button,
    // Stack, 
    TextInput, 
    IconButton
} from 'react-native';
import { useRouter } from 'expo-router';

import { COLORS, icons, images, SIZES } from '../constants';
import { getRecords, storeRecords } from '../utils';
import styles from '../styles/gas-station.style.';


const Home = () => {
    const router = useRouter();

    const ref_input2 = useRef();
    const ref_input3 = useRef();
    const ref_input4 = useRef();

    const [liters, setLiters] = useState('');
    const [cost, setCost] = useState('');
    const [ai, setAi] = useState('');
    const [odometer, setOdometer] = useState('');

    const [modalVisible, setModalVisible] = useState(false);
    const [consumption, setConsumption] = useState(0);
    const [records, setRecords] = useState([]);

    useEffect(() => {
        (async function () {
            const records = await getRecords();
            setRecords(records);
        })();
    }, [])

    const onSubmit = async () => {
        // if (liters !== '' && cost !== '' && odometer !== '') {
        //     if (records && records.length > 0) {
        //         const previousOdometer = +records[0].odometer;
        //         const newConsumption = Math.round(((100*liters)/(+odometer-previousOdometer) + Number.EPSILON) * 100) / 100;
        //         setConsumption(newConsumption);
        //         const newRecords = [{ date: Date.now(), liters, cost, ai, odometer, consumption: newConsumption }, ...records ];
        //         await storeRecords(newRecords);
        //         setRecords(newRecords);
        //         setModalVisible(!modalVisible)
        //     } else {
        //         await storeRecords([{ date: Date.now(), liters, cost, ai, odometer, consumption: 0 }]);
        //         // navigation.navigate('Statistics')
        //         router.push('/')
        //     }
        // }
        router.push('/')
    }

    return (
        <View style={styles.container}>
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                    setModalVisible(!modalVisible);
                }}
            >
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Text style={styles.modalTitleText}>Fuel consumption:</Text>
                        <Text style={styles.modalTextConsumption}>{consumption}</Text>
                        <Text style={styles.modalText}>l/100km</Text>
                        <Button 
                            title="History"
                            onPress={() => {
                                setModalVisible(!modalVisible)
                                navigation.navigate('Statistics')
                            }}
                        />
                    </View>
                </View>
            </Modal>

            <View>
                <Text style={styles.inputLabel}>Liters</Text>
                <TextInput
                    style={styles.input} 
                    onChangeText={(value) => {
                        setLiters(value);
                    }}
                    value={liters}
                    keyboardType="numeric"
                    autoFocus={true}
                />

                <Text style={styles.inputLabel}>Cost</Text>
                <TextInput
                    style={styles.input} 
                    onChangeText={(value) => {
                        setCost(value);
                    }}
                    value={cost}
                    keyboardType="numeric"
                    ref={ref_input2}
                />

                <Text style={styles.inputLabel}>Ai</Text>
                <TextInput
                    style={styles.input} 
                    onChangeText={(value) => {
                        setAi(value);
                    }}
                    value={ai}
                    keyboardType="numeric"
                    ref={ref_input3}
                />

                <Text style={styles.inputLabel}>Odometer</Text>
                <TextInput
                    style={styles.input} 
                    onChangeText={(value) => {
                        setOdometer(value);
                    }}
                    value={odometer}
                    keyboardType="numeric"
                    ref={ref_input4}
                />
            </View>

            <View onPress={onSubmit} style={styles.submitButton}>
                <Text style={styles.submitButtonText}>Save</Text>
            </View>

        </View>
    )
}

export default Home;