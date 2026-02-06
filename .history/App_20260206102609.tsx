import { Text, View, Image } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import './global.css';

export default function App() {
  return (
    <>
      <SafeAreaProvider>
        <SafeAreaView className='flex justify-center items-center bg-neutral-200 h-full w-full'>
          <View className='border-b-2 border-rose-600 w-full flex flex-row justify-between items-center bg-rose-50 fixed top-0 right-0 left-0 z-10'>
            <Image
              className='h-[60px] w-[60px] rounded-full'
              source={require('./assets/logo.png')}
            />
            <View className='flex items-end px-4'>
              <Text className='text-xl text-indigo-600 font-bold'>Deepesh Cyber Developers</Text>
              <Text className='text-m mt-[-5px]'>Excellence Beyond Technology</Text>
            </View>
          </View>
          <Text className='text-green-900 pt-[80px]'>This is my app</Text>
        </SafeAreaView>
      </SafeAreaProvider>
    </>
  );
}
