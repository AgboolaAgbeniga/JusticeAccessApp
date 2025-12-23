import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function ChatScreen() {
    const navigation = useNavigation();
    const [message, setMessage] = useState('');

    return (
        <SafeAreaView className="flex-1 bg-neutral-50 dark:bg-neutral-900" edges={['top', 'left', 'right']}>
            {/* Header */}
            <View className="flex-row items-center justify-between px-4 py-3 bg-white/80 dark:bg-neutral-900/80 border-b border-gray-200/50 dark:border-gray-800/50 backdrop-blur-md sticky top-0 z-10">
                <View className="flex-row items-center gap-3">
                    <TouchableOpacity onPress={() => navigation.goBack()} className="mr-1">
                        <MaterialIcons name="arrow-back" size={24} color="#0B1220" />
                    </TouchableOpacity>
                    <View className="relative">
                        <Image
                            source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBaC08yqcSeZhmHKlDge2ocKEeAaI05HwVvV72x-1mUvf6v42KhpbiupahMk0D5WOY83Nzjy1ssfng_4_J5OgfP4kZaQLITjUizFasePxJHFMvtwHu0Dz1lvDwJR5p0KX2cdp8DFVffFjzfGR9u6-yupP06eSBpbl25AvEFL9Gw2-s7-4WRFfidCWJXwGhwW0L3kKLGJFACWmAhpqKQjvJE4yXuyHuwbZF0Z7orSH3vFN1x3S9f671VKsrZ01wYpTTE2imhrbj6kUU" }}
                            className="w-10 h-10 rounded-full bg-gray-100"
                        />
                        <View className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white dark:border-neutral-900" />
                    </View>
                    <View>
                        <View className="flex-row items-center gap-1.5">
                            <Text className="text-[15px] font-semibold text-neutral-900 dark:text-white">Legal Ally</Text>
                            <MaterialIcons name="verified" size={16} color="#16A34A" />
                        </View>
                        <Text className="text-[11px] text-gray-500 dark:text-gray-400 font-medium tracking-wide uppercase">AI Assistant • Executive Mode</Text>
                    </View>
                </View>
                <TouchableOpacity className="p-2 -mr-2">
                    <MaterialIcons name="more-vert" size={24} color="#6B7280" />
                </TouchableOpacity>
            </View>

            {/* Warning Banner */}
            <View className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-800 py-2 justify-center items-center">
                <Text className="text-[11px] text-gray-500 dark:text-gray-400 font-medium flex items-center">
                    <MaterialIcons name="info-outline" size={14} color="#6B7280" style={{ marginRight: 4 }} />
                    AI info only. Not legal advice.
                </Text>
            </View>

            {/* Chat Area */}
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1" keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
                <ScrollView className="flex-1 px-4 py-6" contentContainerStyle={{ paddingBottom: 20 }}>
                    <View className="items-center mb-6">
                        <Text className="text-[10px] font-medium tracking-wider text-gray-400 uppercase">Today, 10:42 AM</Text>
                    </View>

                    {/* AI Message */}
                    <View className="flex-row items-start gap-3 mb-6">
                        <Image
                            source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBaC08yqcSeZhmHKlDge2ocKEeAaI05HwVvV72x-1mUvf6v42KhpbiupahMk0D5WOY83Nzjy1ssfng_4_J5OgfP4kZaQLITjUizFasePxJHFMvtwHu0Dz1lvDwJR5p0KX2cdp8DFVffFjzfGR9u6-yupP06eSBpbl25AvEFL9Gw2-s7-4WRFfidCWJXwGhwW0L3kKLGJFACWmAhpqKQjvJE4yXuyHuwbZF0Z7orSH3vFN1x3S9f671VKsrZ01wYpTTE2imhrbj6kUU" }}
                            className="w-8 h-8 rounded-full opacity-90"
                        />
                        <View className="flex-1">
                            <Text className="text-[11px] text-gray-400 ml-1 mb-1">Assistant</Text>
                            <View className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl rounded-tl-none px-5 py-3.5 shadow-sm self-start">
                                <Text className="text-[15px] leading-7 text-gray-800 dark:text-gray-200">
                                    Hello. I'm here to help navigate your legal inquiries with precision. I can assist with rights clarification, document drafting, or local law explanations. How may I be of service?
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* User Message */}
                    <View className="flex-row items-end justify-end gap-3 mb-6">
                        <View className="flex-1 items-end">
                            <View className="bg-neutral-900 dark:bg-white rounded-2xl rounded-tr-none px-5 py-3.5 shadow-md max-w-[85%]">
                                <Text className="text-[15px] leading-7 text-white dark:text-neutral-900">
                                    My landlord kept my deposit without giving a reason.
                                </Text>
                            </View>
                            <Text className="text-[10px] text-gray-300 dark:text-gray-500 mr-1 mt-1">Read 10:43 AM</Text>
                        </View>
                    </View>

                    {/* AI Message with Buttons */}
                    <View className="flex-row items-start gap-3 mb-6">
                        <Image
                            source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBA0aKmnxKDrJYCx52ah7pd9T3-BLF2aGGsDNrAs5645uLkSwossWJtJPY2fXMmxeAXr_fBqomROU1rgRBeOKSz2yB63wRGnG4CXApg1CcEo-rkvxeeHVL60h2mzaELPp6ptCmQPSYG6mRS2jbTN5XjFBYJ1ZtnusPL0cPBrNWxr0Zhca3CWpTTWm5Q6bWwCGKuEnpTA5faS2GAA2N_LAPc8Npl7BK_PcwjewckIo8pdJi-U9KlbFBa9MomcvcIeir1l7BK7lvrnqo" }}
                            className="w-8 h-8 rounded-full opacity-90"
                        />
                        <View className="flex-1">
                            <Text className="text-[11px] text-gray-400 ml-1 mb-1">Assistant</Text>
                            <View className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl rounded-tl-none px-5 py-3.5 shadow-sm self-start mb-3">
                                <Text className="text-[15px] leading-7 text-gray-800 dark:text-gray-200">
                                    I understand. To provide relevant guidance regarding security deposit laws, could you please specify the jurisdiction of the rental property?
                                </Text>
                            </View>

                            <View className="flex-row flex-wrap gap-2 ml-1">
                                <TouchableOpacity className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-full px-4 py-1.5 shadow-sm">
                                    <Text className="text-[13px] font-medium text-neutral-900 dark:text-gray-200">San Francisco, CA</Text>
                                </TouchableOpacity>
                                <TouchableOpacity className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-full px-4 py-1.5 shadow-sm">
                                    <Text className="text-[13px] font-medium text-neutral-900 dark:text-gray-200">New York, NY</Text>
                                </TouchableOpacity>
                                <TouchableOpacity className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-full px-4 py-1.5 shadow-sm flex-row items-center gap-1">
                                    <MaterialIcons name="location-on" size={14} color="#6B7280" />
                                    <Text className="text-[13px] font-medium text-gray-500 dark:text-gray-400">Other location</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                    {/* Typing Indicator */}
                    <View className="flex-row items-end gap-3 ml-11">
                        <View className="flex-row gap-1 bg-white dark:bg-gray-800 px-3 py-2 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
                            <View className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
                            <View className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
                            <View className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
                        </View>
                    </View>

                </ScrollView>

                {/* Input Area */}
                <View className="bg-white/90 dark:bg-neutral-900/90 border-t border-gray-200 dark:border-gray-800 px-4 py-2 pb-6">
                    <View className="bg-gray-100/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-[24px] flex-row items-end p-1.5 shadow-sm">
                        <TouchableOpacity className="p-2.5 rounded-full items-center justify-center">
                            <MaterialIcons name="add" size={24} color="#9CA3AF" />
                        </TouchableOpacity>

                        <TextInput
                            className="flex-1 text-[16px] text-neutral-900 dark:text-white max-h-32 min-h-[48px] pt-3 pb-3 px-1"
                            placeholder="Ask a legal question..."
                            placeholderTextColor="#9CA3AF"
                            multiline
                            value={message}
                            onChangeText={setMessage}
                        />

                        <View className="flex-row items-center gap-1 pb-1 pr-1">
                            {message.length === 0 && (
                                <TouchableOpacity className="p-2">
                                    <MaterialIcons name="mic" size={24} color="#9CA3AF" />
                                </TouchableOpacity>
                            )}
                            <TouchableOpacity
                                className={`w-10 h-10 rounded-full items-center justify-center ${message.length > 0 ? 'bg-emerald-500' : 'bg-emerald-500/50'}`}
                                disabled={message.length === 0}
                            >
                                <MaterialIcons name="arrow-upward" size={20} color="white" />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <Text className="text-center text-[10px] text-gray-400 dark:text-gray-600 mt-2">
                        Secure & Confidential • Powered by Legal Ally AI
                    </Text>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
