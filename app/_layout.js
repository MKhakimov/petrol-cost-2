import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import RecordsContext from '../context/RecordsContext'
import { getRecords } from '../utils';
import { ThemeProvider, useTheme } from '../context/ThemeContext';


SplashScreen.preventAutoHideAsync();

const ThemedStack = ({ onLayout }) => {
    const { COLORS, isDark } = useTheme();
    return (
        <>
            <StatusBar style={isDark ? 'light' : 'dark'} backgroundColor={COLORS.lightWhite} />
            <Stack
                onLayout={onLayout}
                screenOptions={isDark ? {
                    headerStyle: { backgroundColor: COLORS.lightWhite },
                    headerTintColor: COLORS.primary,
                    contentStyle: { backgroundColor: COLORS.lightWhite },
                } : undefined}
            />
        </>
    );
}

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
        <ThemeProvider>
            <RecordsContext.Provider value={[records, setRecords, updateRecords]}>
                <ThemedStack onLayout={onLayoutRootView} />
            </RecordsContext.Provider>
        </ThemeProvider>
    );
}

export default Layout;