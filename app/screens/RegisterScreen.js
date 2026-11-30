import React from 'react';
import * as Yup from 'yup';

import { AppForm, AppFormField, SubmitButton, ErrorMessage } from '../components/form'

import Screen from './Screen';

const validationSchema = Yup.object().shape(
    {
        name: Yup.string().required().label("username"),
        email: Yup.string().required().email().label("Email"),
        phone: Yup.string().required().label("phone"),
        password: Yup.string().required().min(4).label("Password")
    }
)
function RegisterScreen(props) {
    return (
        <Screen>
            <AppForm
                initialValues={
                    {
                        name: "name", 
                        email: "email", 
                        phone:"phone", 
                        password: "password"
                    }
                }
                validationSchema={validationSchema}
                onSubmit={values => console.log(values)}
            >
                <AppFormField
                    icon="account-outline"
                    placeholder="username"
                    autoCapitalize="none"
                    name="name"
                    autoCorrect={false}
                />
                <AppFormField
                    icon="email-outline"
                    placeholder="email"
                    autoCapitalize="none"
                    name="email"
                    autoCorrect={false}
                    keyboardType="email-address"
                />
                <AppFormField
                    icon="phone-outline"
                    placeholder="phone"
                    autoCapitalize="none"
                    name="phone"
                    autoCorrect={false}
                />
                <AppFormField
                    icon="lock-outline"
                    placeholder="password"
                    autoCapitalize="none"
                    name="password"
                    autoCorrect={false}
                    textContentType="password"
                    secureTextEntry
                />
                <SubmitButton title="register" />
            </AppForm>
        </Screen>
    );
}

export default RegisterScreen;