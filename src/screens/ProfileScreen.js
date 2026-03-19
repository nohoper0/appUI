import React, { useState, useContext } from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, ScrollView, 
  TouchableOpacity, Image, Switch 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../screens/AuthContext'; // 👈 THÊM

export default function ProfileScreen() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // 👇 LẤY logout từ Context
  const { logout } = useContext(AuthContext);

  const renderMenuItem = (iconName, title, hasSwitch = false) => (
    <TouchableOpacity style={styles.menuItem} disabled={hasSwitch}>
      <View style={styles.menuLeft}>
        <Ionicons name={iconName} size={22} color="#000" style={styles.menuIcon} />
        <Text style={styles.menuText}>{title}</Text>
      </View>
      
      {hasSwitch ? (
        <Switch
          value={isDarkMode}
          onValueChange={setIsDarkMode}
          trackColor={{ false: '#E5E5EA', true: '#10C177' }}
          thumbColor="#FFF"
        />
      ) : (
        <Ionicons name="chevron-forward" size={20} color="#CCC" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerBackground} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={{ width: 34 }} /> 
        </View>

        {/* PROFILE */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarBorder}>
              <Image 
                source={require('../../assets/avatar.jpg')} 
                style={styles.avatarImage} 
              />
            </View>
            
            <TouchableOpacity style={styles.editBadge}>
              <Ionicons name="pencil" size={14} color="#FFF" />
            </TouchableOpacity>
          </View>

          <Text style={styles.userName}>Nohoper</Text>
          <Text style={styles.userEmail}>nohoper2502bn@gmail.com</Text>
        </View>

        {/* MENU */}
        <View style={styles.menuSection}>
          {renderMenuItem("home-outline", "Home")}
          {renderMenuItem("wallet-outline", "My Card")}
          {renderMenuItem("moon-outline", "Dark Mood", true)}
          {renderMenuItem("location-outline", "Track Your Order")}
          {renderMenuItem("settings-outline", "Settings")}
          {renderMenuItem("help-circle-outline", "Help Center")}
        </View>

        {/* LOGOUT */}
        <TouchableOpacity 
          style={styles.logoutBtn} 
          onPress={() => {
            console.log("Logout clicked");
            logout(); // 👈 QUAN TRỌNG
          }}
        >
          <Text style={styles.logoutText}>Log Out</Text>
          <Ionicons name="log-out-outline" size={20} color="#FFF" style={{ marginLeft: 8 }} />
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  scrollContent: { paddingBottom: 40 },
  
  headerBackground: { 
    position: 'absolute', 
    top: 0, left: 0, right: 0, 
    height: 200, 
    backgroundColor: '#FEF9E3', 
    borderBottomLeftRadius: 40, 
    borderBottomRightRadius: 40 
  },
  
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    paddingTop: 50 
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  iconBtn: { padding: 5 },
  
  profileSection: { alignItems: 'center', marginTop: 20 },
  avatarContainer: { position: 'relative', marginBottom: 15 },
  
  avatarBorder: { 
    width: 110, height: 110, borderRadius: 55, 
    borderWidth: 1, borderColor: '#FFD700', 
    justifyContent: 'center', alignItems: 'center', padding: 5 
  },
  avatarImage: { width: '100%', height: '100%', borderRadius: 50 },
  
  editBadge: { 
    position: 'absolute', bottom: 5, right: 5, 
    backgroundColor: '#5B44E9', 
    width: 28, height: 28, borderRadius: 14, 
    justifyContent: 'center', alignItems: 'center' 
  },
  
  userName: { fontSize: 20, fontWeight: 'bold' },
  userEmail: { fontSize: 13, color: '#888' },
  
  menuSection: { marginTop: 30, paddingHorizontal: 20 },
  menuItem: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    paddingVertical: 18, 
    borderBottomWidth: 1, 
    borderBottomColor: '#F0F0F0' 
  },
  menuLeft: { flexDirection: 'row', alignItems: 'center' },
  menuText: { marginLeft: 10 },
  
  logoutBtn: { 
    flexDirection: 'row', 
    backgroundColor: '#5B44E9', 
    marginHorizontal: 20, 
    borderRadius: 30, 
    height: 55, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 40 
  },
  logoutText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});