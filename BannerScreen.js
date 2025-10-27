import React, {useRef, useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  FlatList
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useFonts } from 'expo-font';


const { width ,height} = Dimensions.get('window');
const CARD_WIDTH = width * 0.9;
const SPACING = width * 0.05;
const ITEM_SIZE = CARD_WIDTH + SPACING; // Har item ki total jagah

// --- THEME & RESPONSIVE CONSTANTS ---
const PRIMARY_BG = '#121212';     
const PRIMARY_TEXT = '#FFFFFF';   
const SECONDARY_TEXT = '#B0B0B0'; 
const ACCENT_COLOR = '#FF4500';   

const BANNER_HEIGHT = height*0.3;       
const CAROUSEL_ITEM_WIDTH = width; 


// Banner Image URL
const bannerImage = 'https://www.shutterstock.com/image-vector/food-template-restaurant-web-banner-260nw-2168960851.jpg'; 

// const BANNER_DATA = [
//   { id: '1', imageUrl: 'https://www.shutterstock.com/image-vector/food-template-restaurant-web-banner-260nw-2168960851.jpg' },
//   { id: '2', imageUrl: 'https://img.freepik.com/premium-vector/food-social-media-banner-promotion-facebook-cover-design-template_598921-66.jpg?semt=ais_hybrid&w=740&q=80' },
//   { id: '3', imageUrl: 'https://img.freepik.com/free-psd/food-menu-delicious-pizza-facebook-cover-banner-template_106176-2216.jpg?semt=ais_hybrid&w=740&q=80' },
//   // Tum apne banners ke links yahan daal sakte ho
// ];

const BANNER_DATA = [
  {
    id: 'd1',
    title: 'Deals for you',
    subtitle: 'Get $15 off on your first \norder over $80',
    image: require('./assets/barbecue.png'), // Local Image Path
    bgColor: '#1C2833', // Corrected key name
    titleColor: '#F4D03F',
    subTitleColor: '#EAECEE'
  },
  {
    id: 'd2',
    title: 'Weekend Special',
    subtitle: 'Flat 50% OFF on all Pizza \norders above $50',
    image: require('./assets/pizza.png'), 
    bgColor: '#3498DB', // Corrected key name
    titleColor: '#1C2833',
    subTitleColor: '#FFFFFF'

  },
  {
    id: 'd3',
    title: 'Free Delivery',
    subtitle: 'Enjoy free delivery \non all orders today!',
    image: require('./assets/burger.png'), 
    bgColor: '#D35400',
    titleColor: '#FFFFFF',
    subTitleColor: '#F9E79F'
  },
];

// ---------------------------------------------------

