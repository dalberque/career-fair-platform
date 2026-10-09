import React from 'react';
import {
    View,
    StyleSheet,
} from 'react-native';

import colors from '../config/colors';
import AppIcons from './AppIcons';

function MenuBar(props) {
    return (
        <View style={styles.menuBar} >
            <AppIcons name="briefcase-search" title="Jobs" onPress={() => console.log("job search icon selected")}/>
            <AppIcons name="warehouse" title="companies" onPress={() => console.log("companies icon selected")} />
            <AppIcons name="timetable" title="schedule" onPress={() => console.log("schedule icon selected")} />
            <AppIcons name="account" title="my pass" onPress={() => console.log("mypass icon selected")} />
        </View>
    );
}

const styles = StyleSheet.create({  
    menuBar: {
        backgroundColor: colors.secondary,
        height: 100,
        width: "100%",
        borderTopRightRadius: 50,
        borderTopLeftRadius: 50,
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: "center",
    },
})

export default MenuBar;