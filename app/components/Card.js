import React from 'react';
import {
    View,
    StyleSheet,
} from 'react-native';

import colors from '../config/colors';
import Profile from './Profile';

function Card(props) {
    return (
        <View style={styles.card} >
            {props.children}
            <Profile />
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        width: "100%",
        height: 100,
        backgroundColor: colors.primary,
        borderRadius: 15,
        marginBottom: 20,
        overflow: "hidden",
        color: colors.secondary,
        marginTop: 50,
        justifyContent: "space-between",
        alignItems: "center",
        flexDirection: "row",
    }
});


export default Card;