import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';

import { Alert } from 'react-native';

const deductMSDays = (date, days) =>  {
    let ms = days * 86400000;
    return date - ms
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

const roundTo2 = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

const recalculateConsumption = (records) => {
    let baseOdometer = null;
    let liters = 0;
    return [...records]
        .sort((a, b) => a.date - b.date)
        .map((record) => {
            liters += +record.liters;
            if (!record.isFull) return { ...record, consumption: 0 };
            const distance = +record.odometer - baseOdometer;
            const consumption = baseOdometer !== null && distance > 0
                ? roundTo2(100 * liters / distance)
                : 0;
            baseOdometer = +record.odometer;
            liters = 0;
            return { ...record, consumption };
        })
        .reverse();
}

const validateOdometer = (records, date, odometer) => {
    const value = +odometer;
    if (!Number.isFinite(value) || value <= 0) return 'Invalid odometer value';
    const older = records
        .filter((record) => record.date < date)
        .sort((a, b) => b.date - a.date)[0];
    const newer = records
        .filter((record) => record.date > date)
        .sort((a, b) => a.date - b.date)[0];
    if (older && value <= +older.odometer) return `Odometer must be greater than ${older.odometer} km`;
    if (newer && value >= +newer.odometer) return `Odometer must be less than ${newer.odometer} km`;
    return null;
}

const onlyDigits = (value) => value.replace(/\D/g, '');

const onlyDecimal = (value) => {
    const [integer, ...fraction] = value.replace(/,/g, '.').replace(/[^\d.]/g, '').split('.');
    return fraction.length ? `${integer}.${fraction.join('')}` : integer;
}

const validateLiters = (liters) => +liters > 0 ? null : 'Liters must be greater than 0';

const splitFuelType = (value) => {
    const [, grade, suffix] = String(value).match(/^(\d+)(.*)$/) || [null, value, ''];
    return { grade, suffix };
}

const exportRecords = async (content) => {
    const permissions = await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();
    if (permissions.granted) {
        let uri = FileSystem.cacheDirectory + "backup.txt";
        await FileSystem.writeAsStringAsync(uri, content, { encoding: FileSystem.EncodingType.UTF8 });
        const base64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
        await FileSystem.StorageAccessFramework.createFileAsync(permissions.directoryUri, 'PetrolCostBackup.txt', 'txt')
        .then(async (uri) => {
            return await FileSystem.writeAsStringAsync(uri, base64, { encoding: FileSystem.EncodingType.Base64 });
        })
        .catch(e => console.log(e));
    }
}

const isSAFUri = (uri) => uri.startsWith('content://com.android.externalstorage');

const readPickedFile = async (uri) => {
    if (isSAFUri(uri)) return FileSystem.readAsStringAsync(uri);
    const tempUri = FileSystem.cacheDirectory + 'restore.txt';
    try {
        await FileSystem.copyAsync({ from: uri, to: tempUri });
        return await FileSystem.readAsStringAsync(tempUri);
    } finally {
        await FileSystem.deleteAsync(tempUri, { idempotent: true });
    }
}

const restoreFromFile = async (selectedImportFile) => {
    try {
        const res = await readPickedFile(selectedImportFile);
        const data = JSON.parse(res);
        if (!Array.isArray(data)) throw new Error('Invalid backup file');
        return data;
    } catch (error) {
        alert(error);
        return null;
    }
}

const pickDocument = async (setState) => {
    let result = await DocumentPicker.getDocumentAsync({copyToCacheDirectory: false });
    if (result.type !== 'success') return;
    setState({ uri: result.uri, name: result.name });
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

const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        quality: 1,
    });
    if (result.canceled) return;
    return result.assets[0].uri;
};


const storeAvatarUri = async (uri) => {
    try {
        await AsyncStorage.setItem('@PCAvatar', uri);
    } catch (e) {
        alert(e)
    }
}

const getThemeMode = async () => {
    try {
        return await AsyncStorage.getItem('@PCTheme');
    } catch(e) {
        return null;
    }
}

const storeThemeMode = async (mode) => {
    try {
        await AsyncStorage.setItem('@PCTheme', mode);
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
    recalculateConsumption,
    validateOdometer,
    splitFuelType,
    onlyDigits,
    onlyDecimal,
    validateLiters,
    storeRecords,
    removeRecords,
    exportRecords,
    restoreFromFile,
    pickDocument,
    asyncAlert,
    pickImage,
    getAvatarUri,
    storeAvatarUri,
    getThemeMode,
    storeThemeMode
}