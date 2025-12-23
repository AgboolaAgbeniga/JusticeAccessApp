import React from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function LegalGuideScreen() {
    const navigation = useNavigation();

    const categories = [
        { title: "Police & Arrest", subtitle: "Rights during stops, bail & warrants", icon: "security" },
        { title: "Housing", subtitle: "Rent, eviction, repairs & leases", icon: "home" },
        { title: "Employment", subtitle: "Wages, discrimination & firing", icon: "work" },
        { title: "Family", subtitle: "Divorce, custody & support", icon: "family-restroom" },
        { title: "Business", subtitle: "LLCs, contracts & disputes", icon: "business" },
        { title: "Consumer", subtitle: "Refunds, fraud & debt", icon: "shopping-bag" },
    ];

    return (
        <SafeAreaView className="flex-1 bg-neutral-50 dark:bg-neutral-900" edges={['top', 'left', 'right']}>
            {/* Top Bar */}
            <View className="flex-row items-center justify-between px-6 py-4 bg-neutral-50/95 dark:bg-neutral-900/95 backdrop-blur-md sticky top-0 z-30">
                <TouchableOpacity
                    className="size-10 items-center justify-center -ml-2"
                    onPress={() => navigation.goBack()}
                >
                    <MaterialIcons name="arrow-back" size={26} color="#0B1220" />
                </TouchableOpacity>
                <View className="size-8 rounded-full bg-slate-900 dark:bg-white items-center justify-center">
                    <Text className="text-white dark:text-slate-900 text-xs font-medium">AI</Text>
                </View>
            </View>

            <ScrollView className="flex-1 px-6 pt-2 pb-8" contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
                <View className="pb-8">
                    <Text className="text-[28px] font-semibold text-slate-900 dark:text-white leading-[1.2] mb-2">Legal Rights</Text>
                    <Text className="text-base text-slate-500 dark:text-slate-400 font-normal leading-relaxed">
                        Navigate the complexities of law with clarity.
                    </Text>
                </View>

                {/* Search */}
                <View className="pb-8">
                    <View className="relative">
                        <View className="absolute inset-y-0 left-0 pl-4 justify-center pointer-events-none z-10">
                            <MaterialIcons name="search" size={22} color="#94A3B8" />
                        </View>
                        <TextInput
                            className="bg-white dark:bg-slate-800 w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-base text-slate-900 dark:text-white placeholder-slate-400 shadow-sm"
                            placeholder="Search topics..."
                            placeholderTextColor="#94A3B8"
                        />
                    </View>
                </View>

                {/* Categories */}
                <View className="mb-6 flex-row items-center justify-between">
                    <Text className="text-xl font-medium text-slate-900 dark:text-white">Browse Categories</Text>
                    <Text className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">Index</Text>
                </View>

                <View className="gap-5">
                    {categories.map((cat, index) => (
                        <TouchableOpacity
                            key={index}
                            className="flex-row items-center gap-5 p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm active:bg-slate-50 dark:active:bg-slate-700/80"
                        >
                            <View className="size-14 rounded-2xl bg-neutral-50 dark:bg-slate-700 items-center justify-center shrink-0">
                                <MaterialIcons name={cat.icon} size={28} color="#0B1220" style={{ opacity: 0.8 }} />
                            </View>
                            <View className="flex-1 gap-1">
                                <Text className="text-lg font-medium text-slate-900 dark:text-white leading-snug">{cat.title}</Text>
                                <Text className="text-[15px] font-normal text-slate-500 dark:text-slate-400 leading-relaxed">{cat.subtitle}</Text>
                            </View>
                            <MaterialIcons name="arrow-forward" size={20} color="#CBD5E1" style={{ transform: [{ rotate: '-45deg' }] }} />
                        </TouchableOpacity>
                    ))}
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}
