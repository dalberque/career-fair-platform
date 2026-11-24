import React from 'react';
import { 
    View,
    StyleSheet,
} from 'react-native';

import constants from 'expo-constants';

import colors from '../config/colors';

function Screen({children}) {
    return (
<View style={styles.container}>
        {children}
</View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingTop: constants.statusBarHeight,
        flex: 1,
        backgroundColor: colors.background,
        padding: 10,
    }
})
export default Screen;