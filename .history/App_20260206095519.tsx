import { ScreenContent } from 'components/ScreenContent';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import './global.css';

export default function App() {
  return (
    <>
      <SafeAreaProvider>
        <SafeAreaView className='bg-neutral-100 h-full'>
          <Text className='text-green-200'>This is my app</Text>
        </SafeAreaView>
      </SafeAreaProvider>
    </>
  );
}
