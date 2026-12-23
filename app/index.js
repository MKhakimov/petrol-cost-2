import { useEffect, useState, useContext } from 'react';
import { View, ScrollView, SafeAreaView, Text } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { icons, images, SIZES } from '../constants';
import { ScreenHeaderBtn, History, DrawerMenu, GasStationButton } from '../components';
import { getAvatarUri } from '../utils';
import makeStyles from '../styles/home-screen.styles';
import { useStyles, useTheme } from '../context/ThemeContext';
import { calculateCost } from '../utils';
import RecordsContext from '../context/RecordsContext';

const Home = () => {
    const styles = useStyles(makeStyles);
    const { COLORS, isDark } = useTheme();
    const router = useRouter();
    const [monthCost, setMonthCost] = useState(0);
    const [records] = useContext(RecordsContext);
    useEffect(() => {
        records 
        ? setMonthCost(calculateCost(records))
        : setMonthCost(0)
    }, [records]);


    const [modalVisible, setModalVisible] = useState(false);
    const [avatar, setAvatar] = useState(images.profile);
    const updateAvatar = async () => {
        const avatarUri = await getAvatarUri();
        if (avatarUri) setAvatar(avatarUri);
    }
    useEffect(() => {
        updateAvatar();
    }, [])


    return (
        <SafeAreaView style={styles.container}>
            <Stack.Screen
                options={{
                    headerStyle: { backgroundColor: COLORS.lightWhite },
                    headerShadowVisible: false,
                    headerLeft: () => (
                        <ScreenHeaderBtn handlePress={() => {setModalVisible(true)}} iconUrl={icons.menu} dimension="60%" tintColor={isDark ? COLORS.primary : undefined}/>
                    ),
                    headerRight: () => (
                        <ScreenHeaderBtn iconUrl={avatar} dimension="100%"/>
                    ),
                    headerTitle: "PetrolCost 2",
                    headerTitleAlign: "center"
                }}
            />
            <DrawerMenu visiabele={modalVisible} closeModal={() => setModalVisible(false)} updateAvatar={updateAvatar}/>
            
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>
                        Last month spent {monthCost} sum
                    </Text>
                </View>
            </View>
            <ScrollView showsVerticalScrollIndicator={true}>
                <View style={{ flex: 1, padding: SIZES.medium }}>
                    <History/>
                </View>
            </ScrollView>
            <GasStationButton onPush={() => router.push(`/gas-station`)}/>
        </SafeAreaView>
    )
}

export default Home;