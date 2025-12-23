import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SavedScreen() {
    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark items-center justify-center">
            <Text className="text-xl font-bold text-slate-900 dark:text-white">Saved Guides</Text>
        </SafeAreaView>
    );
}
