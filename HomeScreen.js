import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView, // react-native se hi import rehne diya gaya hai
  TextInput,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import BannerScreen from './BannerScreen';
import { useCart } from './CartContext'; // Import the hook

const { width,height } = Dimensions.get('window');
const SPACING = width * 0.045;
const BANNER_HEIGHT = 180; // Fixed height (taaki carousel row ki height set ho)
const CAROUSEL_ITEM_WIDTH = width - SPACING * 2;

// --- Colors for Enhanced Dark Theme ---
const PRIMARY_BG = '#121212'; // Deep Dark Background
const CARD_BG = '#282828'; // Card/Component Background
const ACCENT_COLOR = '#FF4500'; // Bright Orange/Red Accent
const PRIMARY_TEXT = '#FFFFFF';
const SECONDARY_TEXT = '#B0B0B0';

// --- Platform Specific Font Family ---
const PRIMARY_FONT = Platform.select({
  ios: 'System',
  android: 'sans-serif-medium',
  default: 'System',
});

// --- DUMMY DATA (Aapke latest URLs) ---
const DUMMY_TRUSTED_PICKS = [
  {
    id: '1',
    image:
      'https://media.licdn.com/dms/image/v2/C4D05AQFTlnpsvKChsQ/feedshare-thumbnail_720_1280/feedshare-thumbnail_720_1280/0/1664100681063?e=2147483647&v=beta&t=NdpEt1iy0g58g7v6_8HVl-UtDYENUjAu6qVh0boyago',
    title: 'Over Backed Soucage',
    description: 'Perfectly baked sausage for a quick and savory meal.', // Added description
    time: '15 min',
    calories: '500 Kal',
    price: 30.67,
    rating: '4.5',
  },
  {
    id: '2',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Pan Grilled Egg Fish',
    description: 'A light, healthy, and perfectly pan-grilled fish dish.', // Added description
    time: '15 min',
    calories: '500 Kal',
    price: 29.23,
    rating: '4.5',
  },
  {
    id: '3',
    image:
      'https://images.unsplash.com/photo-1732772567729-102b83a860c9?q=80&w=726&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Spicy Veggie Rolls',
    description: 'Crispy rolls filled with fresh and spicy mixed vegetables.', // Added description
    time: '20 min',
    calories: '450 Kal',
    price: 18.5,
    rating: '4.7',
  },
  {
    id: '4',
    image:
      'https://images.unsplash.com/photo-1732827095461-db5644590a63?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Classic Cheese Pizza',
    description: 'The all-time favorite, traditional classic cheese pizza.', // Added description
    time: '10 min',
    calories: '600 Kal',
    price: 12.0,
    rating: '4.9',
  },
];
const DUMMY_RECOMMENDED = [
  {
    id: '5', // ID updated to maintain uniqueness across the combined array
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScYtEyzbggkdu_V17OP3zgM5xv96YiI7vqwg&s',
    title: 'Special Burger',
    time: '12 min', // Added detail
    calories: '750 Kal', // Added detail
    price: 15.5, // Added detail
    rating: '4.6', // Added detail
    description: 'Our signature burger with a special secret sauce and a juicy patty.', // Added description
  },
  {
    id: '6', // ID updated to maintain uniqueness across the combined array
    image:
      'https://images.unsplash.com/photo-1653697469316-955d5ebe5994?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Noodle Soup',
    time: '25 min', // Added detail
    calories: '380 Kal', // Added detail
    price: 10.0, // Added detail
    rating: '4.2', // Added detail
    description: 'A comforting, warm, and flavorful bowl of traditional noodle soup.', // Added description
  },
  {
    id: '7', // ID updated to maintain uniqueness across the combined array
    image:
      'https://images.unsplash.com/photo-1654851979266-dcd5655a747b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Hot Dog Meal',
    time: '8 min', // Added detail
    calories: '620 Kal', // Added detail
    price: 9.99, // Added detail
    rating: '4.0', // Added detail
    description: 'A quick and satisfying hot dog served with a side of crispy fries.', // Added description
  },
];

