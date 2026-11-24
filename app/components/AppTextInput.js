import React from 'react';

import { 
    View,
    StyleSheet,
    TextInput,
 } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import defaultStyles from '../config/styles';

function AppTextInput({ icon, ...otherProps }) {
    return (
        <View style={styles.container}>
            {icon && <MaterialCommunityIcons 
                name={icon} 
                size={20} 
                color={defaultStyles.colors.medium}
            />}
            <TextInput
                style={defaultStyles.text}
                {...otherProps}
                
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: defaultStyles.colors.light,
        borderRadius: 25,
        padding: 15,
        marginVertical: 10,
        flexDirection: "row",
        alignItems: "center"
    },
    
})
export default AppTextInput;