const BannerScreen = () => {
  const [activeIndex, setActiveIndex] = useState(0); // State for dot indicator
  const flatListRef = useRef(null); // FlatList ko reference karne ke liye

  // Auto-scroll functionality
  useEffect(() => {
    // Har 5 seconds (5000ms) ke baad scroll karo
    const interval = setInterval(() => {
      let nextIndex = (activeIndex + 1) % BANNER_DATA.length;
      
      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
      
      setActiveIndex(nextIndex);

    }, 5000); // Time adjust kar sakte ho

    return () => clearInterval(interval); // Cleanup on component unmount
  }, [activeIndex]);


  // Jab scroll ho toh activeIndex update karo
  const handleScroll = (event) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    // Pata karo ke konsa index center mein hai
    const index = Math.round(contentOffsetX / ITEM_SIZE);
    setActiveIndex(index);
  };
  
  // --- Individual Banner Card ---
  const renderItem = ({ item,index }) => {
    // <View style={styles.bannerCardWrapper}> 
    //     <View style={styles.bannerCard}>
    //     <Image
    //         source={{ uri: item.imageUrl }}
    //         style={styles.bannerImage}
    //         resizeMode="cover"
    //     />
    //     </View>
    // </View>

     return (
        <View
            style={[
                styles.bannerCardWrapper, 
                { 
                    // 🚨 FIX 1: Using item.bgColor instead of item.bgColor
                    backgroundColor: item.bgColor,
                    // marginLeft:marginLeft
                }
            ]}
        >
            <View style={styles.bannerCard}>
                <Text style={[styles.title,{color:item.titleColor}]} numberOfLines={1}>{item.title}</Text>
                <Text style={[styles.subtitle,{color:item.subTitleColor}]}>{item.subtitle}</Text>
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Order now</Text>
                </TouchableOpacity>
            </View>

            <Image
                source={item.image} 
                style={[styles.productImage,
                  (index == 1 ? {right:-20,top:35} : {right:-5}) 
                ]}
                resizeMode={
                  index == 1 ? "cover" : "contain"
                }
            />
        </View>
    );
  };

  // --- Dot Indicators Component ---
  const Indicator = () => (
    <View style={styles.indicatorContainer}>
      {BANNER_DATA.map((_, index) => (
        <View
          key={index.toString()}
          style={[
            styles.dot,
            { 
              backgroundColor: index === activeIndex ? 
              ACCENT_COLOR : SECONDARY_TEXT, // Active dot ka color change kiya
              width: index === activeIndex ? 20 : 8, // Active dot thora lamba
            },
          ]}
        />
      ))}
    </View>
  );

      const [fontsLoaded] = useFonts({
            // Yahan apni custom fonts ki mapping dein
            'Poppins-Light': require('./assets/fonts/Poppins-Light.ttf'), 
            'Poppins-Medium': require('./assets/fonts/Poppins-Medium.ttf'), 
            'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
        });


  // --- Main Content (FlatList) ---
  return (
    <View style={styles.safeArea}>
      <FlatList
        ref={flatListRef}
        data={BANNER_DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled // Pura card ek saath snap hoga
        snapToInterval={ITEM_SIZE} // Scroll/Snap interval set kiya
        decelerationRate="fast" 
        onScroll={handleScroll}
        scrollEventThrottle={16} // Performance ke liye
        contentContainerStyle={styles.flatListContent} // Padding add kiya
        getItemLayout={(data, index) => ({
            length: ITEM_SIZE,
            offset: ITEM_SIZE * index,
            index,
        })}
      />
      <Indicator />
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    // backgroundColor: '#f5f5f5',
    marginVertical: 10, // Thora space diya upar neeche
  },

  // FlatList Content Container Styles
  flatListContent: {
    paddingHorizontal: SPACING / 2, // Left aur right padding
  },

  // Banner Wrapper Styles (Yeh naya add kiya hai spacing manage karne ke liye)
  bannerCardWrapper: {
    width: width * 0.85,
    marginHorizontal: 2.5, // Har card ke beech mein space
    borderRadius:10,
    padding:10,
  },

  // Banner Styles
  bannerCard: {
    // height: width * 0.37,
    borderRadius: 10,
    overflow: 'hidden',
    // 'marginBottom: 30' yahan se hata diya, ab sirf safeArea mein padding hai
    // backgroundColor: '#1E4620',
  },
  bannerImage: {
    ...StyleSheet.absoluteFillObject,
    height: "110%" // Pehle 110% tha, ab 100% kiya
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    padding: 20,
    justifyContent: 'flex-end', // Text ko neeche dikhane ke liye
  },

    title: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily:"Poppins-Medium",
    // paddingBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    fontFamily:"Poppins-Light",
    // paddingBottom: 15,
  },
  button: {
    backgroundColor: PRIMARY_TEXT, 
    borderRadius: 30,
    marginTop:10,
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
    fontWeight: '600',
  },

  // Product Image Styling
  productImage: {
    width:width*0.4, 
    height:width*0.4,
    position: 'absolute',
    right: -5, 
    top: 30,
  },

  // Indicator Styles (Naye add kiye gaye hain)
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
    // marginBottom: 30, // Neeche se space
  },
  dot: {
    height: 8,
    borderRadius: 5,
    marginHorizontal: 4,
    transition: 'all 0.3s', // Agar web par use ho toh smooth transition
  },
});

export default BannerScreen;