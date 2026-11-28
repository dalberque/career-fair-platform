import React from 'react';
import * as Yup from 'yup';

import { AppForm, AppFormField, SubmitButton, ErrorMessage } from '../components/form'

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
            onSubmit={() => console.log(name, email, phone, password)}
        >

        </AppForm>
    );
}

export default RegisterScreen;