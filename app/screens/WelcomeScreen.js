import React from 'react';

import { 
    ImageBackground,
    Image,
    View,
    StyleSheet,
 } from 'react-native';

import colors from '../config/colors'
import AppButton from '../components/AppButton';

const logo = require('../assets/logo.png')
const backgroundImage = require('../assets/welcomeScreen.png');
function WelcomeScreen(props) {
    return (
        <ImageBackground
            style={styles.image}
            blurRadius={2}
            source={backgroundImage}
        >
            <Image style={styles.logo} source={logo} />
            <View style={styles.buttonsContainer} >
                <AppButton title={"login"} />
                <AppButton title={"register"} color='primary' />                               
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    buttonsContainer: {
        padding: 20,
        width: "100%",
    },
    image: {
        flex: 1,
        justifyContent: "flex-end",
        alignItems: "center"
    },
    logo: {
        borderRadius: 100,
        height: 400,
        width: 400,
        position: "absolute",
        top: 80,
    }
})

export default WelcomeScreen;