import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert
} from 'react-native';
import { AuthContext } from '../screens/AuthContext';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // CHECK EMAIL
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleLogin = () => {
    if (!isValidEmail(email)) {
      Alert.alert('Lỗi', 'Email không hợp lệ!');
      return;
    }

    if (password.length < 3) {
      Alert.alert('Lỗi', 'Mật khẩu quá ngắn!');
      return;
    }

    login(email, password);
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>Login with your email</Text>
      </View>

      {/* FORM */}
      <View style={styles.form}>
        
        {/* EMAIL */}
        <View style={styles.inputBox}>
          <Ionicons name="mail-outline" size={20} color="#888" />
          <TextInput
            placeholder="Email"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* PASSWORD */}
        <View style={styles.inputBox}>
          <Ionicons name="lock-closed-outline" size={20} color="#888" />
          <TextInput
            placeholder="Password"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* LOGIN BUTTON */}
        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        {/* OR */}
        <View style={styles.orContainer}>
          <View style={styles.line} />
          <Text style={styles.orText}>OR</Text>
          <View style={styles.line} />
        </View>

        {/* SOCIAL LOGIN */}
        <View style={styles.socialRow}>
          
          <TouchableOpacity 
            style={[styles.socialIconBtn, { backgroundColor: '#DB4437' }]}
            onPress={() => alert("Login Google")}
          >
            <Ionicons name="logo-google" size={22} color="#FFF" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.socialIconBtn, { backgroundColor: '#1877F2' }]}
            onPress={() => alert("Login Facebook")}
          >
            <Ionicons name="logo-facebook" size={22} color="#FFF" />
          </TouchableOpacity>

        </View>

        {/* REGISTER */}
        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => alert("Register clicked")}>
            <Text style={styles.registerBtn}>Register</Text>
          </TouchableOpacity>
        </View> 

      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEF9E3',
    justifyContent: 'center',
    paddingHorizontal: 25
  },

  header: {
    marginBottom: 40
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000'
  },

  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 5
  },

  form: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    elevation: 5
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEE',
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 15,
    height: 55
  },

  input: {
    flex: 1,
    marginLeft: 10
  },

  loginBtn: {
    backgroundColor: '#5B44E9',
    height: 55,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center'
  },

  loginText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold'
  },

  // OR
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#EEE'
  },

  orText: {
    marginHorizontal: 10,
    color: '#888',
    fontSize: 12
  },

  // SOCIAL
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center'
  },

  socialIconBtn: {
    width: 55,
    height: 55,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
    elevation: 4
  },

  // REGISTER
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20
  },

  registerText: {
    color: '#777'
  },

  registerBtn: {
    color: '#5B44E9',
    fontWeight: 'bold'
  }
});
