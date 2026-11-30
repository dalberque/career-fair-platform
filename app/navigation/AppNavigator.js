import React from 'react';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"

import AccountsScreen from '../screens/AccountsScreen';
import JobScreens from '../screens/JobScreens';

const Tab = createBottomTabNavigator();

const AppNavigator = () => (
    <Tab.Navigator>
        <Tab.Screen name='Feeds' component={JobScreens}/>
        <Tab.Screen name='Account' component={AccountsScreen}/>
    </Tab.Navigator>
);

export default AppNavigator;