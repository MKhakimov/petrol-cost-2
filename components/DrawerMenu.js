import { useState, useContext } from 'react';
import { View, Modal, Text, TouchableOpacity, Alert } from 'react-native';
import makeStyles from '../styles/menu-drawer.styles';
import { useStyles, useTheme } from '../context/ThemeContext';
import RecordsContext from '../context/RecordsContext';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { removeRecords, storeRecords, exportRecords, restoreFromFile, pickDocument, storeAvatarUri, pickImage } from '../utils';

const THEME_OPTIONS = [
    { mode: 'system', icon: 'phone-portrait-outline' },
    { mode: 'light', icon: 'sunny-outline' },
    { mode: 'dark', icon: 'moon-outline' },
];

const DrawerMenu = ({visiabele, closeModal, updateAvatar}) => {
    const styles = useStyles(makeStyles);
    const { mode, setThemeMode, COLORS, isDark } = useTheme();
    const router = useRouter();

    const [records, setRecords, updateRecords] = useContext(RecordsContext);
    const [selectedImportFile, setSelectedImportFile] = useState(null);

    const restoreData = async () => {
        const restoredData = await restoreFromFile(selectedImportFile.uri);
        setSelectedImportFile(null);
        if (!restoredData) return;
        await storeRecords(restoredData);
        updateRecords();
        closeModal();
        Alert.alert(...getRestoreSummary(restoredData), [{text: 'OK'}]);
    }

    const getRestoreSummary = (data) => {
        const count = data.length;
        const title = `Restored ${count} ${count === 1 ? 'record' : 'records'}`;
        if (!count) return [title, ''];
        const dates = data.map(({date}) => date);
        const first = new Date(Math.min(...dates)).toDateString();
        const last = new Date(Math.max(...dates)).toDateString();
        return [title, first === last ? first : `From ${first} to ${last}`];
    }

    const createBackup = async () => {
        await exportRecords(JSON.stringify(records));
        Alert.alert('Backup file created', '', [{text: 'OK'}]);
    }

    const requestConfirmation = () => {
        Alert.alert(
            'Remove all records?',
            'Make sure the backup has been created. Otherwise, the information will be lost.',
            [{text: 'Confirm', onPress: removeAllRecords }, {text: 'Cancel' }],
            { cancelable: false }
        )
    }

    const removeAllRecords = async () => {
        await removeRecords();
        setRecords([]);
        closeModal();
        Alert.alert('All records removed', '', [{text: 'OK'}]);
    }

    const pickAvatar = async () => {
        const imageUri = await pickImage();
        await storeAvatarUri(imageUri);
        updateAvatar();
        closeModal();
    }
    
    return (
        <Modal key={isDark ? 'dark' : 'light'} animationType="fade" transparent={true} visible={visiabele} statusBarTranslucent>
            <View style={styles.modalView}>
                <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
                    <Text style={styles.closeButtonText}>x</Text>
                </TouchableOpacity>
                
                <Text style={styles.title}>Menu</Text>

                <TouchableOpacity onPress={() => {router.push(`/month-history`); closeModal();}}>
                    <Text style={styles.menuItemLabel}>History by month</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={pickAvatar}>
                    <Text style={styles.menuItemLabel}>Pick avatar</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => pickDocument(setSelectedImportFile)}>
                    <Text style={styles.menuItemLabel}>Restore from file</Text>
                </TouchableOpacity>
                {selectedImportFile && (
                    <TouchableOpacity onPress={restoreData}>
                        <Text 
                            style={[styles.menuItemLabel, {color: 'red'}]}
                            numberOfLines={1}
                            ellipsizeMode="middle"
                        >
                            Confirm file: {selectedImportFile.name}
                        </Text>
                    </TouchableOpacity>
                )}

                <TouchableOpacity onPress={createBackup}>
                    <Text style={styles.menuItemLabel}>Create backup file</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={ requestConfirmation }>
                    <Text style={styles.menuItemLabel}>Clear data</Text>
                </TouchableOpacity>

                <View style={styles.themeSwitch}>
                    {THEME_OPTIONS.map((option) => (
                        <TouchableOpacity
                            key={option.mode}
                            style={[styles.themeButton, mode === option.mode && styles.themeButtonActive]}
                            onPress={() => setThemeMode(option.mode)}
                        >
                            <Ionicons
                                name={option.icon}
                                size={22}
                                color={mode === option.mode ? COLORS.onAccent : COLORS.gray}
                            />
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </Modal>
    )
}

export default DrawerMenu;