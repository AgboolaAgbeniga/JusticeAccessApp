```
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Platform, KeyboardAvoidingView, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

export default function LoginScreen() {
  const navigation = useNavigation();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} className="px-6 py-6">
          {/* Header */}
          <View className="items-center pb-8">
            <View className="h-16 w-16 bg-primary/10 rounded-2xl items-center justify-center mb-6">
              <MaterialIcons name="balance" size={36} color="#135bec" />
            </View>
            <Text className="text-[32px] font-bold text-slate-900 dark:text-white text-center mb-2">
              Welcome back
            </Text>
            <Text className="text-slate-500 dark:text-slate-400 text-base text-center max-w-xs">
              Sign in to access your AI legal counsel and manage your cases.
            </Text>
          </View>

          {/* Form */}
          <View className="gap-5">
            {/* Email */}
            <View className="gap-2">
              <Text className="text-sm font-medium text-slate-900 dark:text-slate-200">Email address</Text>
              <TextInput 
                className="w-full h-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 text-slate-900 dark:text-white"
                placeholder="name@example.com"
                placeholderTextColor="#94a3b8"
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            {/* Password */}
            <View className="gap-2">
              <View className="flex-row justify-between items-center">
                <Text className="text-sm font-medium text-slate-900 dark:text-slate-200">Password</Text>
              </View>
              <View className="relative justify-center">
                <TextInput 
                  className="w-full h-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-4 pr-12 text-slate-900 dark:text-white"
                  placeholder="••••••••"
                  placeholderTextColor="#94a3b8"
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity 
                  className="absolute right-0 h-full px-3 justify-center"
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <MaterialIcons name={showPassword ? "visibility" : "visibility-off"} size={20} color="#94a3b8" />
                </TouchableOpacity>
              </View>
            </View>

            <View className="items-end -mt-1">
              <TouchableOpacity>
                <Text className="text-sm font-medium text-primary">Forgot password?</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              className="w-full bg-primary h-12 rounded-lg items-center justify-center shadow-sm shadow-primary/30 mt-2"
              onPress={() => navigation.replace('Dashboard')}
            >
              <Text className="text-white font-semibold text-base">Log In</Text>
            </TouchableOpacity>
          </View>

          {/* Social Login */}
          <View className="mt-8 gap-4">
            <View className="relative items-center justify-center">
              <View className="absolute w-full border-t border-slate-200 dark:border-slate-700" />
              <View className="bg-background-light dark:bg-background-dark px-4">
                <Text className="text-sm text-slate-500">Or continue with</Text>
              </View>
            </View>

            <View className="flex-row gap-3">
              <TouchableOpacity className="flex-1 flex-row items-center justify-center gap-2 h-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg">
                {/* Placeholder for Google Icon - Using Text for now or MaterialIcon fallback */}
                <Text className="text-sm font-medium text-slate-700 dark:text-slate-200">Google</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 flex-row items-center justify-center gap-2 h-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg">
                 {/* Placeholder for Apple Icon */}
                 <Text className="text-sm font-medium text-slate-700 dark:text-slate-200">Apple</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer */}
          <View className="pt-8 flex-row justify-center">
            <Text className="text-slate-500 dark:text-slate-400 text-sm">Don't have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text className="font-semibold text-primary ml-1">Sign up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
```