const DUMMY_Total_Items = [
  {
    id: '1',
    image:
      'https://media.licdn.com/dms/image/v2/C4D05AQFTlnpsvKChsQ/feedshare-thumbnail_720_1280/feedshare-thumbnail_720_1280/0/1664100681063?e=2147483647&v=beta&t=NdpEt1iy0g58g7v6_8HVl-UtDYENUjAu6qVh0boyago',
    title: 'Over Backed Soucage',
    time: '15 min',
    calories: '500 Kal',
    price: 30.67,
    rating: '4.5',
    description: 'Perfectly baked sausage for a quick and savory meal.', // Added description
  },
  {
    id: '2',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Pan Grilled Egg Fish',
    time: '15 min',
    calories: '500 Kal',
    price: 29.23,
    rating: '4.5',
    description: 'A light, healthy, and perfectly pan-grilled fish dish.', // Added description
  },
  {
    id: '3',
    image:
      'https://images.unsplash.com/photo-1732772567729-102b83a860c9?q=80&w=726&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Spicy Veggie Rolls',
    time: '20 min',
    calories: '450 Kal',
    price: 18.5,
    rating: '4.7',
    description: 'Crispy rolls filled with fresh and spicy mixed vegetables.', // Added description
  },
  {
    id: '4',
    image:
      'https://images.unsplash.com/photo-1732827095461-db5644590a63?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVnfDB8fHx8fA%3D%3D',
    title: 'Classic Cheese Pizza',
    time: '10 min',
    calories: '600 Kal',
    price: 12.0,
    rating: '4.9',
    description: 'The all-time favorite, traditional classic cheese pizza.', // Added description
  },
  // --- Items from DUMMY_RECOMMENDED (with full details and description added) ---
  {
    id: '5', // ID updated to maintain uniqueness across the combined array
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScYtEyzbggkdu_V17OP3zgM5xv96YiI7vqwg&s',
    title: 'Special Burger',
    time: '12 min', // Added detail
    calories: '750 Kal', // Added detail
    price: 15.5, // Added detail
    rating: '4.6', // Added detail
    description: 'Our signature burger with a special secret sauce and a juicy patty.', // Added description
  },
  {
    id: '6', // ID updated to maintain uniqueness across the combined array
    image:
      'https://images.unsplash.com/photo-1653697469316-955d5ebe5994?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Noodle Soup',
    time: '25 min', // Added detail
    calories: '380 Kal', // Added detail
    price: 10.0, // Added detail
    rating: '4.2', // Added detail
    description: 'A comforting, warm, and flavorful bowl of traditional noodle soup.', // Added description
  },
  {
    id: '7', // ID updated to maintain uniqueness across the combined array
    image:
      'https://images.unsplash.com/photo-1654851979266-dcd5655a747b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Hot Dog Meal',
    time: '8 min', // Added detail
    calories: '620 Kal', // Added detail
    price: 9.99, // Added detail
    rating: '4.0', // Added detail
    description: 'A quick and satisfying hot dog served with a side of crispy fries.', // Added description
  },
];

const BANNER_IMAGE =
  'https://pngimg.com/uploads/barbecue/small/barbecue_PNG51.png';

// --- DUMMY DATA MEIN YEH WAALA NAYA ARRAY ADD KAREIN ---

// --- END DUMMY DATA ---

