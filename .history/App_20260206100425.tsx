import { Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';

import './global.css';

export default function App() {
  return (
    <>
      <SafeAreaProvider>
        <SafeAreaView className='p-2 flex justify-center items-center bg-neutral-200 h-full'>
          <View>

            <Image
              className='h-[50px] w-[50px] rounded-full'
              source="https://picsum.photos/seed/696/3000/2000"
              contentFit="cover"
              transition={1000}
            />
          </View>
          <Text className='text-green-900'>This is my app</Text>
        </SafeAreaView>
      </SafeAreaProvider>
    </>
  );
}
