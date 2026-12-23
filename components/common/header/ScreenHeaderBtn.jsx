import React from 'react'
import { TouchableOpacity, Image as RNImage } from 'react-native'
import { Image } from 'expo-image'

import styles from './screenheader.style'

const ScreenHeaderBtn = ({ iconUrl, dimension, handlePress, tintColor }) => {
    return (
        <TouchableOpacity style={styles.btnContainer} onPress={handlePress}>
            {tintColor
                ? <RNImage source={iconUrl} resizeMode="cover" style={[styles.btnImg(dimension), { tintColor }]}/>
                : <Image source={iconUrl} contentFit="cover" style={styles.btnImg(dimension)}/>
            }
        </TouchableOpacity>
    )
}

export default ScreenHeaderBtn