// --- MAIN SCREEN COMPONENT ---
const HomeScreen = ({ navigate }) => {
  const [trustedPicks, setTrustedPicks] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState();

  const { addToCart } = useCart();

  // --- SUB-COMPONENTS (Styles Updated) ---

  const FoodItemCard = React.memo(({ item }) => (
    <TouchableOpacity
      style={styles.foodCard}
      onPress={() => navigate('Details', item)}
    >
      <View style={styles.ratingContainer}>
        <Icon name="star" size={12} color="#FFD700" />
        <Text style={styles.ratingText}>{item.rating}</Text>
      </View>
      <Image
        source={{ uri: item.image }}
        style={styles.foodImage}
        resizeMode="cover"
      />
      <Text style={styles.foodTitle}>{item.title}</Text>
      <View style={styles.foodDetailsRow}>
        <Icon
          name="clock-time-three-outline"
          size={14}
          color={SECONDARY_TEXT}
        />
        <Text style={styles.foodDetailText}>{item.time}</Text>
        <Text style={styles.foodDetailText}> • {item.calories}</Text>
      </View>
      <View style={styles.foodPriceRow}>
        <Text style={styles.foodPrice}>{'$' + item.price}</Text>
        <TouchableOpacity style={styles.addtocartButton} onPress={() => {
          addToCart({ ...item, quantity: 1 });
          console.log("clicked")
        }}>
          <Icon name="plus" size={18} color={PRIMARY_BG} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  ));

  const RecommendedItemCard = React.memo(({ item }) => (
    <TouchableOpacity style={styles.recommendedCard}
      onPress={() => navigate('Details', item)}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.recommendedImage}
        resizeMode="cover"
      />
      <Text style={styles.recommendedTitle}>{item.title}</Text>
    </TouchableOpacity>
  ));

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

  // --- SUB-COMPONENTS MEIN YEH ADD KAREIN ---
  const DealCard = React.memo(({ item }) => (
    <View
      style={[styles.bannerContainer, { backgroundColor: item.promoColor }]}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Order now</Text>
        </TouchableOpacity>
      </View>

      {/* Image ka area */}
      <Image
        source={item.image} // Replace with your actual image source (local or remote)
        // Ya agar aapne local file use kiya hai: source={BannerImage}
        style={styles.sausageImage}
        resizeMode="contain"
      />
    </View>
  ));
  // ---

  // Filter items based on search text (Live filtering)
  console.log(isFocused, searchQuery, 'cat');

  const filteredItems = useMemo(() => {
    let itemsToFilter = [...DUMMY_Total_Items];

    // -------------------------------------------------------------
    // **A. FILTERING LOGIC (Highest Priority se Low Priority tak)**
    // -------------------------------------------------------------

    // 2. **Search Query Filter**
    if (searchQuery.trim().length > 0) {
      const lowercasedQuery = searchQuery.trim().toLowerCase();

      itemsToFilter = itemsToFilter.filter((item) => {
        console.log(item);

        // Item name ya description search text se match hona chahiye
        return item.title.toLowerCase().includes(lowercasedQuery);
      });
    }

    if (
      searchQuery.trim().length === 0
    ) {
      setRecommended(DUMMY_RECOMMENDED);
      return DUMMY_TRUSTED_PICKS;
    }


    return itemsToFilter;
  }, [searchQuery]);

  // const fetchData = async () => {
  //   await new Promise((resolve) => setTimeout(resolve, 1500));
  //   setTrustedPicks(DUMMY_TRUSTED_PICKS);
  //   setIsLoading(false);
  // };

  // if (isLoading) {
  //   return (
  //     <View style={styles.loadingContainer}>
  //       <ActivityIndicator size="large" color={ACCENT_COLOR} />
  //       <Text style={styles.loadingText}>Please Wait...</Text>
  //     </View>
  //   );
  // }

  // useEffect(() => {
  //   fetchData();
  // }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          paddingBottom: height * 0.1

        }}
        showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.locationContainer}>
            <Icon name="map-marker-outline" size={20} color={SECONDARY_TEXT} />
            <Text style={styles.locationText}>15 Water Street Fremont</Text>
          </View>
          <View style={styles.headerIcons}>
            <TouchableOpacity
              onPress={() => {
                navigate('Favourite');
              }}>
              <Icon
                name="heart-outline"
                size={24}
                color={PRIMARY_TEXT}
                style={styles.iconMargin}
              />
            </TouchableOpacity>
            <Icon name="bell-outline" size={24} color={PRIMARY_TEXT} />
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Icon
            name="magnify"
            size={24}
            color={SECONDARY_TEXT}
            style={styles.searchIcon}
          />
          <TextInput
            placeholder="Search..."
            placeholderTextColor={SECONDARY_TEXT}
            onChangeText={(e) => {
              setSearchQuery(e);
            }}
            onChange={(e) => {
              setIsFocused(true);
            }}
            onBlur={() => {
              setTimeout(() => {
                setIsFocused(false);
              }, 200);
            }}
            style={styles.searchInput}
          />
          <Icon
            name="microphone-outline"
            size={24}
            color={SECONDARY_TEXT}
            style={styles.microphoneIcon}
          />
        </View>

        {/* Deals for you Banner (NOW A CAROUSEL)
        <FlatList
          data={DUMMY_DEALS} // Naya deals data
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled // Ek deal ek page par rukegi
          showsHorizontalScrollIndicator={false}
          snapToAlignment="center"
          decelerationRate="fast"
          contentContainerStyle={styles.dealsCarouselContainer}
          renderItem={({ item }) => <DealCard item={item} />}
        />
        Trusted Picks Section */}
        <View style={styles.bannerSection}>
          <BannerScreen />
        </View>

        {
          !searchQuery ?
            <>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Your trusted picks</Text>
                <TouchableOpacity>
                  <Text style={styles.viewAllText}>View all</Text>
                </TouchableOpacity>
              </View>
              <FlatList
                data={filteredItems}
                keyExtractor={(item) => item.id}
                numColumns={2}
                showsVerticalScrollIndicator={false}
                scrollEnabled={false}
                columnWrapperStyle={styles.rowWrapper}
                renderItem={({ item }) => <FoodItemCard item={item} />}
              />

              {/* Recommended Section */}
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recommended</Text>
              </View>
              <FlatList
                data={recommended}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.recommendedList}
                renderItem={({ item }) => <RecommendedItemCard item={item} />}
              />
            </>
            :

            <FlatList
              data={filteredItems}
              keyExtractor={(item) => item.id}
              numColumns={2}
              scrollEnabled={false}
              ListEmptyComponent={<View style={styles.emptyContainer}>
                <Text style={styles.emptyIcon}>🥺</Text>
                <Text style={styles.emptyText}>Your filtered list is empty.</Text>
                <Text style={styles.suggestionText}>
                  Try adjusting your filters or search query.
                </Text>
              </View>}
              columnWrapperStyle={styles.rowWrapper}
              renderItem={({ item }) => <FoodItemCard item={item} />}
            />
        }
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={[
        styles.bottomNav,
        { height: width < 375 ? 55 : 60 }
      ]}>
        <BottomNavItem icon="home" label="Home" active navigateTo="Home" />
        <BottomNavItem
          icon="shopping"
          label="My Order"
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

