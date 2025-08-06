import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const SignIn = () => {
  const [showPasscode, setShowPasscode] = useState(false);
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-black">
      {/* Top Image with Overlay Text */}
      <View className="h-[40%] relative">
        <Image
          source={require('../../assets/images/bg.png')}
          className="w-full h-full absolute opacity-90"
          resizeMode="cover"
        />
        <View className="absolute inset-0 bg-black/30 items-center justify-center px-6">
          <Text className="text-white text-3xl font-bold">MyT+</Text>
          <Text className="text-white text-base font-medium opacity-90 mt-2">
            Sign in to continue your care
          </Text>
        </View>
      </View>

      {/* Input Section */}
      <ScrollView
        className="flex-1 bg-gray-100 dark:bg-neutral-900 rounded-t-3xl px-4 pt-10 pb-6"
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Phone Number */}
        <View className="mb-6">
          <Text className="text-xs text-gray-600 dark:text-gray-300 uppercase mb-1 tracking-widest font-medium">
            PHONE NUMBER
          </Text>
          <TextInput
            className="h-11 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-neutral-800 text-black dark:text-white px-3 text-base"
            keyboardType="phone-pad"
            placeholder="Enter phone number"
            placeholderTextColor="#888"
            maxLength={10}
          />
        </View>

        {/* Passcode */}
        <View>
          <Text className="text-xs text-gray-600 dark:text-gray-300 uppercase mb-1 tracking-widest font-medium">
            PASSCODE
          </Text>
          <View className="relative">
            <TextInput
              className="h-11 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-neutral-800 text-black dark:text-white px-3 pr-10 text-base"
              secureTextEntry={!showPasscode}
              placeholder="Enter your passcode"
              placeholderTextColor="#888"
            />
            <TouchableOpacity
              className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 items-center justify-center"
              onPress={() => setShowPasscode(!showPasscode)}
            >
              <Ionicons
                name={showPasscode ? 'eye' : 'eye-off'}
                size={20}
                color="#666"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity className="mt-1 self-end">
            <Text className="text-xs text-gray-500 dark:text-gray-400">
              Forgot Passcode?
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Button & Terms */}
      <View className="px-4 pt-4 pb-6 bg-gray-100 dark:bg-neutral-900">
        <TouchableOpacity
          onPress={() => router.push('/')} // ✅ route to home/index
          className="w-full bg-orange-500 rounded-full py-3 items-center shadow-md active:scale-95"
        >
          <Text className="text-white text-base font-medium tracking-wide">
            Sign In
          </Text>
        </TouchableOpacity>

        <Text className="text-center text-xs text-gray-500 dark:text-gray-400 mt-4 leading-snug px-2">
          By signing in to MyT+, you agree to our{' '}
          <Text className="underline text-gray-600 dark:text-gray-300">
            Terms and Services
          </Text>{' '}
          and{' '}
          <Text className="underline text-gray-600 dark:text-gray-300">
            Privacy Policy
          </Text>
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default SignIn;
