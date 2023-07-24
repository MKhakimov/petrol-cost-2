import { useState } from 'react';
import { View, Modal, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/menu-drawer.styles';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';

const DrawerMenu = ({visiabele, onClose}) => {
    
    const [selectedFile, setSelectedFile] = useState('');

    const restoreSelectedFile = async () => {
        try {
            const res = await FileSystem.readAsStringAsync(selectedFile);
            const data = JSON.parse(res);
            console.log(res);
        } catch (error) {
            alert(error);
        }

    }
    const pickDocument = async () => {
        let result = await DocumentPicker.getDocumentAsync({copyToCacheDirectory: true });
        console.log(result.uri);
        setSelectedFile(result.uri)   
    };

    const [modalVisible, setModalVisible] = useState(true);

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
                {/* <DocumentPicker /> */}

                {/* <Text> Downloads Folder: {downloadsFolder}</Text>
      <Text>Documents folder: {documentsFolder}</Text>
      <Text>External storage: {externalDirectory}</Text> */}


                <TouchableOpacity onPress={pickDocument}>
                    <Text style={styles.menuItemLabel}>Pick avatar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={pickDocument}>
                    <Text style={styles.menuItemLabel}>Restore from file</Text>
                </TouchableOpacity>
                {selectedFile && (
                    <TouchableOpacity onPress={restoreSelectedFile}>
                        <Text style={[styles.menuItemLabel, {color: 'red'}]}>Confirm file {selectedFile}</Text>
                    </TouchableOpacity>
                )}
                <TouchableOpacity onPress={() => {}}>
                    <Text style={styles.menuItemLabel}>Export backup file</Text>
                </TouchableOpacity>
            </View>
        </Modal>
    )
}

export default DrawerMenu;