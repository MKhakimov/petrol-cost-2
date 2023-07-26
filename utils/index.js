import AsyncStorage from '@react-native-async-storage/async-storage';
import backupData from '../backupData';
import * as FileSystem from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';

import { Alert } from 'react-native';

const deductMSDays = (date, days) =>  {
    let ms = days * 86400000;
    return date - ms
}

const getBackupData = async () => {
    await AsyncStorage.setItem('@refueling', JSON.stringify(backupData)); 
    jsonValue = await AsyncStorage.getItem('@refueling');
    alert('backup data restored')
}

const getRecords = async () => {
    try {
        let jsonValue = await AsyncStorage.getItem('@refueling');
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch(e) {
        alert(e);
    }
}

const storeRecords = async (value) => {
    try {
        const jsonValue = JSON.stringify(value);
        await AsyncStorage.setItem('@refueling', jsonValue);
    } catch (e) {
        alert(e)
    }
}

const removeRecords = async () => {
    try {
        await AsyncStorage.removeItem('@refueling');
    } catch (e) {
        alert(e)
    }
}

const calculateCost = (records) => {
    const lastMonthDate = deductMSDays(Date.now(), 30);
    return records.reduce((accumulator, {cost, date}) => {
        if (date > lastMonthDate) return accumulator + (+cost);
        return accumulator
    }, 0);
}

const exportRecords = async (content) => {
    const permissions = await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();
    if (permissions.granted) {
        let uri = FileSystem.cacheDirectory + "backup.txt";
        await FileSystem.writeAsStringAsync(uri, content, { encoding: FileSystem.EncodingType.UTF8 });
        const base64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
        await FileSystem.StorageAccessFramework.createFileAsync(permissions.directoryUri, 'PetrolCostBackup.txt', 'txt')
        .then(async (uri) => {
            await FileSystem.writeAsStringAsync(uri, base64, { encoding: FileSystem.EncodingType.Base64 });
            alert('Done');
        })
        .catch(e => console.log(e));
    }
}

const restoreFromFile = async (selectedImportFile) => {
    try {
        const res = await FileSystem.readAsStringAsync(selectedImportFile);
        alert('Done');
        return JSON.parse(res);
    } catch (error) {
        alert(error);
    }
}

const pickDocument = async (setState) => {
    let result = await DocumentPicker.getDocumentAsync({copyToCacheDirectory: true });
    setState(result.uri);
};

const asyncAlert = () => {
    return new Promise(resolve => {
        Alert.alert(
            'Remove',
            'Sure?',
            [
                {text: 'YES', onPress: () => resolve(true) },
                {text: 'NO', onPress: () => resolve(false) }
            ],
            { cancelable: false }
        )
    })
};

const pickImage = async (setImage) => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
    storeAvatarUri(result.assets[0].uri)
};


const storeAvatarUri = async (uri) => {
    try {
        await AsyncStorage.setItem('@PCAvatar', uri);
    } catch (e) {
        alert(e)
    }
}

const getAvatarUri = async () => {
    try {
        let uri = await AsyncStorage.getItem('@PCAvatar');
        return uri || '';
    } catch(e) {
        alert(e);
    }
}

export { 
    getRecords,
    calculateCost,
    storeRecords,
    removeRecords,
    exportRecords,
    restoreFromFile,
    pickDocument,
    asyncAlert,
    pickImage,
    getAvatarUri,
    storeAvatarUri
}