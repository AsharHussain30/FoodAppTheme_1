import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';
// Note: SafeAreaView ko react-native se import rakha gaya hai jaisa aapke previous code mein tha.
import { SafeAreaView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useFavourites } from './FavouriteContext'; // Import the hook
import { useCart } from './CartContext'; // Import the hook
import { useFonts } from 'expo-font';

const { height } = Dimensions.get('window');
const SPACING = 20; // Thoda zyada space for details screen

// --- Colors and Fonts (Same as Home Screen) ---
const PRIMARY_BG = '#121212';
const CARD_BG = '#282828';
const ACCENT_COLOR = '#FF4500';
const PRIMARY_TEXT = '#FFFFFF';
const SECONDARY_TEXT = '#B0B0B0';
const PRIMARY_FONT = Platform.select({
  ios: 'System',
  android: 'sans-serif-medium',
  default: 'System',
});

// --- DUMMY DATA FOR THIS PRODUCT ---
const PRODUCT_DATA = {
  title: 'Pan Grilled Bratwurst',
  address: '54 Summit Street.',
  rating: 4.5,
  time: '8-10 min',
  calories: '124 Kcal',
  protein: '50gm',
  carbs: '10gm',
  fats: '15gm',
  description:
    'The unique recipe will make you fly in creaminess of cheeseburger, with a side of perfectly seasoned kale and potatoes.',
  price: 30.0,
  image:
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1500&auto=format&fit=crop', // Example image
};
// --- END DUMMY DATA ---

// --- MAIN SCREEN COMPONENT ---
const ProductDetailScreen = ({ navigate, params }) => {
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  const { addToCart } = useCart();

  const handleCart = () => {
    console.log(
      `Adding ${quantity} x ${params ? params.title : PRODUCT_DATA.title
      } to cart.`
    );
    addToCart({ ...params, quantity });
    navigate("Cart")
    // Yahan par actual add-to-cart logic aayega
  };

  //Favourite Function
  const { addItem, isFavourite, removeItem } = useFavourites();

  const favourited = isFavourite(params.id);

  const handleFavourite = () => {
    if (favourited) {
      Alert.alert(
        'Remove from Favourites',
        `Do you want to unfavourite ${params.title}?`,
        [
          {
            text: 'Yes',
            onPress: () => {
              removeItem(params.id);
              console.log('Item unfavourited:', params.title);
            },
          },
          {
            text: 'No',
            style: 'cancel', // Use the 'cancel' style for typical UI conventions
          },
        ]
      );
    } else {
      // Item is not favourited, so add it
      console.log('Item added:', params.title);
      addItem(params);
    }
  };

  const [fontsLoaded] = useFonts({
    // Yahan apni custom fonts ki mapping dein
    'Poppins-Medium': require('./assets/fonts/Poppins-Medium.ttf'),
    'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
    'Poppins-Light': require('./assets/fonts/Poppins-Light.ttf'),
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={PRIMARY_BG} />

      {/* Top navigate Bar */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigate('Home')}
          style={styles.headerIcon}>
          <Icon name="arrow-left" size={24} color={PRIMARY_TEXT} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleFavourite} style={styles.headerIcon}>
          <Icon
            name={favourited ? 'heart' : 'heart-outline'}
            size={24}
            color={favourited ? '#E53935' : PRIMARY_TEXT}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Product Image Section */}
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: params ? params.image : PRODUCT_DATA.image }}
            style={styles.productImage}
            resizeMode="cover"
          />
        </View>

        {/* Details Container */}
        <View style={styles.detailsContainer}>
          {/* Title and Quantity Controls */}
          <View style={styles.titleRow}>
            <View style={styles.titleBlock}>
              <Text style={styles.productTitle}>{params.title}</Text>
              <Text style={styles.productAddress}>{PRODUCT_DATA.address}</Text>
            </View>

            <View style={styles.quantityControl}>
              <TouchableOpacity
                onPress={decreaseQuantity}
                style={styles.qtyButton}>
                <Icon name="minus" size={24} color={SECONDARY_TEXT} />
              </TouchableOpacity>
              <Text style={styles.qtyText}>{quantity}</Text>
              <TouchableOpacity
                onPress={increaseQuantity}
                style={styles.qtyButton}>
                <Icon name="plus" size={24} color={SECONDARY_TEXT} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Quick Info (Rating, Time, Calories) */}
          <View style={styles.quickInfoRow}>
            <View style={styles.infoPill}>
              <Icon name="star" size={16} color="#FFD700" />
              <Text style={styles.infoText}>{params.rating}</Text>
            </View>
            <View style={styles.infoPill}>
              <Icon
                name="clock-time-three-outline"
                size={16}
                color={"green"}
              />
              <Text style={styles.infoText}>{params.time}</Text>
            </View>
            <View style={styles.infoPill}>
              <Icon name="fire" size={16} color={ACCENT_COLOR} />
              <Text style={styles.infoText}>{params.calories}</Text>
            </View>
          </View>

          {/* Description Section */}
          <Text style={styles.descriptionText}>{params.description}</Text>

          {/* Nutritional Info (Optional, can be hidden) */}
          <View style={styles.nutritionRow}>
            <Text style={styles.nutritionText}>
              Protein - {PRODUCT_DATA.protein}
            </Text>
            <Text style={styles.nutritionText}>
              Carbs - {PRODUCT_DATA.carbs}
            </Text>
            <Text style={styles.nutritionText}>Fats - {PRODUCT_DATA.fats}</Text>
          </View>

          {/* Customize Link */}
          {/* <TouchableOpacity style={styles.customizeLink}>
            <Text style={styles.customizeText}>Customize</Text>
            <Icon name="chevron-right" size={20} color={ACCENT_COLOR} />
          </TouchableOpacity> */}
        </View>
      </ScrollView>

      {/* Bottom Add to Cart Bar */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.totalLabel}>Total amount</Text>
          <Text style={styles.totalPrice}>
            ${(params.price * quantity).toFixed(2)}
          </Text>
        </View>
        <TouchableOpacity style={styles.addToCartButton} onPress={handleCart}>
          <Text style={styles.addToCartText}>Add to cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// --- STYLESHEET ---
