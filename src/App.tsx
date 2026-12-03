import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ShowcaseShell } from './app/ShowcaseShell';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <ShowcaseShell />
    </SafeAreaProvider>
  );
}
