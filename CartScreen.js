import React from 'react';
import { View, Text, StyleSheet, FlatList, StatusBar, TouchableOpacity, Image, SafeAreaView, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// 🚨 NOTE: Replace '../contexts/CartContext' with your actual path
import { useCart } from './CartContext';
import { useFonts } from 'expo-font';

const { width, height } = Dimensions.get("window");

// Theme Variables
const PRIMARY_BG = '#121212';
const CARD_BG = '#282828';
const PRIMARY_TEXT = '#FFFFFF';
const SECONDARY_TEXT = '#B0B0B0';
const ACCENT_COLOR = '#FF4500';
const SPACING = 16;
const SUCCESS_COLOR = '#34A853';

// --- Cart Item Component ---
const CartItemCard = ({ item, updateQuantity, removeFromCart }) => (
    <View style={cartStyles.itemCard}>
        <Image
            source={item.image}
            style={cartStyles.itemImage}
        />
        <View style={cartStyles.infoContainer}>
            <Text style={cartStyles.itemName} numberOfLines={2}>{item.title}</Text>
            <Text style={cartStyles.itemPriceText}>
                ${item.price.toFixed(2)} each
            </Text>
            <Text style={cartStyles.itemSubtotal}>
                Total: ${(item.price * item.quantity).toFixed(2)}
            </Text>
        </View>

        <View style={cartStyles.quantityControl}>
            {/* Decrease Quantity */}
            <TouchableOpacity
                style={cartStyles.qtyButton}
                onPress={() => updateQuantity(item.id, item.quantity - 1)}
            >
                <Icon name="minus" size={width*0.055} color={PRIMARY_TEXT} />
            </TouchableOpacity>

            <Text style={cartStyles.qtyText}>{item.quantity}</Text>

            {/* Increase Quantity */}
            <TouchableOpacity
                style={cartStyles.qtyButton}
                onPress={() => updateQuantity(item.id, item.quantity + 1)}
            >
                <Icon name="plus" size={width*0.055} color={PRIMARY_TEXT} />
            </TouchableOpacity>
        </View>

        {/* Remove Item Button */}
        <TouchableOpacity style={cartStyles.removeButton} onPress={() => removeFromCart(item.id)}>
            <Icon name="close" size={20} color={SECONDARY_TEXT} />
        </TouchableOpacity>
    </View>
);

// --- MAIN CART SCREEN ---
const CartScreen = ({ navigate }) => {
    // 🚨 Get state and functions from the global context
    const { cartItems, cartTotal, removeFromCart, updateQuantity } = useCart();

    const [fontsLoaded] = useFonts({
        // Yahan apni custom fonts ki mapping dein
        'Poppins-Medium': require('./assets/fonts/Poppins-Medium.ttf'),
        'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
        'Poppins-Light': require('./assets/fonts/Poppins-Light.ttf'),
    });

    const renderItem = ({ item }) => (
        <CartItemCard
            item={item}
            updateQuantity={updateQuantity}
            removeFromCart={removeFromCart}
        />
    );

    // Check for empty cart
    if (cartItems.length === 0) {
        return (
            <View style={cartStyles.container}>
                <StatusBar
                    barStyle="light-content"
                    backgroundColor={PRIMARY_BG}
                    hidden
                // barStyle={{ height: 20 }}
                />
                <View style={cartStyles.header}>
                    <Text style={[cartStyles.pageTitle, {
                        fontSize: width < 375 ? 24 : 28
                    }]}>My Cart ({cartItems.length})</Text>
                    <TouchableOpacity onPress={() => navigate('Home')} style={{ padding: 5 }}>
                        <Icon name="home-outline" size={
                            width < 375 ? 20 : 24
                        } color={SECONDARY_TEXT} />
                    </TouchableOpacity>
                </View>
                <View style={cartStyles.emptyContainer}>
                    <Icon name="cart-off" size={80} color={SECONDARY_TEXT} />
                    <Text style={cartStyles.emptyTitle}>Your Cart is Empty</Text>
                    <Text style={cartStyles.emptySubtitle}>
                        Add some delicious items from the menu to get started!
                    </Text>
                    <TouchableOpacity style={cartStyles.browseButton} onPress={() => navigate('Home')}>
                        <Text style={cartStyles.browseButtonText}>Start Shopping</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <SafeAreaView style={cartStyles.container}>
            <View style={cartStyles.header}>
                <Text style={[cartStyles.pageTitle, {
                    fontSize: width < 375 ? 24 : 28
                }]}>My Cart ({cartItems.length})</Text>
                <TouchableOpacity onPress={() => navigate('Home')} style={{ padding: 5 }}>
                    <Icon name="home-outline" size={
                        width < 375 ? 20 : 24
                    } color={SECONDARY_TEXT} />
                </TouchableOpacity>
            </View>

            <FlatList
                data={cartItems}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={cartStyles.listContent}
            />

            {/* --- Cart Summary and Checkout Button --- */}
            <View style={cartStyles.summaryBox}>
                <View style={cartStyles.summaryRow}>
                    <Text style={cartStyles.summaryText}>Subtotal:</Text>
                    <Text style={cartStyles.summaryPrice}>${cartTotal.toFixed(2)}</Text>
                </View>
                <View style={cartStyles.summaryRow}>
                    <Text style={cartStyles.summaryText}>Delivery Fee:</Text>
                    <Text style={cartStyles.summaryPrice}>$5.00</Text>
                </View>
                <View style={[cartStyles.summaryRow, cartStyles.totalRow]}>
                    <Text style={cartStyles.totalText}>Total:</Text>
                    <Text style={cartStyles.totalPrice}>${(cartTotal + 5.00).toFixed(2)}</Text>
                </View>

                <TouchableOpacity onPress={() => {
                    navigate("Checkout");
                }} style={cartStyles.checkoutButton}>
                    <Text style={cartStyles.checkoutButtonText}>Proceed to Checkout</Text>
                    <Icon name="arrow-right" size={20} color={PRIMARY_TEXT} style={{ marginLeft: 10 }} />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

// --- STYLESHEET ---
const cartStyles = StyleSheet.create({
    container: {
        height: '100%',
        width: '100%',
        backgroundColor: PRIMARY_BG,
        position: 'absolute',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACING,
        paddingTop: 10,
        paddingBottom: 5,
        borderBottomWidth: 1,
        borderBottomColor: CARD_BG,
    },
    pageTitle: {
        fontWeight: 'bold',
        color: PRIMARY_TEXT,
        fontFamily: "Poppins-Medium"
    },
    listContent: {
        paddingHorizontal: SPACING,
        paddingVertical: SPACING,
    },

    // --- Item Card Styles ---
    itemCard: {
        flexDirection: 'row',
        backgroundColor: CARD_BG,
        borderRadius: 12,
        marginBottom: 12,
        padding: 10,
        alignItems: 'center',
        position: 'relative',
    },
    itemImage: {
        width: 80,
        height: 80,
        borderRadius: 8,
        marginRight: 10,
    },
    infoContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingRight: 10,
    },
    itemName: {
        fontSize: width*0.042,
        // fontSize: 16,
        fontWeight: '600',
        color: PRIMARY_TEXT,
        fontFamily: "Poppins-Medium",
        // backgroundColor:"red"
    },
    itemPriceText: {
        fontSize: width*0.032,
        color: SECONDARY_TEXT,
        fontFamily: "Poppins-Light",
        marginTop: 7,
        // backgroundColor:"red"
    },
    itemSubtotal: {
        // fontSize: 14,
        fontSize: width*0.034,
        fontWeight: 'bold',
        fontFamily: "Poppins-Light",
        color: ACCENT_COLOR,
        marginTop: 2,
        // backgroundColor:"red"
    },

    // Quantity Controls
    quantityControl: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: PRIMARY_BG,
        borderRadius: 20,
        paddingHorizontal: 2,
        marginTop: 30,
    },
    qtyButton: {
        backgroundColor: ACCENT_COLOR,
        borderRadius: 15,
        padding: 2,
        margin: 2,
    },
    qtyText: {
        color: PRIMARY_TEXT,
        fontSize: width*0.045,
        fontWeight: '600',
        width: width*0.06,
        fontFamily: "Poppins-Light",
        textAlign: 'center',
    },
    removeButton: {
        position: 'absolute',
        top: 5,
        right: 5,
        padding: 5,
    },

    // --- Summary Styles ---
    summaryBox: {
        backgroundColor: CARD_BG,
        padding: SPACING,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        // marginHorizontal: SPACING / 2,
        // marginBottom: 5,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    summaryText: {
        fontSize: 16,
        fontFamily: "Poppins-Light",
        color: SECONDARY_TEXT,
    },
    summaryPrice: {
        fontSize: 16,
        fontFamily: "Poppins-Light",
        color: PRIMARY_TEXT,
    },
    totalRow: {
        borderTopWidth: 1,
        borderTopColor: PRIMARY_BG,
        paddingTop: 10,
        marginTop: 5,
    },
    totalText: {
        fontSize: 18,
        fontWeight: 'bold',
        fontFamily: "Poppins-Light",
        color: PRIMARY_TEXT,
    },
    totalPrice: {
        fontSize: 18,
        fontWeight: 'bold',
        fontFamily: "Poppins-Light",
        color: SUCCESS_COLOR, // Use a success color for the final price
    },
    checkoutButton: {
        backgroundColor: ACCENT_COLOR,
        borderRadius: 30,
        paddingVertical: 15,
        marginTop: 15,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkoutButtonText: {
        color: PRIMARY_TEXT,
        fontFamily: "Poppins-Light",
        fontSize: 18,
        fontWeight: 'bold',
    },

    // --- Empty State Styles ---
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        paddingVertical: 80,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: PRIMARY_TEXT,
        fontFamily: "Poppins-Light",
        marginTop: 15,
        marginBottom: 5,
    },
    emptySubtitle: {
        fontSize: 14,
        color: SECONDARY_TEXT,
        textAlign: 'center',
        fontFamily: "Poppins-Light",
        marginBottom: 20,
    },
    browseButton: {
        backgroundColor: ACCENT_COLOR,
        borderRadius: 30,
        paddingVertical: 12,
        paddingHorizontal: 30,
    },
    browseButtonText: {
        color: PRIMARY_TEXT,
        fontFamily: "Poppins-Light",
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default CartScreen;