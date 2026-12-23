import { useState, useRef, useContext } from 'react';
import {
    Text,
    View,
    Modal,
    TextInput,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { useRouter, Stack } from 'expo-router';

import RecordsContext from '../context/RecordsContext';
import { storeRecords, recalculateConsumption, validateOdometer, validateLiters, onlyDigits, onlyDecimal } from '../utils';
import makeStyles from '../styles/gas-station.style.';
import { useStyles, useTheme } from '../context/ThemeContext';
import { FUEL_TYPES } from '../constants';
import { Picker } from '@react-native-picker/picker';
import { GasLevelCheckbox } from '../components';

const Home = () => {
    const styles = useStyles(makeStyles);
    const { COLORS } = useTheme();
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
        if (liters === '' || cost === '' || odometer === '' || ai === '') return;
        const date = Date.now();
        const prevRecords = records || [];
        const error = validateLiters(liters) || validateOdometer(prevRecords, date, odometer);
        if (error) {
            Alert.alert(error, '', [{text: 'OK'}]);
            return;
        }
        const newRecords = recalculateConsumption([{ date, liters, cost, ai, odometer, isFull }, ...prevRecords]);
        await storeRecords(newRecords);
        updateRecords();
        setConsumption(newRecords[0].consumption);
        isFull ? setModalVisible(!modalVisible) : router.push('/');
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
                            setLiters(onlyDecimal(value));
                        }}
                        value={liters}
                        keyboardType="numeric"
                        autoFocus={true}
                    />

                    <View style={styles.pickerWrapper}>
                        <Picker
                            style={styles.picker}
                            dropdownIconColor={COLORS.primary}
                            selectedValue={ai}
                            onValueChange={setAi}
                            // mode='dropdown'
                            // prompt='Choice gasoline'
                        >
                            {FUEL_TYPES.map(({label, value}) => (
                                <Picker.Item key={value} label={label} value={value} />
                            ))}
                        </Picker>
                    </View>
                    <GasLevelCheckbox onChange={() => setIsFull(!isFull)} checked={isFull}/>
                    
                </View>

                <Text style={styles.inputLabel}>Cost</Text>
                <TextInput
                    style={styles.input} 
                    onChangeText={(value) => {
                        setCost(onlyDigits(value));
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