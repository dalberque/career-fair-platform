import React from 'react';
import { 
    View,
    StyleSheet,
    ImageBackground,
 } from 'react-native';

import colors from '../config/colors';
import AppButton from '../components/AppButton';
import WelcomeScreenOverlay from '../components/WelcomeScreenOverlay';

const backgroundImage = require('../components/assets/HomeScreen.jpg');

function WelcomeScreen(props) {
    return (
        <>
            <WelcomeScreenOverlay />
            <ImageBackground 
                source={backgroundImage}
                blurRadius={2}
                style={styles.background}
            >
                <View style={styles.buttonContainer} >
                    <AppButton title="login" color='secondary' onPress={() => console.log("logginTapped")}/>
                    <AppButton title="register" onPress={() => console.log("registerTapped") } />
                </View>
            </ImageBackground>
        </>
        
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        justifyContent: "flex-end",
        padding: 15,
    },
    logginButton: {
        backgroundColor: colors.secondary,
        width: "100%",
        height: 70,
    },
    registerButton: {
        backgroundColor: colors.primary,
        width: "100%",
        height: 70,
    }
})
    

export default WelcomeScreen;