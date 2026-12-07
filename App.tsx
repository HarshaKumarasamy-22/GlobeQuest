import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';

import { RootNavigator } from './src/app/navigation/RootNavigator';
import { store } from './src/app/store';
import { ThemeProvider, useTheme } from './src/theme';

function ThemedRoot() {
  const { isDark } = useTheme();

  return (
    <>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <RootNavigator />
    </>
  );
}

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <SafeAreaProvider>
          <ThemedRoot />
        </SafeAreaProvider>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
