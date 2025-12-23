import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

export default function RegisterScreen() {
    const navigation = useNavigation();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
            <View className="flex-row items-center px-4 py-3 sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
                <TouchableOpacity
                    className="size-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10"
                    onPress={() => navigation.goBack()}
                >
                    <MaterialIcons name="arrow-back" size={24} color="#111318" />
                </TouchableOpacity>
                <Text className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white pr-10">Sign Up</Text>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
            >
                <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-5 pb-8">
                    <View className="pt-4 pb-8 items-center">
                        <Text className="text-[28px] font-bold text-slate-900 dark:text-white text-center mb-3">
                            Access Justice Today
                        </Text>
                        <Text className="text-base text-slate-500 dark:text-slate-400 text-center max-w-xs leading-relaxed">
                            Create an account to join the AI-powered legal platform.
                        </Text>
                    </View>

                    <View className="gap-5">
                        <View className="gap-2">
                            <Text className="text-sm font-semibold text-slate-900 dark:text-slate-200 ml-1">Email Address</Text>
                            <View className="relative justify-center">
                                <TextInput
                                    className="w-full h-14 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 pl-4 pr-10 text-base text-slate-900 dark:text-white"
                                    placeholder="name@example.com"
                                    placeholderTextColor="#94a3b8"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                                <View className="absolute right-4 top-1/2 -mt-3 pointer-events-none">
                                    <MaterialIcons name="mail" size={20} color="#94a3b8" />
                                </View>
                            </View>
                        </View>

                        <View className="gap-2">
                            <Text className="text-sm font-semibold text-slate-900 dark:text-slate-200 ml-1">Password</Text>
                            <View className="relative justify-center">
                                <TextInput
                                    className="w-full h-14 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 pr-12 text-base text-slate-900 dark:text-white"
                                    placeholder="Enter your password"
                                    placeholderTextColor="#94a3b8"
                                    secureTextEntry={!showPassword}
                                />
                                <TouchableOpacity
                                    className="absolute right-0 h-full w-12 items-center justify-center"
                                    onPress={() => setShowPassword(!showPassword)}
                                >
                                    <MaterialIcons name={showPassword ? "visibility" : "visibility-off"} size={24} color="#94a3b8" />
                                </TouchableOpacity>
                            </View>
                            {/* Password Strength */}
                            <View className="flex-row items-center gap-2 mt-1 px-1">
                                <View className="h-1 flex-1 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                                    <View className="h-full w-1/4 bg-red-400" />
                                </View>
                                <Text className="text-xs font-medium text-slate-500">Weak</Text>
                            </View>
                        </View>

                        <View className="pt-4">
                            <TouchableOpacity
                                className="w-full h-14 bg-primary rounded-full items-center justify-center shadow-lg shadow-primary/20"
                                onPress={() => navigation.replace('Dashboard')}
                            >
                                <Text className="text-white font-bold text-base">Create Account</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View className="relative py-8 items-center justify-center">
                        <View className="absolute w-full border-t border-slate-200 dark:border-slate-700" />
                        <View className="bg-background-light dark:bg-background-dark px-4">
                            <Text className="text-sm font-medium text-slate-500">Or continue with</Text>
                        </View>
                    </View>

                    <View className="flex-row gap-4 mb-6">
                        <TouchableOpacity className="flex-1 h-12 flex-row items-center justify-center gap-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl">
                            <Text className="text-sm font-semibold text-slate-900 dark:text-white">Google</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="flex-1 h-12 flex-row items-center justify-center gap-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl">
                            <Text className="text-sm font-semibold text-slate-900 dark:text-white">Apple</Text>
                        </TouchableOpacity>
                    </View>

                    <View className="mt-auto items-center gap-6">
                        <View className="flex-row">
                            <Text className="text-slate-500 dark:text-slate-400 text-sm">Already have an account?</Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                                <Text className="text-primary font-bold ml-1">Log in</Text>
                            </TouchableOpacity>
                        </View>

                        <View className="flex-row items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm opacity-80">
                            <MaterialIcons name="lock" size={16} color="#16a34a" />
                            <Text className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                                256-bit SSL Secure
                            </Text>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
