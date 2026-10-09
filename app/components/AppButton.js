import React from 'react';

import { 
    StyleSheet,
    TouchableOpacity,
 } from 'react-native';

import AppText from './AppText';
import colors from '../config/colors';

function AppButton({title, onPress, color="primary"}) {
    return (
        <TouchableOpacity onPress={onPress} style={[styles.button, {backgroundColor: colors[color]}]}>
            <AppText> {title} </AppText>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        width: "100%",
        height: 70,
        backgroundColor: colors.primary,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 50,
        marginVertical: 10,
    }
})

export default AppButton;