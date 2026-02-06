import React from 'react';
import { Text, View, Image, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import './global.css';

export default function App() {
  return (
    <SafeAreaProvider>
      {/* 1. Change Status Bar color to match Navbar (rose-50) */}
      <StatusBar barStyle="dark-content" backgroundColor="#fff1f2" />
      
      <SafeAreaView className='flex-1 bg-neutral-200'>
        
        {/* 2. Fixed Navbar */}
        <View className='border-b-2 border-rose-600 w-full flex flex-row justify-between items-center bg-rose-50 px-2 py-1 z-10'>
          <Image
            className='h-[50px] w-[50px] rounded-full'
            source={require('./assets/logo.png')}
          />
          <View className='flex items-end px-2'>
            <Text className='text-lg text-indigo-600 font-bold'>Deepesh Cyber Developers</Text>
            <Text className='text-[10px] mt-[-3px] text-gray-600'>Excellence Beyond Technology</Text>
          </View>
        </View>

        <ScrollView className="flex-1">
          {/* 3. Hero Section */}
          <View className="bg-indigo-700 p-8 items-center justify-center">
            <Text className="text-white text-3xl font-extrabold text-center">
              Empowering Your Digital Future
            </Text>
            <Text className="text-indigo-100 text-center mt-4 text-base">
              Specializing in SEO, Web Development, and Professional IT Training. 
              Based in Amritsar, delivering excellence since 2018.
            </Text>
            
            <TouchableOpacity className="bg-rose-600 mt-6 px-8 py-3 rounded-full shadow-lg">
              <Text className="text-white font-bold text-lg">Our Courses</Text>
            </TouchableOpacity>
          </View>

          {/* Quick Stats / Info Section */}
          <View className="flex-row justify-around bg-white py-6 shadow-sm">
            <View className="items-center">
              <Text className="text-indigo-600 font-bold text-xl">8+</Text>
              <Text className="text-gray-500 text-xs">Years Exp.</Text>
            </View>
            <View className="items-center">
              <Text className="text-indigo-600 font-bold text-xl">5.0</Text>
              <Text className="text-gray-500 text-xs">Rating</Text>
            </View>
            <View className="items-center">
              <Text className="text-indigo-600 font-bold text-xl">IT</Text>
              <Text className="text-gray-500 text-xs">Experts</Text>
            </View>
          </View>

          {/* Content Area */}
          <View className="p-6">
            <Text className="text-xl font-bold text-gray-800 mb-2">About Us</Text>
            <Text className="text-gray-600 leading-6">
              Deepesh Cyber Developers is a prominent institution in the Digital Marketing and 
              Software Development sector. We offer skill-building programs tailored to meet 
              the demands of today's competitive job market, including C++, Java, and 
              Full-Stack Development.
            </Text>
          </View>
        </ScrollView>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}