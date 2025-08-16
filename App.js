import { StyleSheet, Text, View } from 'react-native';
import RootNavigator from './navigation/root';
import AuthProvider from './context/AuthProvider';
import TaskProvider from './context/TasksProvider';
import { Provider as PaperProvider } from 'react-native-paper';
import ThemeProvider from './context/ThemeProvider';

export default function App() {
  return (
    <PaperProvider>
      <AuthProvider>
        <TaskProvider>
          <ThemeProvider>
            <RootNavigator/>
          </ThemeProvider>
        </TaskProvider>
      </AuthProvider>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
