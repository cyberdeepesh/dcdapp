import React from 'react';
import { Text, View, Image, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import './global.css';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar className='bg-rose-50' />
      <SafeAreaView className='flex-1 bg-rose-50'>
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

          <View className="p-6 bg-neutral-100">
            <Text className="text-xl font-bold text-gray-800 mb-2">About Us</Text>
            <Text className="text-gray-600 leading-6">
              Deepesh Cyber Developers is a prominent institution in the Digital Marketing and 
              Software Development sector. We offer skill-building programs tailored to meet 
              the demands of today's competitive job market, including C++, Java, and 
              Full-Stack Development.
            </Text>
          </View>

          <View>
            {/* Service List */}
            <View className="gap-y-4">
              
              {/* Item 1 */}
              <TouchableOpacity className="flex-row items-center bg-white p-5 rounded-3xl border border-neutral-100 shadow-sm">
                <View className="w-12 h-12 bg-indigo-50 rounded-2xl items-center justify-center mr-4">
                  <Text className="text-xl text-indigo-600">🌐</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-indigo-950 font-bold text-base">Web Development</Text>
                  <Text className="text-neutral-400 text-xs mt-1">Next-gen scalable web apps</Text>
                </View>
                <Text className="text-rose-500 font-bold">→</Text>
              </TouchableOpacity>

              {/* Item 2 */}
              <TouchableOpacity className="flex-row items-center bg-white p-5 rounded-3xl border border-neutral-100 shadow-sm">
                <View className="w-12 h-12 bg-rose-50 rounded-2xl items-center justify-center mr-4">
                  <Text className="text-xl text-rose-600">🚀</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-indigo-950 font-bold text-base">SEO Optimization</Text>
                  <Text className="text-neutral-400 text-xs mt-1">Rank higher, grow faster</Text>
                </View>
                <Text className="text-rose-500 font-bold">→</Text>
              </TouchableOpacity>

              {/* Item 3 */}
              <TouchableOpacity className="flex-row items-center bg-white p-5 rounded-3xl border border-neutral-100 shadow-sm">
                <View className="w-12 h-12 bg-indigo-50 rounded-2xl items-center justify-center mr-4">
                  <Text className="text-xl text-indigo-600">🎓</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-indigo-950 font-bold text-base">IT Training</Text>
                  <Text className="text-neutral-400 text-xs mt-1">C++, Java, & Full-stack</Text>
                </View>
                <Text className="text-rose-500 font-bold">→</Text>
              </TouchableOpacity>

            </View>
          </View>

          {/* FINAL CTA SECTION */}
          <View className="mx-6 mb-12 p-8 bg-indigo-50 rounded-[40px] border border-indigo-100 items-center">
            <Text className="text-indigo-900 text-lg font-bold text-center">Interested in working with us?</Text>
            <TouchableOpacity className="mt-4">
              <Text className="text-rose-600 font-black text-base uppercase tracking-widest">Contact Now</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}