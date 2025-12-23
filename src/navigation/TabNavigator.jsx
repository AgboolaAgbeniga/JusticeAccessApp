import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';
import DashboardScreen from '../screens/DashboardScreen';
import SavedScreen from '../screens/SavedScreen';
import AlertsScreen from '../screens/AlertsScreen';
import { View } from 'react-native';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#fff',
                    borderTopColor: '#e5e7eb',
                    height: 80,
                    paddingBottom: 24,
                    paddingTop: 8,
                },
                tabBarActiveTintColor: '#135bec',
                tabBarInactiveTintColor: '#64748b',
                tabBarLabelStyle: {
                    fontSize: 10,
                    fontWeight: '500',
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={DashboardScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <MaterialIcons name="home" size={24} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Saved"
                component={SavedScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <MaterialIcons name="bookmark" size={24} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Alerts"
                component={AlertsScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <View>
                            <MaterialIcons name="notifications" size={24} color={color} />
                            <View className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500 ring-1 ring-white" />
                        </View>
                    ),
                }}
            />
        </Tab.Navigator>
    );
}
