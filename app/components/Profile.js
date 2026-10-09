import React from 'react';
import {
    Image,
    StyleSheet,
    View,
} from 'react-native';

import AppIcons from './AppIcons';

const profileImage = require('../components/assets/profile.jpg');

function Profile(props) {
    return (
        <View style={styles.profileContainer} >
            <Image
                source= {profileImage}
                style={styles.profileImage}
            />
            <AppIcons style={styles.bellIcon} name="bell-outline" />
        </View>

    );
}
const styles = StyleSheet.create({
    profileImage: {
        width: 50,
        height: 50,
        borderRadius: 50,
        marginRight: 50,

    },
    profileContainer: {
        flexDirection: "row",
        alignItems: "center",
        width: "100%",
        padding: 20,
    },
    bellIcon: {
        position: "absolute",
        marginTop: 10,
        right: 20,
    }

})
export default Profile;