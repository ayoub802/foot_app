/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Navigation from './navigations';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return <Navigation />;
}
// <SafeAreaProvider>
//   <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
// </SafeAreaProvider>
export default App;
