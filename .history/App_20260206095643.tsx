import { ScreenContent } from 'components/ScreenContent';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import './global.css';

export default function App() {
  return (
    <>
      <SafeAreaProvider>
        <SafeAreaView className='p-2 flex justify-content-center items-center bg-neutral-200 h-full'>
          <Text className='text-green-900'>This is my app</Text>
        </SafeAreaView>
      </SafeAreaProvider>
    </>
  );
}
