import { useEffect, useState } from 'react';
import { View, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { Stack } from 'expo-router';

import { COLORS, icons, images, SIZES } from '../constants';
import { ScreenHeaderBtn, History, DrawerMenu } from '../components';
import { getAvatarUri } from '../utils';

const Home = () => {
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
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
            <Stack.Screen
                options={{
                    headerStyle: { backgroundColor: COLORS.lightWhite },
                    headerShadowVisible: false,
                    headerLeft: () => (
                        <ScreenHeaderBtn handlePress={() => {setModalVisible(true)}} iconUrl={icons.menu} dimension="60%"/>
                    ),
                    headerRight: () => (
                        <ScreenHeaderBtn iconUrl={avatar} dimension="100%"/>
                    ),
                    headerTitle: "PetrolCost 2",
                    headerTitleAlign: "center"
                }}
            />
            <DrawerMenu visiabele={modalVisible} closeModal={() => setModalVisible(false)} updateAvatar={updateAvatar}/>
            <ScrollView showsVerticalScrollIndicator={true}>
                <View style={{ flex: 1, padding: SIZES.medium }}>
                    <History/>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default Home;