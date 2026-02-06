import { ScreenContent } from 'components/ScreenContent';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context';

import './global.css';

export default function App() {
  return (
    <>
    <SafeAreaProvider>
      {/* Your app content or navigator goes here */}
    </SafeAreaProvider>
    </>
  );
}
