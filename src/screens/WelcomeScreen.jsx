```javascript
import React from 'react';
import { View, Text, TouchableOpacity, Image, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

export default function WelcomeScreen() {
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Background Decorative Elements */}
      <View className="absolute top-1/2 left-1/2 -ml-[60%] -mt-[30%] w-[120%] h-[60%] bg-primary/10 dark:bg-primary/20 rounded-full blur-[80px]" />
      
      <SafeAreaView className="flex-1">
        {/* Top Navbar */}
        <View className="items-center pt-8 pb-4">
          <BlurView intensity={20} className="flex-row items-center gap-2 px-4 py-2 rounded-full overflow-hidden bg-white/50 dark:bg-slate-800/50">
            <MaterialIcons name="balance" size={24} color="#135bec" />
            <Text className="text-sm font-bold tracking-wide text-slate-800 dark:text-slate-100 uppercase">
              JusticeAccess
            </Text>
          </BlurView>
        </View>

        {/* Main Content */}
        <View className="flex-1 justify-center px-6">
          {/* Hero Image Card */}
          <View className="w-full aspect-[4/5] bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden border-4 border-white dark:border-slate-700 relative mb-8">
            <Image 
              source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAyuFdDxYKVym3KMK4F4QPwSz3osax8-mUNiSj2K4D9WidRWiU1kpdIGfGBl87s1pYl6L-ts32CaZvr_-_vji-1Q7u4X_cOfVh5TvTHuEdnq-awCCmsMsM7bPsSm_5KD0-ngqTz9ASsbYlM00wxWb8FN0ZewBAOS46JOXt8_rb1WQENcRNIyy66NJn8nTtvOzEvn3uOjCGYPAdCYtpJYzEfgfmlFl1GEW42fygmeP9KUoB0xewEwTGEIPp2A_pL-aLmAC5-uvyWF3I" }}
              className="w-full h-full"
              resizeMode="cover"
            />
            {/* Overlay Gradient */}
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.4)']}
              className="absolute inset-0"
            />
            
            {/* Floating Badge */}
            <View className="absolute bottom-4 left-4 flex-row items-center gap-2 bg-white/90 dark:bg-slate-900/90 px-3 py-1.5 rounded-lg shadow-sm">
              <MaterialIcons name="smart-toy" size={14} color="#135bec" />
              <Text className="text-xs font-semibold text-slate-800 dark:text-slate-200">AI Powered</Text>
            </View>
          </View>

          {/* Text Content */}
          <View className="items-center">
            <Text className="text-[32px] font-bold text-slate-900 dark:text-white text-center leading-[1.15] mb-3">
              Legal help,{'\n'}democratized.
            </Text>
            <Text className="text-slate-500 dark:text-slate-400 text-base text-center leading-relaxed max-w-xs">
              AI-powered guidance to navigate your legal rights with confidence and clarity.
            </Text>
          </View>
        </View>

        {/* Bottom Actions */}
        <View className="px-6 pb-10">
          <TouchableOpacity 
            className="w-full flex-row items-center justify-center gap-2 bg-primary h-14 rounded-xl shadow-lg shadow-primary/25 active:opacity-90"
            onPress={() => navigation.navigate('Register')} // Changed to register flow typically first
          >
            <Text className="text-white text-base font-bold">Get Started</Text>
            <MaterialIcons name="arrow-forward" size={20} color="white" />
          </TouchableOpacity>

          <View className="mt-5 flex-row justify-center">
            <Text className="text-sm text-slate-500 dark:text-slate-400">
              Already have an account?
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text className="text-primary font-semibold ml-1">Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
```
