import React from 'react';
import { 
    View, 
    Image, 
    StyleSheet, 
    Text,
    useWindowDimensions,
    TouchableWithoutFeedback 
} from 'react-native';

import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import colors from '../config/colors';
import AppCard from '../components/AppCard';

const RADIUS = 32;

function WelcomeScreen({ navigation }) {
  const { height } = useWindowDimensions();

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/welcome.jpg')}
        style={{ width: '100%', height: height * 0.5 }}
        resizeMode="cover"
        blurRadius={5}
      />
    <AppCard style={styles.card}>
        <AppText style={styles.text}> Find Your next </AppText>
        <AppText  style={styles.text}> Opportunity </AppText>
        <AppButton title="Login" color="blue" onPress={()=> navigation.navigate('Login')} />
        <AppText> Do not have an account? </AppText>
        <AppButton title="register"  onPress={()=> navigation.navigate('Register')} />
    </AppCard>
    <View style={styles.logoContainer} >
        <Image style={styles.logo} source={require('../assets/logo2.png')} />
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
  },
  container: { 
    flex: 1, 
    backgroundColor: colors.background 
},
  logoContainer: {
    position: 'absolute',
    top: 70,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  logo: {
    width: 300,
    height: 70,
  },
  text: {
    color: colors.primary,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },

});

export default WelcomeScreen;