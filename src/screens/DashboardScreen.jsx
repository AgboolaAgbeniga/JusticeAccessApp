import React from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

export default function DashboardScreen() {
    const navigation = useNavigation();

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark" edges={['top', 'left', 'right']}>
            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
                {/* Top App Bar */}
                <View className="flex-row items-center justify-between px-4 py-2 bg-white dark:bg-slate-900 sticky top-0 z-10">
                    <View className="items-center justify-center">
                        <MaterialIcons name="gavel" size={28} color="#135bec" />
                    </View>
                    <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white ml-2">
                        JusticeAccess
                    </Text>
                    <TouchableOpacity className="w-10 h-10 rounded-full bg-background-light dark:bg-slate-800 items-center justify-center overflow-hidden">
                        <MaterialIcons name="account-circle" size={24} color="#111318" />
                    </TouchableOpacity>
                </View>

                {/* Headline */}
                <View className="px-4 py-6">
                    <Text className="text-[28px] font-bold text-slate-900 dark:text-white leading-tight">
                        Hello.{'\n'}
                        <Text className="text-primary">How can we help?</Text>
                    </Text>
                </View>

                {/* Search Bar */}
                <View className="px-4 pb-6">
                    <View className="flex-row items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 h-12 px-4 shadow-sm">
                        <MaterialIcons name="search" size={24} color="#616f89" />
                        <TextInput
                            placeholder="Search legal topics..."
                            placeholderTextColor="#616f89"
                            className="flex-1 ml-2 text-base text-slate-900 dark:text-white"
                        />
                    </View>
                </View>

                {/* Main Feature Card (JusticeBot) */}
                <View className="px-4 mb-6">
                    <View className="bg-white dark:bg-slate-900 rounded-xl shadow-md overflow-hidden border border-slate-100 dark:border-slate-800">
                        <View className="w-full h-32 relative">
                            <Image
                                source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4LHc-hn7yXyo2PHd4QuzEROFoaGS2-9PBtsTXduZvGkha3VXzCLCtTFg7-9ez4M6fZIHcOOQOD5ykS0hTdU4zV2xYVHmJfVflAGy1udoiFj5GUu0SMiDehFpCHbGMjdhdpKBV4BWrWkcIRyiANboPjZ83ipF0MaPmugkpQX5aaLQqqgHlkLDiZHNhsTDnCUUsDFpNUbmOXAPS1pGC22oDI0dw8rEnaqnM_ZA16ifSmmi-2tMjxK_0K_ztkp_bMxq3Q1HQC1cqJLI" }}
                                className="w-full h-full"
                                resizeMode="cover"
                            />
                            <LinearGradient
                                colors={['transparent', 'rgba(0,0,0,0.6)']}
                                className="absolute inset-0"
                                start={{ x: 0.5, y: 0.3 }}
                                end={{ x: 0.5, y: 1 }}
                            />
                            <View className="absolute bottom-3 left-4 flex-row items-center gap-2">
                                <MaterialIcons name="smart-toy" size={20} color="white" />
                                <Text className="text-white font-bold text-sm tracking-wide uppercase opacity-90">AI Assistant</Text>
                            </View>
                        </View>

                        <View className="p-4">
                            <Text className="text-xl font-bold text-slate-900 dark:text-white mb-1">Ask JusticeBot</Text>
                            <Text className="text-base text-slate-500 dark:text-slate-400 mb-4">Get instant AI answers to your legal questions 24/7.</Text>

                            <TouchableOpacity
                                className="flex-row items-center justify-center bg-primary h-10 rounded-lg gap-2"
                                onPress={() => navigation.navigate('Chat')}
                            >
                                <MaterialIcons name="chat-bubble" size={20} color="white" />
                                <Text className="text-white font-bold text-sm">Start Chat</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Quick Actions */}
                <View className="px-4 mb-6">
                    <Text className="text-lg font-bold text-slate-900 dark:text-white mb-3">Quick Actions</Text>
                    <View className="flex-row gap-3">
                        {/* EasyLaws Card */}
                        <TouchableOpacity
                            className="flex-1 aspect-square rounded-xl overflow-hidden relative border border-slate-100 dark:border-slate-800 shadow-sm"
                            onPress={() => navigation.navigate('LegalGuide')}
                        >
                            <Image
                                source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYsZMSirxGAjZ2erOU4I9LzYY0M2OSnpmvC722QrOfBM5uScOwnTqwx6xcbcvvxLsd4MLLDrTtmk0FYH1pqXAzYwWaE-0zSPuPmb0p0hqg2eAQhsXH4Je760vdm0D9edffQyxNBA_GvYjH-jWqGEMJ8GVaKAV8Dv-1BZCcQbuMcK_GMxgXcuOvu1jDUqJhT56ajbsOk17hwGYrM8rCghzDSmQWK1vMSe5DRYI2dvxy5aTEClu1sIcxJTrsuvLG5UzSjNRRto8bHaU" }}
                                className="absolute inset-0 w-full h-full"
                                resizeMode="cover"
                            />
                            <LinearGradient
                                colors={['transparent', 'rgba(0,0,0,0.7)']}
                                className="absolute inset-0"
                            />
                            <View className="flex-1 justify-end p-3">
                                <View className="bg-primary/90 w-10 h-10 rounded-full items-center justify-center mb-2 backdrop-blur-sm">
                                    <MaterialIcons name="menu-book" size={24} color="white" />
                                </View>
                                <Text className="text-white text-base font-bold leading-tight">EasyLaws</Text>
                                <Text className="text-white/80 text-xs font-medium">Browse Rights</Text>
                            </View>
                        </TouchableOpacity>

                        {/* Connect Card */}
                        <TouchableOpacity
                            className="flex-1 aspect-square rounded-xl overflow-hidden relative border border-slate-100 dark:border-slate-800 shadow-sm"
                            onPress={() => navigation.navigate('LawyerSearch')}
                        >
                            <Image
                                source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgf1xuHfc7jkoxYlOETfuwwBvW-GuhyVlvAQsSTqJ5Ge8GaEBkTncx8QtBhZSD5NaZU_yLERpDoZ3Bk0eXCRtSJmgfaGNfqKcG_niGjn_QFjQBQadyuoHkhwR5OFOQ5ot4A0-CzoFAmuhdpfzOfSe93LHs5wPnXIULjjwCKeJpFyH1EEzp2M4sl03t3PKu7QkeQHoQdsV1faQ4TXp6h19Ym7idD38Wt4xOOHM9yOiAkxtKGztMhmcVLdaJvuLassUmEpOimXjumAg" }}
                                className="absolute inset-0 w-full h-full"
                                resizeMode="cover"
                            />
                            <LinearGradient
                                colors={['transparent', 'rgba(0,0,0,0.7)']}
                                className="absolute inset-0"
                            />
                            <View className="flex-1 justify-end p-3">
                                <View className="bg-primary/90 w-10 h-10 rounded-full items-center justify-center mb-2 backdrop-blur-sm">
                                    <MaterialIcons name="handshake" size={24} color="white" />
                                </View>
                                <Text className="text-white text-base font-bold leading-tight">Connect</Text>
                                <Text className="text-white/80 text-xs font-medium">Find Lawyers</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Recent Activity / Saved Guides */}
                <View className="px-4 mb-6">
                    <View className="flex-row items-center justify-between mb-3">
                        <Text className="text-lg font-bold text-slate-900 dark:text-white">Saved Guides</Text>
                        <TouchableOpacity>
                            <Text className="text-primary text-sm font-medium">See all</Text>
                        </TouchableOpacity>
                    </View>

                    <View className="gap-2">
                        <TouchableOpacity className="flex-row items-center gap-4 bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-100 dark:border-slate-800 shadow-sm">
                            <View className="bg-green-100 dark:bg-green-900/30 w-10 h-10 rounded-lg items-center justify-center">
                                <MaterialIcons name="home" size={20} color="#15803d" />
                            </View>
                            <View className="flex-1">
                                <Text className="font-bold text-slate-900 dark:text-white text-sm" numberOfLines={1}>Tenant Rights: Eviction</Text>
                                <Text className="text-xs text-slate-500 dark:text-slate-400">Last read 2 hours ago</Text>
                            </View>
                            <MaterialIcons name="chevron-right" size={20} color="#94a3b8" />
                        </TouchableOpacity>

                        <TouchableOpacity className="flex-row items-center gap-4 bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-100 dark:border-slate-800 shadow-sm">
                            <View className="bg-blue-100 dark:bg-blue-900/30 w-10 h-10 rounded-lg items-center justify-center">
                                <MaterialIcons name="family-restroom" size={20} color="#1d4ed8" />
                            </View>
                            <View className="flex-1">
                                <Text className="font-bold text-slate-900 dark:text-white text-sm" numberOfLines={1}>Family Law Basics</Text>
                                <Text className="text-xs text-slate-500 dark:text-slate-400">Saved yesterday</Text>
                            </View>
                            <MaterialIcons name="chevron-right" size={20} color="#94a3b8" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Disclaimer */}
                <View className="px-6 py-6 items-center">
                    <Text className="text-xs text-slate-400 dark:text-slate-500 text-center leading-relaxed">
                        JusticeBot provides information, not legal advice. For professional counsel, please use the Connect feature.
                    </Text>
                </View>

                {/* Spacer for FAB */}
                <View className="h-20" />
            </ScrollView>

            {/* FAB - Emergency Button */}
            <View className="absolute bottom-6 right-4 z-50">
                <TouchableOpacity
                    className="w-14 h-14 bg-red-600 rounded-full items-center justify-center shadow-lg active:bg-red-700"
                    style={{ shadowColor: '#dc2626', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 }}
                >
                    <MaterialIcons name="emergency" size={28} color="white" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
