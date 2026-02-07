import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        
        <Stack.Screen 
          name="post/create" 
          options={{ 
            title: "Create Post",
            headerBackTitle: "Back",
          }} 
        />
        <Stack.Screen 
          name="post/edit" 
          options={{ 
            title: "Edit Post",
            headerBackTitle: "Back"
          }} 
        />
        <Stack.Screen 
          name="post/[id]" 
          options={{ 
            title: "Post Detail",
            headerBackTitle: "Back"
          }} 
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}