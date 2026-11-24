import React from 'react';

import { 
    View,
    StyleSheet
 } from 'react-native';

import colors from '../config/colors';
import AppCard from './AppCard';
function JobCard({children, style}) {
    return (
        <AppCard style={[styles.container, style]}>
            <View style={styles.decoration} />
            {children}
        </AppCard>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 10,
        borderRadius: 25,
        backgroundColor: colors.deepBlue,
        height: 200,
        width: "100%",
        marginTop: 0,
        overflow: 'hidden',
    },
    decoration: {
        position: 'absolute',
        top: -40,
        right: -40,
        width: 160,
        height: 160,
        borderRadius: 80,
        backgroundColor: 'rgba(255,255,255,0.08)',
    }
})
export default JobCard;