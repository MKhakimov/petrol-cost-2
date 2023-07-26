import { useState } from 'react';
import { View, Modal, Text, TouchableOpacity, TextInput } from 'react-native';
import styles from '../styles/menu-drawer.styles';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
const { StorageAccessFramework } = FileSystem;

import { removeRecords, getBackupData, storeRecords } from '../utils';

const DrawerMenu = ({visiabele, onClose}) => {
    
    const [selectedImportFile, setSelectedImportFile] = useState('');
    const [selectedExportFile, setSelectedExportFile] = useState('');
    const [selectedWriteFile, setSelectedWriteFile] = useState('');
    const [textToWrite, setTextToWrite] = useState('');

    const restoreFromFile = async () => {
        try {
            const res = await FileSystem.readAsStringAsync(selectedImportFile);
            const data = JSON.parse(res);
            removeRecords();
            storeRecords(data);
            console.log(res);
        } catch (error) {
            alert(error);
        }
    }

    const exportToFile = async () => {
        await StorageAccessFramework.writeAsStringAsync(selectedWriteFile, textToWrite)
        alert('Done')
    }

    const pickDocument = async (setState) => {
        let result = await DocumentPicker.getDocumentAsync({copyToCacheDirectory: true });
        console.log(result.uri);
        setState(result.uri);
    };


    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visiabele}
        >
            <View style={styles.modalView}>
                <TouchableOpacity
                    style={styles.closeButton}
                    onPress={onClose}
                >
                    <Text style={styles.closeButtonText}>x</Text>
                </TouchableOpacity>
                
                <Text style={styles.title}>Menu</Text>

                <TouchableOpacity onPress={() => {}}>
                    <Text style={styles.menuItemLabel}>Pick avatar</Text>
                </TouchableOpacity>
                {/* IMPORTING */}
                <TouchableOpacity onPress={() => pickDocument(setSelectedImportFile)}>
                    <Text style={styles.menuItemLabel}>Restore from file</Text>
                </TouchableOpacity>
                {selectedImportFile && (
                    <TouchableOpacity onPress={restoreFromFile}>
                        <Text style={[styles.menuItemLabel, {color: 'red'}]}>Confirm emport file: ...{selectedImportFile.substr(selectedImportFile.length - 12)} ?</Text>
                    </TouchableOpacity>
                )}

                {/* EXPORTING */}
                <TouchableOpacity onPress={() => pickDocument(setSelectedExportFile)}>
                    <Text style={styles.menuItemLabel}>Export backup file</Text>
                </TouchableOpacity>
                {selectedExportFile && (
                    <TouchableOpacity onPress={exportToFile}>
                        <Text style={[styles.menuItemLabel, {color: 'red'}]}>Confirm export file: ...{selectedExportFile.substr(selectedExportFile.length - 12)} ?</Text>
                    </TouchableOpacity>
                )}

                {/* USE BACKUP DATA */}
                <TouchableOpacity onPress={ getBackupData }>
                    <Text style={styles.menuItemLabel}>Get backup data</Text>
                </TouchableOpacity>


                {/* USE BACKUP DATA */}
                    <Text style={styles.menuItemLabel}> --Write text to file--</Text>
                <TouchableOpacity onPress={() => pickDocument(setSelectedWriteFile)}>
                    <Text style={styles.menuItemLabel}>Select file</Text>
                </TouchableOpacity>
                <TextInput
                    style={{backgroundColor: 'blue',}} 
                    onChangeText={(value) => {setTextToWrite(value)}}
                    value={textToWrite}
                />
                <TouchableOpacity onPress={exportToFile}>
                    <Text style={styles.menuItemLabel}>Confirm</Text>
                </TouchableOpacity>

                {/* CLEAR ALL */}
                <TouchableOpacity onPress={() => { removeRecords() }}>
                    <Text style={styles.menuItemLabel}>Clear data</Text>
                </TouchableOpacity>
            </View>
        </Modal>
    )
}

export default DrawerMenu;