import React from 'react';

import { 
    StyleSheet,
    Image
 } from 'react-native';

import { Formik } from 'formik';
import * as Yup from 'yup';

import AppButton from '../components/AppButton';
import AppTextInput from '../components/AppTextInput';
import ErrorMessage from '../components/ErrorMessage';


const validationSchema = Yup.object().shape({
    email: Yup.string().required().email().label("Email"),
    password: Yup.string().required().min(4).label("Password")
})

function LoginScreen(props) {
    return (
        <>
            <Image 
                source={require('../assets/logo2.png')} 
                style={styles.logo}
            />
            <Formik
                initialValues={{ email:'', password:'' }}
                validationSchema={validationSchema}
                onSubmit={values => console.log(values)}  // function that sends the form values to the backend
            >
                {({ handleChange, handleSubmit, errors, setFieldTouched, touched }) => 
                    (
                        <>
                            <AppTextInput 
                                icon="email"
                                placeholder="Email"
                                autoCapitalize="none"
                                autoCorrect={false}
                                keyboardType="email-address"
                                onChangeText={handleChange("email")}
                                onBlur={() => setFieldTouched("email")}
                            />
                            <ErrorMessage error={errors.email} visible={touched.email}/>
                            <AppTextInput
                                icon="lock"
                                placeholder="Password"
                                autoCapitalize="none"
                                autoCorrect={false}
                                textContentType="password"
                                onChangeText={handleChange("password")}
                                secureTextEntry
                            />
                            <ErrorMessage error={errors.password} visible={touched.password}/>
                            <AppButton
                                title="login"
                                onPress={handleSubmit}
                            />
                        </>
                    )
                }
            </Formik>

        </>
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