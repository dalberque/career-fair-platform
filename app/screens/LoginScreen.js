import React from 'react';

import { 
    StyleSheet,
    Image
 } from 'react-native';

import * as Yup from 'yup';

import { AppForm, AppFormField, SubmitButton } from '../components/form'
import Screen from './Screen';


const validationSchema = Yup.object().shape({
    email: Yup.string().required().email().label("Email"),
    password: Yup.string().required().min(4).label("Password")
})

function LoginScreen(props) {
    return (
        <Screen>
            <Image 
                source={require('../assets/logo2.png')} 
                style={styles.logo}
            />
            <AppForm
                initialValues={{ email:'', password:'' }}
                validationSchema={validationSchema}
                onSubmit={values => console.log(values)}  // function that sends the form values to the backend
            >
                <AppFormField
                    icon="email"
                    placeholder="Email"
                    autoCapitalize="none"
                    name="email"
                    autoCorrect={false}
                    keyboardType="email-address"
                />
                <AppFormField
                    icon="lock"
                    placeholder="Password"
                    autoCapitalize="none"
                    autoCorrect={false}
                    name="password"
                    textContentType="password"
                    secureTextEntry
                />
                <SubmitButton title="login" />
            </AppForm>

        </Screen>
    );
}

const styles = StyleSheet.create({
    logo: {
        height: 80,
        width: "100%",
        alignSelf: "center",
        marginTop: 50,
        marginBottom: 20
    }
})
export default LoginScreen;