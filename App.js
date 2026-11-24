import { GestureHandlerRootView } from 'react-native-gesture-handler';

import Screen from './app/screens/Screen';
import LoginScreen from './app/screens/LoginScreen';


export default function App() {
  return (
    <Screen>
      <GestureHandlerRootView>
        <LoginScreen />
      </GestureHandlerRootView>
    </Screen>    
    );
}
