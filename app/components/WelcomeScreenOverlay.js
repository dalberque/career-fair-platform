import React from 'react';

import { 
    View,
    StyleSheet,
 } from 'react-native';

import colors from '../config/colors';

function WelcomeScreenOverlay(props) {
    return (
        <View
            style={styles.overlay}
        >
        </View>
    );
}

const styles = StyleSheet.create({
    overlay: {
        backgroundColor: colors.primary,
        width: "100%",
        height: "100%",
        position: "absolute",
        flex: 1,
    }
})

export default WelcomeScreenOverlay;