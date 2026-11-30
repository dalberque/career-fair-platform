import React from 'react';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"

import AccountsScreen from '../screens/AccountsScreen';
import JobScreens from '../screens/JobScreens';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

const AppNavigator = () => (
    <Tab.Navigator>
        <Tab.Screen 
            name='Feeds' 
            component={JobScreens}
            options={{ 
                tabBarIcon: ({ color, size }) => <MaterialCommunityIcons 
                    name='home' 
                    size={size}
                    color={color}
                />
             }}
            />

        <Tab.Screen 
            name='Companies' 
            component={JobScreens}
            options={{ 
                tabBarIcon: ({ color, size }) => <MaterialCommunityIcons 
                    name='briefcase' 
                    size={size}
                    color={color}
                />
             }}
            />

        <Tab.Screen 
            name='Schedule' 
            component={JobScreens}
            options={{ 
                tabBarIcon: ({ color, size }) => <MaterialCommunityIcons 
                    name='calendar' 
                    size={size}
                    color={color}
                />
             }}
            />

        <Tab.Screen 
        name='Account' 
        component={AccountsScreen}
        options={{ 
                tabBarIcon: ({ color, size }) => <MaterialCommunityIcons 
                    name='account' 
                    size={size}
                    color={color}
                />
             }}
        />
    </Tab.Navigator>
);

export default AppNavigator;