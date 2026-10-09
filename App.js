import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from './app/components/AppButton';
import AppText from './app/components/AppText';
import WelcomeScreen from './app/screens/WelcomeScreen';
import MenuBar from './app/components/MenuBar';
import AppIcons from './app/components/AppIcons';
import Card from './app/components/Card';
import Profile from './app/components/Profile';
import MessageScreen from './app/components/MessageScreen';

export default function App() {
  return (
    <View style={styles.container}>
      <MessageScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
