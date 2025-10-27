import React, { useEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  Platform,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  useWindowDimensions,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useFonts } from 'expo-font';

// Aapke Dark Theme variables
const PRIMARY_BG = '#121212';
const CARD_BG = '#282828';
const PRIMARY_TEXT = '#FFFFFF';
const SECONDARY_TEXT = '#B0B0B0';
const ACCENT_COLOR = '#FF4500';
const SUCCESS_COLOR = '#34A853'; // Green for delivered/active

// Get screen dimensions
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// --- Platform Specific Font Family ---
const PRIMARY_FONT = Platform.select({
  ios: 'System',
  android: 'sans-serif-medium',
  default: 'System',
});

// --- DUMMY ORDER DATA ---
const ACTIVE_ORDERS = [
  {
    id: 'a1',
    restaurant: 'Spicy Delight',
    items: '1 items',
    total: 45.0,
    status: 'Preparing',
    ETA: '15 min',
  },
];

const PAST_ORDERS = [
  {
    id: 'p1',
    restaurant: 'Burger Heaven',
    items: '3 items',
    total: 62.5,
    status: 'Delivered',
    date: '20 Sep 2024',
  },
  {
    id: 'p2',
    restaurant: 'Pizza Palace',
    items: '1 item',
    total: 20.0,
    status: 'Cancelled',
    date: '18 Sep 2024',
  },
  {
    id: 'p3',
    restaurant: 'Sushi Spot',
    items: '4 items',
    total: 95.0,
    status: 'Delivered',
    date: '15 Sep 2024',
  },
];

// --- ORDER CARD COMPONENT ---
const OrderItemCard = ({ order, isActive }) => {
  const { width } = useWindowDimensions();
  
  const statusColor =
    order.status === 'Cancelled'
      ? '#E91E63'
      : order.status === 'Delivered'
        ? SUCCESS_COLOR
        : ACCENT_COLOR;

  return (
    <TouchableOpacity style={[
      styles.orderCard,
      { 
        width: width * 0.9, // 90% of screen width
        maxWidth: 400, // Maximum width for tablets
      }
    ]}>
      <View style={styles.cardHeader}>
        <Text style={styles.restaurantName}>{order.restaurant}</Text>
        <Text style={[styles.orderStatus, { color: statusColor }]}>
          {order.status}
        </Text>
      </View>

      <View style={styles.cardBody}>
        <Text style={styles.orderItems}>{order.items}</Text>
        <Text style={styles.orderTotal}>${order.total.toFixed(2)}</Text>
      </View>

      <View style={styles.cardFooter}>
        <View style={styles.deliveryInfo}>
          <Icon
            name={isActive ? 'bike' : 'calendar-check-outline'}
            size={width < 375 ? 14 : 16} // Smaller icons on small screens
            color={SECONDARY_TEXT}
          />
          <Text style={[
            styles.footerText,
            { fontSize: width < 375 ? 12 : 13 }
          ]}>
            {isActive ? `ETA: ${order.ETA}` : `Date: ${order.date}`}
          </Text>
        </View>
        {!isActive && (
          <TouchableOpacity style={[
            styles.reorderButton,
            { 
              paddingHorizontal: width < 375 ? 12 : 15,
              paddingVertical: width < 375 ? 4 : 5
            }
          ]}>
            <Text style={[
              styles.reorderButtonText,
              { fontSize: width < 375 ? 12 : 13 }
            ]}>Reorder</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

// --- MAIN ORDERS SCREEN COMPONENT ---
const Orders = ({ navigate }) => {
  const { width, height } = useWindowDimensions();
  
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

  const ListHeader = () => (
    <>
      {/* Active Orders Section Title */}
      <Text style={[
        styles.sectionTitle, 
        styles.sectionPadding,
        { fontSize: width < 375 ? 18 : 20 }
      ]}>
        Active Orders ({ACTIVE_ORDERS.length})
      </Text>
    </>
  );

  const [fontsLoaded] = useFonts({
        // Yahan apni custom fonts ki mapping dein
        'Poppins-Medium': require('./assets/fonts/Poppins-Medium.ttf'), 
        'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
        'Poppins-Light': require('./assets/fonts/Poppins-Light.ttf'), 
    });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={[
          styles.pageTitle,
          { fontSize: width < 375 ? 24 : 28 }
        ]}>
          My Orders
        </Text>
        {/* Home button */}
        <TouchableOpacity
          onPress={() => navigate('Home')}
          style={{ padding: 5 }}>
          <Icon 
            name="home-outline" 
            size={width < 375 ? 20 : 24} 
            color={SECONDARY_TEXT} 
          />
        </TouchableOpacity>
      </View>

      <ScrollView style={{marginBottom:20}} showsVerticalScrollIndicator={false}>
      <FlatList
        data={
          ACTIVE_ORDERS.length > 0
            ? ACTIVE_ORDERS
            : [{ id: 'empty', status: 'empty' }]
        }
        keyExtractor={(item) => item.id}
        ListHeaderComponent={ListHeader}
        renderItem={({ item }) =>
          item.status === 'empty' ? (
            <Text style={[
              styles.emptyText, 
              styles.horizontalPadding,
              { fontSize: width < 375 ? 13 : 14 }
            ]}>
              No active orders right now. 😢
            </Text>
          ) : (
            <View style={styles.cardWrapper}>
              <OrderItemCard order={item} isActive={true} />
            </View>
          )
        }
        contentContainerStyle={styles.listContent}
        scrollEnabled={false}
      />

      <FlatList
        data={PAST_ORDERS}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        ListHeaderComponent={() => (
          <Text style={[
            styles.sectionTitle, 
            { 
              paddingHorizontal: 16,
              paddingVertical:10,
              fontSize: width < 375 ? 18 : 20
            }
          ]}>
            Past Orders
          </Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <OrderItemCard order={item} isActive={false} />
          </View>
        )}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: height * 0.1 } // Dynamic bottom padding
        ]}
      />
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
          active
          navigateTo="Orders"
        />
        <View style={{ flex: 1, height: width < 375 ? 55 : 60 }} />
        <CartButton navigateTo="Cart" />
        <BottomNavItem icon="bookmark" label="Saved" navigateTo="Bookmark" />
        <BottomNavItem icon="account" label="Profile" navigateTo="Profile" />
      </View>
    </SafeAreaView>
  );
};