const styles = StyleSheet.create({
  safeArea: {
    height: '100%',
    width: '100%',
    backgroundColor: PRIMARY_BG,
    position: 'absolute',
  },
  scrollContent: { paddingBottom: 100 }, // Bottom bar ke liye space

  // Header (Top Bar)
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    height: 60 + (Platform.OS === 'android' ? StatusBar.currentHeight : 0),
    position: 'absolute', // Image ke upar overlay
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  headerIcon: {
    backgroundColor: 'rgba(0,0,0,0.5)', // Icon ke peeche halka black background
    borderRadius: 20,
    padding: 8,
  },

  // Image Section
  imageWrapper: {
    width: '100%',
    height: height * 0.45, // Screen ka 45% height
    backgroundColor: CARD_BG,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },

  // Details Container
  detailsContainer: {
    padding: SPACING,
    marginTop: -30, // Image se overlap karne ke liye
    backgroundColor: PRIMARY_BG,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING / 2,
  },
  titleBlock: { flex: 1,
    // backgroundColor:"red" 
  },
  productTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: PRIMARY_TEXT,
    fontFamily: "Poppins-Medium",
    // fontFamily: PRIMARY_FONT,
  },
  productAddress: {
    fontSize: 14,
    color: SECONDARY_TEXT,
    fontFamily: "Poppins-Light",
    marginTop: 5,
  },

  // Quantity Control
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CARD_BG,
    borderRadius: 20,
    padding: 5,
  },
  qtyButton: {
    paddingHorizontal: 3,
  },
  qtyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_TEXT,
    fontFamily: "Poppins-Medium",
    marginHorizontal: 10,
  },

  // Quick Info Row
  quickInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING / 2,
    paddingBottom: SPACING / 2,
    borderBottomWidth: 1,
    borderBottomColor: CARD_BG,
  },
  infoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING,
  },
  infoText: {
    fontSize: 14,
    color: SECONDARY_TEXT,
    marginLeft: 5,
    fontFamily: "Poppins-Light",
  },

  // Description & Nutrition
  descriptionText: {
    fontSize: 16,
    color: SECONDARY_TEXT,
    lineHeight: 24,
    marginBottom: SPACING,
    fontFamily: "Poppins-Medium",
    // fontFamily: PRIMARY_FONT,
  },
  nutritionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING,
  },
  nutritionText: {
    fontSize: 14,
    color: SECONDARY_TEXT,
    marginRight: SPACING,
    fontFamily: "Poppins-Light",
    //fontFamily: PRIMARY_FONT,
  },

  // Customize Link
  customizeLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING / 2,
  },
  customizeText: {
    fontSize: 16,
    color: ACCENT_COLOR,
    fontWeight: 'bold',
    fontFamily: "Poppins-Medium",
    // fontFamily: PRIMARY_FONT,
  },

  // Bottom Add to Cart Bar
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING,
    paddingBottom: Platform.OS === 'ios' ? SPACING * 1.5 : SPACING, // iOS safe area handling
    backgroundColor: CARD_BG,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  totalLabel: {
    fontSize: 14,
    color: SECONDARY_TEXT,
    fontFamily: "Poppins-Medium",
    // fontFamily: PRIMARY_FONT,
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: PRIMARY_TEXT,
    fontFamily: "Poppins-Medium",
    // fontFamily: PRIMARY_FONT,
  },
  addToCartButton: {
    backgroundColor: ACCENT_COLOR,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 15,
  },
  addToCartText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_TEXT,
    fontFamily: "Poppins-Medium",
    // fontFamily: PRIMARY_FONT,
  },
});

export default ProductDetailScreen;
