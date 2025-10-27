import { useFonts } from 'expo-font';
import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Platform,
  Button,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Aapke Dark Theme variables ka istemal kiya gaya hai
const PRIMARY_BG = '#121212';
const CARD_BG = '#282828';
const PRIMARY_TEXT = '#FFFFFF';
const SECONDARY_TEXT = '#B0B0B0';
const ACCENT_COLOR = '#FF4500'; // For primary action buttons

const { width, height } = Dimensions.get('window');

// --- Platform Specific Font Family ---
const PRIMARY_FONT = Platform.select({
  ios: 'System',
  android: 'sans-serif-medium',
  default: 'System',
});

const ProfileScreen = ({ navigate }) => {
  const CartButton = ({ navigateTo, onPress }) => {
    return (
      <TouchableOpacity
        style={[
          cartStyles.cartWrapper,
          {
            marginLeft: -width * 0.075, // Centering based on screen width
            width: width * 0.18,
            height: width * 0.18,
          }
        ]}
        onPress={onPress ? onPress : () => navigate('Cart')}>
        <View style={[
          cartStyles.notchRing,
          {
            width: width * 0.20,
            height: width * 0.20,
            borderRadius: width * 0.18,
          }
        ]} />

        {/* Outer Circle (Shadow/Lift effect ke liye) */}
        <View style={[
          cartStyles.cartButton,
          {
            width: width * 0.16,
            height: width * 0.16,
            borderRadius: width * 0.16,
          }
        ]}>
          {/* Inner Icon */}
          <Icon
            name="cart-outline"
            size={width < 375 ? 24 : 30}
            color={PRIMARY_TEXT}
          />
        </View>
      </TouchableOpacity>
    );
  };

  // --- SUB-COMPONENTS (Styles Updated) ---
  const BottomNavItem = React.memo(({ icon, label, active, navigateTo }) => {
    const handlePress = () => {
      navigate(navigateTo);
    };

    return (
      <TouchableOpacity style={styles.navItem} onPress={handlePress}>
        <Icon
          name={active ? icon : `${icon}-outline`}
          size={width < 375 ? 20 : 24}
          color={active ? ACCENT_COLOR : SECONDARY_TEXT}
        />
        <Text style={[
          styles.navLabel,
          active && styles.navLabelActive,
          { fontSize: width < 375 ? 10 : 12 }
        ]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  });


  // Dummy User Data
  const userData = {
    name: 'John Doe',
    email: 'John.doe@example.com',
    phone: '+91 98765 43210',
    memberSince: 'January 2023',
    ordersCompleted: 45,
  };

  const [fontsLoaded] = useFonts({
    // Yahan apni custom fonts ki mapping dein
    'Poppins-Medium': require('./assets/fonts/Poppins-Medium.ttf'),
    'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
    'Poppins-Light': require('./assets/fonts/Poppins-Light.ttf'),
  });

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        <View style={styles.screenContainer}>
          {/* Header and Avatar */}
          <View style={styles.header}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>JD</Text>
            </View>
            <Text style={styles.userName}>{userData.name}</Text>
            <Text style={styles.userEmail}>{userData.email}</Text>
          </View>

          {/* Stats Section */}
          <View style={styles.statContainer}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{userData.ordersCompleted}</Text>
              <Text style={styles.statLabel}>Orders</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>4.8</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>VIP</Text>
              <Text style={styles.statLabel}>Status</Text>
            </View>
          </View>

          {/* Account Settings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account Settings</Text>
            {/* Setting 1 */}
            <View style={styles.settingItem}>
              <Text style={styles.settingText}>Manage Addresses</Text>
              <Text style={styles.settingValue}>3 Saved</Text>
            </View>
            {/* Setting 2 */}
            <View style={styles.settingItem}>
              <Text style={styles.settingText}>Payment Methods</Text>
              <Text style={styles.settingValue}>Visa, UPI</Text>
            </View>
            {/* Setting 3 */}
            <View style={styles.settingItem}>
              <Text style={styles.settingText}>Change Password</Text>
            </View>
          </View>

          {/* Navigation Button (Wapas Home jane ke liye) */}
          <View style={styles.buttonWrapper}>
            <Button
              title="Save"
              color={ACCENT_COLOR}
              style={{
                fontFamily: "Poppins-Light",
                color: PRIMARY_TEXT,
                fontSize: 7
              }}
              onPress={() => alert('Setting Saved!')}
            />
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={[
        styles.bottomNav,
        { height: width < 375 ? 55 : 60 }
      ]}>
        <BottomNavItem icon="home" label="Home" navigateTo="Home" />
        <BottomNavItem
          icon="shopping"
          label="My Order"
          navigateTo="Orders"
        />
        <View style={{ flex: 1, height: width < 375 ? 55 : 60 }} />
        <CartButton navigateTo="Cart" />
        <BottomNavItem icon="bookmark" label="Saved" navigateTo="Bookmark" />
        <BottomNavItem icon="account" label="Profile" active navigateTo="Profile" />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreaView: {
    height: '100%',
    width: '100%',
    position: 'absolute',
  },
  scrollView: {
    flex: 1,
    backgroundColor: PRIMARY_BG,
  },
  screenContainer: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    paddingBottom: 40, // Neeche space dene ke liye
  },
  contentContainer: {
    paddingBottom: height * 0.05
  },

  // Header/Avatar Styles
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: ACCENT_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: PRIMARY_TEXT,
    fontFamily: "Poppins-Light",
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: PRIMARY_TEXT,
    fontFamily: "Poppins-Medium",
  },
  userEmail: {
    fontSize: 14,
    color: SECONDARY_TEXT,
    fontFamily: "Poppins-Light",
    marginTop: 5,
  },

  // Stats Styles
  statContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    backgroundColor: CARD_BG,
    borderRadius: 15,
    paddingVertical: 15,
    marginBottom: 30,
  },
  statBox: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    fontFamily: "Poppins-Light",
    color: ACCENT_COLOR,
  },
  statLabel: {
    fontSize: 12,
    color: SECONDARY_TEXT,
    fontFamily: "Poppins-Light",
  },

  // Settings Section Styles
  section: {
    width: '100%',
    marginBottom: 20,
    backgroundColor: CARD_BG,
    borderRadius: 15,
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_TEXT,
    marginBottom: 10,
    paddingBottom: 5,
    borderBottomWidth: 1,
    fontFamily: "Poppins-Light",
    borderBottomColor: PRIMARY_BG, // Darker line
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: PRIMARY_BG,
  },
  settingText: {
    fontSize: 14,
    color: PRIMARY_TEXT,
    fontFamily: "Poppins-Light",
  },
  settingValue: {
    fontSize: 13,
    color: SECONDARY_TEXT,
    fontWeight: '600',
    fontFamily: "Poppins-Light",
  },

  // Button Styles
  buttonWrapper: {
    width: '100%',
    marginBottom: 30,
  },

  // --- Bottom Navigation Styles ---
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: CARD_BG,
    borderTopWidth: 1,
    borderTopColor: PRIMARY_BG,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 5,
  },
  navLabel: {
    color: SECONDARY_TEXT,
    marginTop: 5,
    fontFamily: "Poppins-Light",
    // fontFamily: PRIMARY_FONT,
    fontWeight: '500',
  },
  navLabelActive: {
    color: ACCENT_COLOR,
    fontFamily: "Poppins-Light",
    fontWeight: 'bold',
  },
});

// --- Cart Button Styles ---
const cartStyles = StyleSheet.create({
  cartWrapper: {
    position: 'absolute',
    left: '50%',
    bottom: 10,
    alignItems: 'center',
    justifyContent: 'flex-end',
    zIndex: 10,
  },
  notchRing: {
    backgroundColor: CARD_BG,
    position: 'absolute',
    top: -15,
    opacity: 0.9,
  },
  cartButton: {
    backgroundColor: ACCENT_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: -4,
    shadowColor: ACCENT_COLOR,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.7,
    shadowRadius: 10,
    elevation: 12,
  },
});

export default ProfileScreen;
