import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';

import RegisterScreen from '../screens/RegisterScreen';
import TabNavigator from './TabNavigator';
import ChatScreen from '../screens/ChatScreen';
import LawyerSearchScreen from '../screens/LawyerSearchScreen';
import LegalGuideScreen from '../screens/LegalGuideScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Welcome"
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: 'transparent' }
                }}
            >
                <Stack.Screen name="Welcome" component={WelcomeScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Register" component={RegisterScreen} />
                <Stack.Screen name="Dashboard" component={TabNavigator} />
                <Stack.Screen name="Chat" component={ChatScreen} />
                <Stack.Screen name="LawyerSearch" component={LawyerSearchScreen} />
                <Stack.Screen name="LegalGuide" component={LegalGuideScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
