import { useState, useContext } from 'react';
import { View, Modal, Text, TouchableOpacity, Image } from 'react-native';
import styles from '../styles/menu-drawer.styles';
import RecordsContext from '../context/RecordsContext';

import { removeRecords, storeRecords, exportRecords, restoreFromFile, pickDocument, asyncAlert, pickImage } from '../utils';

const DrawerMenu = ({visiabele, onClose}) => {
    const [records, setRecords] = useContext(RecordsContext);
    const [selectedImportFile, setSelectedImportFile] = useState('');
    const [image, setImage] = useState(null);
    
    const restoreData = async () => {
        removeRecords();
        const restoredData = await restoreFromFile(selectedImportFile);
        storeRecords(restoredData);
        setSelectedImportFile('');
    }

    const requestConfirmation = async () => {
        const res = await asyncAlert();
        if (!res) return;
        removeRecords(); 
        setRecords([]);
        alert('Done');
    }

    return (
        <Modal animationType="fade" transparent={true} visible={visiabele}>
            <View style={styles.modalView}>
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                    <Text style={styles.closeButtonText}>x</Text>
                </TouchableOpacity>
                
                <Text style={styles.title}>Menu</Text>

                <TouchableOpacity onPress={() => { pickImage(setImage) }}>
                    <Text style={styles.menuItemLabel}>Pick avatar</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => pickDocument(setSelectedImportFile)}>
                    <Text style={styles.menuItemLabel}>Restore from file</Text>
                </TouchableOpacity>
                {selectedImportFile && (
                    <TouchableOpacity onPress={restoreData}>
                        <Text 
                            style={[styles.menuItemLabel, {color: 'red'}]}
                        >
                            Confirm file: ...{selectedImportFile.substr(selectedImportFile.length - 20)}
                        </Text>
                    </TouchableOpacity>
                )}

                <TouchableOpacity onPress={() => exportRecords(JSON.stringify(records))}>
                    <Text style={styles.menuItemLabel}>Create backup file</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={ requestConfirmation }>
                    <Text style={styles.menuItemLabel}>Clear data</Text>
                </TouchableOpacity>
            </View>
        </Modal>
    )
}

export default DrawerMenu;