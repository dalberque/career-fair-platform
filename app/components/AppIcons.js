import React from 'react';

import {
    Text,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';


import colors from '../config/colors';

function AppIcons({name, title, onPress, color="white"}) {
    return (
        <TouchableOpacity onPress={onPress} >
            <View style={styles.iconContainer} >
                <MaterialCommunityIcons
                    name={name}
                    size={35}
                    style={[styles.appIcons, {color: colors[color]}]}
                />
                <Text style={styles.iconText} > {title} </Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    iconText: {
        color: colors.white,
        fontSize: 12,
        textAlign: "center",
        fontWeight: "bold",
    },
    iconContainer: {
        justifyContent: "center",
        alignItems: "center",
    },
    appIcons: {
        color: colors.white,
    }
})

export default AppIcons;