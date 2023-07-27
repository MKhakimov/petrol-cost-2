import { Stack } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import RecordsContext from '../context/RecordsContext'
import { getRecords } from '../utils';


SplashScreen.preventAutoHideAsync();

const Layout = () => {
    const [records, setRecords] = useState(null);
    useEffect(() => { updateRecords() }, [])
    const updateRecords = () => {
        getRecords().then(data => setRecords(data)) 
    }

    const [fontsLoaded] = useFonts({
        DMBold: require('../assets/fonts/DMSans-Bold.ttf'),
        DMMedium: require('../assets/fonts/DMSans-Medium.ttf'),
        DMRegular: require('../assets/fonts/DMSans-Regular.ttf'),
    })

    const onLayoutRootView = useCallback(async () => {
        if(fontsLoaded) {
            await SplashScreen.hideAsync();
        }
    }, [fontsLoaded])

    if (!fontsLoaded) return null;

    return (
        <RecordsContext.Provider value={[records, setRecords, updateRecords]}>
            <Stack onLayout={onLayoutRootView} />
        </RecordsContext.Provider>
    );
}

export default Layout;