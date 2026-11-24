import React from 'react';

import { 
    StyleSheet,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { ICONS } from '../config/iconRegistry';

function AppIcon({ icon, ...props }) {
    return (
        <MaterialCommunityIcons name={ICONS[icon]} {...props} />
    );
}

export default AppIcon;