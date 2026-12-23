import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme, StatusBar } from 'react-native';
import { LIGHT_COLORS, DARK_COLORS } from '../constants';
import { getThemeMode, storeThemeMode } from '../utils';

const THEME_MODES = ['system', 'light', 'dark'];

const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
    const systemScheme = useColorScheme();
    const [mode, setMode] = useState(null);

    useEffect(() => {
        getThemeMode().then((saved) => setMode(THEME_MODES.includes(saved) ? saved : 'system'));
    }, []);

    const value = useMemo(() => {
        const isDark = (mode === 'system' ? systemScheme : mode) === 'dark';
        const setThemeMode = (next) => {
            const nextIsDark = (next === 'system' ? systemScheme : next) === 'dark';
            StatusBar.setBarStyle(nextIsDark ? 'light-content' : 'dark-content');
            setMode(next);
            storeThemeMode(next);
        };
        return { mode, isDark, COLORS: isDark ? DARK_COLORS : LIGHT_COLORS, setThemeMode };
    }, [mode, systemScheme]);

    if (!mode) return null;

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

const useTheme = () => useContext(ThemeContext);

const useStyles = (makeStyles) => {
    const { COLORS } = useTheme();
    return useMemo(() => makeStyles(COLORS), [makeStyles, COLORS]);
}

export { ThemeProvider, useTheme, useStyles };