// --- STYLESHEET WITH ENHANCED STYLING AND FONTS ---
const styles = StyleSheet.create({
  // Global & Background
  safeArea: {
    height: '100%',
    width: '100%',
    backgroundColor: PRIMARY_BG,
    position: 'absolute',
  }, // Deep background
  container: {
    flex: 1,
    backgroundColor: PRIMARY_BG,
    marginBottom: 30
  },
  loadingContainer: {
    height: '100%',
    width: '100%',
    backgroundColor: PRIMARY_BG,
    justifyContent: "center",
    alignItems: "center",
    position: 'absolute',
  },
  loadingText: {
    marginTop: 10,
    color: PRIMARY_TEXT,
    fontSize: 16,
    // fontFamily: PRIMARY_FONT,
    fontFamily: "Poppins-Light",

  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING,
    paddingTop: 10,
  },
  locationContainer: { flexDirection: 'row', alignItems: 'center' },
  locationText: {
    color: SECONDARY_TEXT,
    fontSize: 14,
    marginLeft: 5,
    fontFamily: "Poppins-Light",
  },
  headerIcons: { flexDirection: 'row' },
  iconMargin: { marginRight: SPACING },

  // Search Bar
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CARD_BG,
    borderRadius: 18,
    marginHorizontal: SPACING,
    paddingHorizontal: 15,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    marginTop: SPACING,
  },
  searchIcon: { marginRight: 10 },
  searchInput: {
    color: PRIMARY_TEXT,
    fontSize: 16,
    fontFamily: "Poppins-Light",
    // backgroundColor:"red",
    width: "100%"
    // fontFamily: PRIMARY_FONT
  },
  microphoneIcon: { right: 0 },

  // --- STYLESHEET KE ANDAR (Carousel Section) ---

  // 1. Carousel container styling (Flalist contentContainerStyle)
  dealsCarouselContainer: {
    paddingLeft: SPACING, // Only left padding
    marginTop: SPACING,
  },

  // 2. Individual Banner/Deal Card
  bannerContainer: {
    // Yeh style DealCard component ke root View mein lagega
    width: CAROUSEL_ITEM_WIDTH, // Dynamic width (Screen size par depend karega)
    height: BANNER_HEIGHT,
    borderRadius: 15,
    marginRight: SPACING, // Agle card ke liye space
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
    marginLeft: 20,
  },

  // 3. Text Content Container
  textContainer: {
    // Flex 1 ya 1.5 denge taaki yeh available space ka bada hissa le
    flex: 1.5,
    padding: 20,
    zIndex: 1,
    // Height/Width 100% aur hardcoded nahi chahiye
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: SECONDARY_TEXT,
    marginBottom: 5,
    // Font size ko thoda kam ya 'scale' kar sakte hain agar zyada chhota screen ho
    // Example: fontSize: width > 400 ? 24 : 20,
  },
  subtitle: {
    fontSize: 14,
    color: SECONDARY_TEXT,
    marginBottom: 15,
  },
  button: {
    backgroundColor: 'white',
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: PRIMARY_BG,
    fontSize: 16,
    fontFamily: "Poppins-Light",
    // fontWeight: '600',
  },

  // 4. Image Styling (Most critical for responsiveness)
  sausageImage: {
    // Image ki size BANNER_HEIGHT se 10-20% zyada rakhi
    width: BANNER_HEIGHT * 1.1, // Approx 176px if BANNER_HEIGHT is 160
    height: BANNER_HEIGHT * 1.1, // Square image ke liye
    position: 'absolute',
    // Right ko relative to CAROUSEL_ITEM_WIDTH adjust kiya ja sakta hai
    right: -20,
    // Top ko center karne ke liye
    top: -(BANNER_HEIGHT * 1.1 - BANNER_HEIGHT) / 2, // Image height aur banner height ke difference ko adjust kiya
  },

  bannerSection: {
    marginHorizontal: 20,
    marginVertical: 10,
  },

  // Section Headers
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING,
    marginTop: SPACING * 1.5,
    marginBottom: SPACING / 2,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: PRIMARY_TEXT,
    fontFamily: "Poppins-Medium",
    // fontFamily: PRIMARY_FONT,
  },
  viewAllText: {
    fontSize: 14,
    color: ACCENT_COLOR,
    fontWeight: '600',
    textAlign: "center",
    textAlignVertical: "center",
    fontFamily: "Poppins-Light",
    // fontFamily: PRIMARY_FONT,
  },

  rowWrapper: {
    // ColumnWrapperStyle mein side padding nahi dete, bas columns ke beech space manage karte hain.
    // Isliye main rowWrapper ko hatakar spacing FoodCard mein adjust karunga.
    justifyContent: 'space-between',
    paddingHorizontal: SPACING, // Isko wapas le aaya taaki columns ke corners screen se chipke na
    marginBottom: SPACING,
  },
  foodCard: {
    backgroundColor: CARD_BG, // Dark card background
    borderRadius: 18,
    width: '100%',
    // Naya Margin Adjustment: Dono cards ko SPACING/2 ka margin milta hai
    // marginHorizontal: 5,
    // MaxWidth set karna zaroori hai agar rowWrapper mein space-between use ho raha ho
    maxWidth: (width - SPACING * 3) / 2, // Width - (Left Padding + Right Padding + Middle Space) / 2

    // Shadow for Dark Theme contrast
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
      },
      android: { elevation: 8 }, // Elevation increased for better dark mode visibility
    }),
    padding: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: 10,
    right: 10,
    // Opaque background for clarity over the image
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 15, // Zyada rounded corners
    paddingHorizontal: 8,
    paddingVertical: 4,
    zIndex: 1,
  },
  ratingText: {
    color: '#FFD700', // Gold color for rating number
    fontSize: 12,
    textAlign: "center",
    textAlignVertical: "center",
    marginLeft: 4, // Thoda zyada space icon se
    fontWeight: 'bold',
    fontFamily: "Poppins-Light",
    // fontFamily: PRIMARY_FONT,
  },
  foodImage: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 15,
    marginBottom: 8,
  },
  foodTitle: {
    fontSize: width * 0.045, // Thoda chhota kiya taaki fit ho
    fontWeight: 'bold',
    color: PRIMARY_TEXT,
    marginBottom: 5,
    fontFamily: "Poppins-Medium",
    // fontFamily: PRIMARY_FONT,
  },
  foodDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8, // Thoda zyada space price row se
  },
  foodDetailText: {
    fontSize: 10,
    color: SECONDARY_TEXT,
    paddingLeft: 2,
    fontFamily: "Poppins-Light",
    // fontFamily: PRIMARY_FONT,
  },
  foodPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
  },
  foodPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_TEXT,
    fontFamily: "Poppins-Light",
    // fontStyle:"italic"
    // fontFamily: PRIMARY_FONT,
  },
  addtocartButton: {
    backgroundColor: ACCENT_COLOR, // Bright accent color
    borderRadius: 12,
    padding: 8, // Button ko square shape mein maintain kiya
  },

  // Recommended Cards
  recommendedList: {
    paddingHorizontal: SPACING,
  },
  recommendedCard: {
    backgroundColor: CARD_BG,
    borderRadius: 15,
    marginRight: SPACING,
    padding: 10,
    width: width * 0.28,
    alignItems: 'center',
  },
  recommendedImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 5,
  },
  recommendedTitle: {
    fontSize: width * 0.045,
    color: PRIMARY_TEXT,
    textAlign: 'center',
    marginTop: 5,
    fontWeight: '600',
    fontFamily: "Poppins-Light",
    // fontFamily: PRIMARY_FONT,
  },

  // --- Empty Component Styles ---
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  emptyIcon: {
    fontSize: 50,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 18,
    color: "white",
    fontWeight: '700',
    textAlign: 'center',
  },
  suggestionText: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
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

export default HomeScreen;
