import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import BottomTab from './src/navigation/BottomTab';
import LoginScreen from './src/screens/LoginScreen';
import { AuthProvider, AuthContext } from './src/screens/AuthContext';

function Main() {
  const { user } = useContext(AuthContext);

  return (
    <NavigationContainer>
      {user ? <BottomTab /> : <LoginScreen />}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Main />
    </AuthProvider>
  );
}