// --- STYLESHEET ---
const styles = StyleSheet.create({
  container: {
    height:"100%",
    width:"100%",
    position:"absolute",
    backgroundColor: PRIMARY_BG,
  },
  listContent: {
    // paddingVertical: 20,  
  },
  horizontalPadding: {
    paddingHorizontal: 16,
  },
  pageTitle:{
    color:PRIMARY_TEXT,
    fontWeight:"bold",
    fontFamily:"Poppins-Medium"
    // fontStyle:"italic"
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: CARD_BG,
  },

  // Section Title
  sectionTitle: {
    fontWeight: 'bold',
    color: PRIMARY_TEXT,
    fontFamily:"Poppins-Light"
  },
  sectionPadding: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  // Card Styles
  cardWrapper: {
    alignItems: 'center',
    marginVertical: 4,
  },
  orderCard: {
    backgroundColor: CARD_BG,
    borderRadius: 12,
    padding: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_TEXT,
    fontFamily:"Poppins-Light"
  },
  orderStatus: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily:"Poppins-Light",
  },
  cardBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: PRIMARY_BG,
    paddingBottom: 10,
  },
  orderItems: {
    fontSize: 14,
    color: SECONDARY_TEXT,
    fontFamily:"Poppins-Light"
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: PRIMARY_TEXT,
    fontFamily:"Poppins-Light"
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    color: SECONDARY_TEXT,
    marginLeft: 5,
    fontWeight: '500',
    fontFamily:"Poppins-Light"

  },
  reorderButton: {
    backgroundColor: ACCENT_COLOR,
    borderRadius: 20,
  },
  reorderButtonText: {
    color: PRIMARY_TEXT,
    fontWeight: 'bold',
    fontFamily:"Poppins-Light"
  },
  emptyText: {
    color: SECONDARY_TEXT,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 20,
    fontFamily:"Poppins-Light"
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
    // fontFamily: PRIMARY_FONT,
    fontWeight: '500',
    fontFamily:"Poppins-Light"
  },
  navLabelActive: {
    color: ACCENT_COLOR,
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

export default Orders;