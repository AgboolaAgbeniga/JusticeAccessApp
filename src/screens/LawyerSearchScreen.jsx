import React from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function LawyerSearchScreen() {
    const navigation = useNavigation();

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark" edges={['top', 'left', 'right']}>
            {/* Top App Bar */}
            <View className="flex-row items-center justify-between px-4 py-3 bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-gray-800">
                <TouchableOpacity
                    className="size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                    onPress={() => navigation.goBack()}
                >
                    <MaterialIcons name="arrow-back" size={24} color="#111318" />
                </TouchableOpacity>
                <Text className="text-lg font-bold text-slate-900 dark:text-white">Find Legal Help</Text>
                <TouchableOpacity className="size-10 items-center justify-center">
                    <MaterialIcons name="account-circle" size={24} color="#135bec" />
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
                {/* Search Section */}
                <View className="bg-white dark:bg-slate-900 px-4 pt-2 pb-4">
                    <View className="flex-row items-center bg-background-light dark:bg-background-dark rounded-xl h-12 px-2 border border-transparent focus:border-primary/50">
                        <MaterialIcons name="smart-toy" size={24} color="#135bec" style={{ marginLeft: 8, marginRight: 8 }} />
                        <TextInput
                            className="flex-1 text-base text-slate-900 dark:text-white h-full"
                            placeholder="Describe your legal issue..."
                            placeholderTextColor="#616f89"
                        />
                        <TouchableOpacity className="p-2">
                            <MaterialIcons name="mic" size={24} color="#616f89" />
                        </TouchableOpacity>
                    </View>

                    {/* Filter Chips */}
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-4 pb-1" contentContainerStyle={{ gap: 8 }}>
                        <TouchableOpacity className="flex-row items-center justify-center gap-2 rounded-lg bg-primary px-4 h-8 shadow-sm">
                            <MaterialIcons name="tune" size={18} color="white" />
                            <Text className="text-xs font-medium text-white">Filters</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="flex-row items-center justify-center rounded-lg bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-3 h-8">
                            <Text className="text-xs font-medium text-slate-900 dark:text-gray-200">Pro-bono Only</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="flex-row items-center justify-center rounded-lg bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-3 h-8">
                            <Text className="text-xs font-medium text-slate-900 dark:text-gray-200">Within 5 miles</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="flex-row items-center justify-center rounded-lg bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-3 h-8">
                            <Text className="text-xs font-medium text-slate-900 dark:text-gray-200">Family Law</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>

                {/* AI Recommendation */}
                <View className="mt-2 bg-white dark:bg-slate-900 pb-4">
                    <View className="px-4 py-4 flex-row items-center justify-between">
                        <View className="flex-row items-center gap-2">
                            <MaterialIcons name="auto-awesome" size={20} color="#135bec" />
                            <Text className="text-lg font-bold text-slate-900 dark:text-white">Top Match for You</Text>
                        </View>
                        <View className="bg-background-light dark:bg-gray-800 px-2 py-1 rounded">
                            <Text className="text-xs font-medium text-slate-500 dark:text-gray-400">98% Match</Text>
                        </View>
                    </View>

                    {/* Hero Card */}
                    <View className="px-4">
                        <View className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-primary/20 overflow-hidden">
                            <View className="absolute top-3 right-3 z-10 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded">
                                <Text className="text-xs font-medium text-green-700 dark:text-green-400">Available Today</Text>
                            </View>

                            <View className="flex-row p-4 gap-4">
                                <Image
                                    source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDo-tOja4I3zMeg2HdX30A1trf4ylm3-gbJ8bCR-wFI02JmDtXHiWrY7Fsw9RyyZXjDvVnoNTPV0YM4uXvtjXbmP69MLrMbY00-JwtrbEzAOQq4EXzQMhMTHenxuWq2lY3Up90OChmZJziHWB1mEL-uctE4oZGbXEADp0T5LFJzZu-gEwDZNvUTIQqYVUPBBrafqEkWr0w0O8ukD6unYK_jQ1t0XdecKLLrXLFUOqLntk8TZX4AqV8hZI-Z5exXyz3Kb0HxiD5Lkoo" }}
                                    className="h-20 w-20 rounded-lg bg-gray-200"
                                />
                                <View className="flex-1">
                                    <View className="flex-row items-center gap-1 mb-1">
                                        <Text className="text-base font-bold text-slate-900 dark:text-white">Sarah Jenkins</Text>
                                        <MaterialIcons name="verified" size={16} color="#135bec" />
                                    </View>
                                    <Text className="text-xs text-slate-500 dark:text-slate-400 mb-1">Civil Rights Attorney • Tenant Specialist</Text>
                                    <View className="flex-row items-center gap-1">
                                        <MaterialIcons name="star" size={14} color="#eab308" />
                                        <Text className="text-xs font-semibold text-slate-900 dark:text-white">5.0</Text>
                                        <Text className="text-xs text-slate-500 dark:text-slate-400">(42 reviews)</Text>
                                    </View>
                                </View>
                            </View>

                            <View className="px-4 pb-4">
                                <View className="flex-row items-start gap-2 mb-4 bg-background-light dark:bg-gray-800/50 p-3 rounded-lg">
                                    <MaterialIcons name="format-quote" size={18} color="#135bec" />
                                    <Text className="text-xs text-slate-500 dark:text-slate-400 italic flex-1">
                                        "Sarah has successfully handled 15 cases similar to yours in the last year."
                                    </Text>
                                </View>

                                <View className="flex-row gap-3">
                                    <TouchableOpacity className="flex-1 bg-primary py-2.5 rounded-lg items-center justify-center">
                                        <Text className="text-white text-sm font-semibold">Start Free Chat</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity className="size-10 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700">
                                        <MaterialIcons name="calendar-today" size={20} color="#616f89" />
                                    </TouchableOpacity>
                                    <TouchableOpacity className="size-10 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700">
                                        <MaterialIcons name="call" size={20} color="#616f89" />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Other Results */}
                <View className="mt-2 px-4">
                    <View className="flex-row items-center justify-between py-4">
                        <Text className="text-lg font-bold text-slate-900 dark:text-white">All Providers</Text>
                        <TouchableOpacity className="flex-row items-center">
                            <Text className="text-primary text-sm font-medium mr-1">Sort by</Text>
                            <MaterialIcons name="expand-more" size={18} color="#135bec" />
                        </TouchableOpacity>
                    </View>

                    <View className="gap-4">
                        {/* NGO Card */}
                        <View className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                            <View className="flex-row p-4 gap-4">
                                <Image
                                    source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQfUk3IxD3QHoE5P5a0IbUZjqy2sDM5BPBlsOWTjFr6ncO7f2WbKm68DsSYb2S0WOO3dy_xB9GkShnCQeUM_a0gu4RSpu5ib4lP-DxjHx9TOUSz7RuMbQXqhrvlWfeCWodyvfnQ1ZOzaYW0YMbVzrXKViNLc3pnWKhcNbFpXboEXX17I0AhYqgRv3l34ZPfaTSD1qZON2M-NhDsWtDyShHA93kUnUuy85ZJANi1wRGDvjsd5fU3od33R9Q7JLJYiMK2-p6kr6ECAY" }}
                                    className="h-16 w-16 rounded-full border border-gray-100 dark:border-gray-700"
                                />
                                <View className="flex-1">
                                    <View className="flex-row justify-between items-start">
                                        <View>
                                            <Text className="text-base font-bold text-slate-900 dark:text-white">City Legal Aid Council</Text>
                                            <Text className="text-xs text-slate-500 dark:text-slate-400">Non-Profit Organization</Text>
                                        </View>
                                        <View className="bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded">
                                            <Text className="text-[10px] font-bold text-blue-700 dark:text-blue-400 uppercase">NGO</Text>
                                        </View>
                                    </View>
                                    <View className="flex-row flex-wrap gap-2 mt-2">
                                        <View className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">
                                            <Text className="text-xs font-medium text-slate-500 dark:text-slate-400">Free Consultation</Text>
                                        </View>
                                        <View className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">
                                            <Text className="text-xs font-medium text-slate-500 dark:text-slate-400">Housing</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                            <View className="bg-gray-50/50 dark:bg-gray-800/30 p-3 border-t border-gray-100 dark:border-gray-800 flex-row justify-between items-center">
                                <View className="flex-row items-center gap-1">
                                    <MaterialIcons name="location-on" size={14} color="#616f89" />
                                    <Text className="text-xs text-slate-500 dark:text-slate-400">1.2 mi • Open until 5 PM</Text>
                                </View>
                                <TouchableOpacity>
                                    <Text className="text-sm font-semibold text-primary">Request Call-back</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Lawyer Card */}
                        <View className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                            <View className="flex-row p-4 gap-4">
                                <Image
                                    source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_CVRLm-N-puPRLObqf-_HwglNkIQDvc9lgEwd3PKarO52sFio7rNyCwK_ZC4aZJVf7-MfQljgnSvtnXZC0bvHugDxEsqGWOsgiwBROJDuZXgKbwIBDbolbfTpdb4bju8oD5VmJLsEsrINKDcDJXO8b6NdUm7c--u0I8bi63v1KopjGHXshrfLTl5TUHdfikAFVipZK2lrUGwuSW-rO7RW4Bzs0wrm0McTtk9ueazvv2_3HmCki-S6T0ZedLU6-gl59epTZGq9cMc" }}
                                    className="h-16 w-16 rounded-lg bg-gray-200"
                                />
                                <View className="flex-1">
                                    <View className="flex-row justify-between items-start">
                                        <View>
                                            <View className="flex-row items-center gap-1">
                                                <Text className="text-base font-bold text-slate-900 dark:text-white">Michael Ross</Text>
                                                <MaterialIcons name="verified" size={16} color="#9ca3af" />
                                            </View>
                                            <Text className="text-xs text-slate-500 dark:text-slate-400">Family Law • Divorce Mediation</Text>
                                        </View>
                                        <View className="items-end">
                                            <Text className="text-sm font-bold text-slate-900 dark:text-white">$150</Text>
                                            <Text className="text-[10px] text-slate-500 dark:text-slate-400">/hr</Text>
                                        </View>
                                    </View>
                                    <View className="flex-row items-center gap-1 mt-1">
                                        <MaterialIcons name="star" size={14} color="#eab308" />
                                        <Text className="text-xs font-semibold text-slate-900 dark:text-white">4.8</Text>
                                        <Text className="text-xs text-slate-500 dark:text-slate-400">(120 reviews)</Text>
                                    </View>
                                </View>
                            </View>
                            <View className="border-t border-gray-100 dark:border-gray-800 p-2 flex-row">
                                <TouchableOpacity className="flex-1 py-2 items-center justify-center rounded hover:bg-blue-50 dark:hover:bg-blue-900/20">
                                    <Text className="text-sm font-medium text-primary">View Profile</Text>
                                </TouchableOpacity>
                                <View className="w-px bg-gray-100 dark:bg-gray-800 mx-2" />
                                <TouchableOpacity className="flex-1 py-2 items-center justify-center rounded hover:bg-blue-50 dark:hover:bg-blue-900/20">
                                    <Text className="text-sm font-medium text-primary">Book Now</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
