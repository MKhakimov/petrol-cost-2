import { useState, useRef, useContext } from 'react';
import {
    Text,
    View,
    Modal,
    TextInput,
    TouchableOpacity,
} from 'react-native';
import { useRouter, Stack } from 'expo-router';

import RecordsContext from '../context/RecordsContext';
import { storeRecords } from '../utils';
import styles from '../styles/gas-station.style.';
import { COLORS } from '../constants';
import { Picker } from '@react-native-picker/picker';
import { GasLevelCheckbox } from '../components';

const calculateConsumption = (kmNow, kmPrev, liters) => {
    return Math.round(((100*liters)/(+kmNow-kmPrev) + Number.EPSILON) * 100) / 100;
}

const handlePrevRecords = (records) => {
    const [liters, lastFullOdometer] = records.reduce((acc, {isFull, odometer, liters}) => {
        if (acc[1] != 0)  return acc;
        if (isFull) {
            acc[1] = +odometer;
            return acc;
        };
        acc[0] += +liters;
        return acc;
    }, [0, 0])

    return {litersSinceLastFullFill: liters, lastFullFillOdometer: lastFullOdometer}
}

const Home = () => {
    const router = useRouter();
    
    const [records, _, updateRecords] = useContext(RecordsContext);
    const ref_input2 = useRef();
    const ref_input4 = useRef();

    const [modalVisible, setModalVisible] = useState(false);
    const [consumption, setConsumption] = useState(0);
    const [liters, setLiters] = useState('');
    const [cost, setCost] = useState('');
    const [odometer, setOdometer] = useState('');
    const [ai, setAi] = useState("92");  
    const [isFull, setIsFull] = useState(true);

    const onSubmit = async () => {
        if (liters !== '' && cost !== '' && odometer !== '' && ai !== '') {
            if (records && records.length > 0) {
                const {litersSinceLastFullFill, lastFullFillOdometer} = handlePrevRecords(records);
                const consumption = isFull 
                    ? calculateConsumption(+odometer, lastFullFillOdometer, litersSinceLastFullFill + +liters) 
                    : 0;
                setConsumption(consumption);
                const newRecords = [{ 
                    date: Date.now(), 
                    liters,
                    cost,
                    ai,
                    odometer,
                    consumption,
                    isFull }, ...records ];
                await storeRecords(newRecords);
                updateRecords();
                isFull ? setModalVisible(!modalVisible) : router.push('/');
            } else {
                await storeRecords([{ date: Date.now(), liters, cost, ai, odometer, consumption: 0 }]);
                updateRecords();
                router.push('/');
            }
        }
    }
    const onModalSubmit = () => {
        setModalVisible(!modalVisible);
        router.push('/');
    }

    return (
        <View style={[styles.container, modalVisible && {backgroundColor: COLORS.gray2}]}>
            <Stack.Screen
                options={{
                    headerStyle: { backgroundColor: COLORS.lightWhite },
                    headerShadowVisible: true,
                    headerTitle: "Gas station",
                    headerTitleAlign: "center"
                }}
            />
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                    setModalVisible(!modalVisible);
                }}
            >
                <View style={styles.modalView}>
                    <Text style={styles.modalTitleText}>Fuel consumption:</Text>
                    <Text style={styles.modalTextConsumption}>{consumption || 'Next time'}</Text>
                    <Text style={styles.modalText}>l/100km</Text>
                    <TouchableOpacity
                        style={styles.submitButton}
                        onPress={onModalSubmit}
                    >
                        <Text style={styles.submitButtonText}>Ok</Text>
                    </TouchableOpacity>
                </View>
            </Modal>

            <View>

                <Text style={styles.inputLabel}>Liters</Text>
                <View style={ styles.inputGroup }>
                    <TextInput
                        style={[styles.input, {width: "35%", marginBottom: 0}]} 
                        onChangeText={(value) => {
                            setLiters(value);
                        }}
                        value={liters}
                        keyboardType="numeric"
                        autoFocus={true}
                    />

                    <View style={styles.pickerWrapper}>
                        <Picker
                            style={styles.picker}
                            selectedValue={ai}
                            onValueChange={setAi}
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
                    <GasLevelCheckbox onChange={() => setIsFull(!isFull)} checked={isFull}/>
                    
                </View>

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

            <TouchableOpacity onPress={onSubmit} style={styles.submitButton}>
                <Text style={styles.submitButtonText}>Save</Text>
            </TouchableOpacity>

        </View>
    )
}

export default Home;