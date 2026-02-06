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
            {/* Services/Courses Section */}
          <View className="p-6 bg-white/50">
            <View className="flex-row justify-between items-end mb-6">
              <View>
                <Text className="text-rose-600 font-bold uppercase tracking-widest text-xs">What We Offer</Text>
                <Text className="text-indigo-900 text-2xl font-extrabold">Our Expertise</Text>
              </View>
              <Text className="text-indigo-600 font-semibold text-sm">View All</Text>
            </View>

            {/* Grid Layout for Services */}
            <View className="flex-row flex-wrap justify-between">
              
              {/* Card 1: Web Development */}
              <View className="w-[48%] bg-white p-4 rounded-3xl mb-4 shadow-sm border border-neutral-100">
                <View className="h-12 w-12 bg-indigo-100 rounded-2xl items-center justify-center mb-4">
                  <Text className="text-xl">💻</Text>
                </View>
                <Text className="text-indigo-900 font-bold text-lg">Web Dev</Text>
                <Text className="text-gray-500 text-xs mt-1">Custom React & Next.js solutions.</Text>
                <TouchableOpacity className="mt-4 bg-indigo-50 py-2 rounded-xl">
                  <Text className="text-indigo-600 text-center font-bold text-xs">Learn More</Text>
                </TouchableOpacity>
              </View>

              {/* Card 2: SEO Optimization */}
              <View className="w-[48%] bg-white p-4 rounded-3xl mb-4 shadow-sm border border-neutral-100">
                <View className="h-12 w-12 bg-indigo-100 rounded-2xl items-center justify-center mb-4">
                  <Text className="text-xl">🚀</Text>
                </View>
                <Text className="text-indigo-900 font-bold text-lg">SEO</Text>
                <Text className="text-gray-500 text-xs mt-1">Rank #1 on Google Search.</Text>
                <TouchableOpacity className="mt-4 bg-indigo-50 py-2 rounded-xl">
                  <Text className="text-indigo-600 text-center font-bold text-xs">Get Audit</Text>
                </TouchableOpacity>
              </View>

              {/* Card 3: Cyber Security */}
              <View className="w-[48%] bg-white p-4 rounded-3xl shadow-sm border border-neutral-100">
                <View className="h-12 w-12 bg-indigo-600 rounded-2xl items-center justify-center mb-4">
                  <Text className="text-xl">🛡️</Text>
                </View>
                <Text className="text-indigo-900 font-bold text-lg">Security</Text>
                <Text className="text-gray-500 text-xs mt-1">Protecting your digital assets.</Text>
              </View>

              {/* Card 4: Skill Training */}
              <View className="w-[48%] bg-indigo-900 p-4 rounded-3xl shadow-lg">
                <View className="h-12 w-12 bg-rose-500 rounded-2xl items-center justify-center mb-4">
                  <Text className="text-xl">🎓</Text>
                </View>
                <Text className="text-white font-bold text-lg">Training</Text>
                <Text className="text-indigo-100 text-xs mt-1">Professional IT Certifications.</Text>
              </View>

            </View>
          </View>

          {/* Call to Action Footer */}
          <View className="m-6 bg-rose-600 rounded-[40px] p-8 items-center">
            <Text className="text-white text-xl font-bold text-center">Ready to start your project?</Text>
            <Text className="text-rose-100 text-center mt-2 mb-6">Let's build something extraordinary together.</Text>
            <TouchableOpacity className="bg-white px-10 py-4 rounded-2xl">
              <Text className="text-rose-600 font-extrabold">Contact Us Now</Text>
            </TouchableOpacity>
          </View>
          </View>
        </ScrollView>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}