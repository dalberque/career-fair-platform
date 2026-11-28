import React from 'react';
import { Formik } from 'formik';

function AppForm({ initialValues, validationSchema, onSubmit, children }) {
    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}  // function that sends the form values to the backend
        >
            {() => (
                <>
                    {children}
                </>
            )}
        </Formik>
    );
}

export default AppForm;