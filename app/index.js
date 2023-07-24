import { useState } from 'react';
import { View, ScrollView, SafeAreaView } from 'react-native';
import { Stack } from 'expo-router';

import { COLORS, icons, images, SIZES } from '../constants';
import { ScreenHeaderBtn, History, DrawerMenu } from '../components';

const Home = () => {
    const [modalVisible, setModalVisible] = useState(false);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
            <Stack.Screen
                options={{
                    headerStyle: { backgroundColor: COLORS.lightWhite },
                    headerShadowVisible: false,
                    headerLeft: () => (
                        <ScreenHeaderBtn handlePress={() => {setModalVisible(true)}} iconUrl={icons.menu} dimension="60%"/>
                    ),
                    headerRight: () => (
                        <ScreenHeaderBtn iconUrl={images.profile} dimension="100%"/>
                    ),
                    headerTitle: "PetrolCost 2",
                    headerTitleAlign: "center"
                }}
            />
            <DrawerMenu visiabele={modalVisible} onClose={() => setModalVisible(false)}/>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={{ flex: 1, padding: SIZES.medium }}>
                    <History/>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default Home;