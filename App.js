import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  StatusBar,
  Dimensions,
} from 'react-native';
import HomeScreen from './HomeScreen';
import ProductDetailScreen from './ProductScreen';
import ProfileScreen from './ProfileScreen';
import CartScreen from './CartScreen';
import FavouriteScreen from './FavouriteScreen';
import Orders from './Orders';
import Bookmark from './Bookmark';
import { CartProvider } from './CartContext';
import { FavouritesProvider } from './FavouriteContext';
import CheckoutScreen from './CheckoutScreen';

const PRIMARY_BG = '#121212'; // Deep Dark Background
const screen = Dimensions.get('screen'); //Full Size Of Display
const window = Dimensions.get('window'); // After Status Bar Bottom Bar Remove Size
let total = screen.height - window.height;
console.log('Dimensions:', total / 2);
const App = () => {

  const [currentScreen, setCurrentScreen] = useState('Home');
  const [screenParams, setScreenParams] = useState({});

  /**
   * Navigation function to change the screen state.
   * @param {string} screenName - The name of the screen to navigate to ('Home', 'Details', 'Profile').
   * @param {object} params - Optional data to pass to the next screen.
   */
  const navigate = (screenName, params = {}) => {
    setScreenParams(params);
    setCurrentScreen(screenName);
    console.log(`Navigating to: ${screenName} with params:`, params);
  };

  /**
   * Conditional Rendering (The Core of the system)
   * Decide which component to render based on the currentScreen state.
   */
  const renderScreen = () => {
    switch (currentScreen) {
      case 'Home':
        return <HomeScreen navigate={navigate} />;
      case 'Details':
        return (
          <ProductDetailScreen navigate={navigate} params={screenParams} />
        );
      case 'Orders':
        return <Orders navigate={navigate} />;
      case 'Cart':
        return <CartScreen navigate={navigate} />;
      case 'Checkout':
        return <CheckoutScreen navigate={navigate} />;
      case 'Bookmark':
        return <Bookmark navigate={navigate} />;
      case 'Profile':
        return <ProfileScreen navigate={navigate} />;
      case 'Favourite':
        return <FavouriteScreen navigate={navigate} />;
      default:
        return <Text style={{ color: 'red' }}>Screen Not Found</Text>;
    }
  };

  return (
    <CartProvider>
      <FavouritesProvider>
        <SafeAreaView style={appStyles.container}>
          <StatusBar
            barStyle="dark-content"
            backgroundColor={PRIMARY_BG}
            hidden
            // barStyle={{ height: 20 }}
          />
          {renderScreen()}
        </SafeAreaView>
      </FavouritesProvider>
    </CartProvider>
  );
};

const appStyles = StyleSheet.create({
  container: {
    // height: screen.height,
    // width:screen.width,
    backgroundColor: PRIMARY_BG,
    flex:1,
    paddingBottom: total*1.7,
  },
});

export default App;
