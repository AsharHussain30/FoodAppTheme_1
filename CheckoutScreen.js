import React, { useCallback, useState } from "react";
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    ScrollView,
    Modal, // Modal component import kiya
    Pressable,
    Dimensions, // Modal ke andar buttons ke liye
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useFonts } from 'expo-font';
import { useCart } from "./CartContext";

// import CustomTopBar from "../custom/CustomTopBar";
// import { useProductStorage } from "./useProductStorage";
// import { useNavigation, useFocusEffect } from "@react-navigation/native";


// --- Colors for Enhanced Dark Theme ---
const PRIMARY_BG = '#121212'; // Deep Dark Background
const CARD_BG = '#282828'; // Card/Component Background
const ACCENT_COLOR = '#FF4500'; // Bright Orange/Red Accent
const PRIMARY_TEXT = '#FFFFFF';
const SECONDARY_TEXT = '#B0B0B0';
const SPACING = 16;

// --- Static Data (American details ke mutabiq) ---
const mockAddress = {
    street: "742 Evergreen Terrace",
    city: "Springfield, OR 97477",
    name: "M. Smith",
    phone: "(555) 123-4567",
};

// Dummy Payment Method
const mockPayment = {
    type: "Cash On Delivery",
};

const CheckoutScreen = ({ navigate }) => {
    //   const { deleteAllCarts, isLoading } = useProductStorage();
    //   const navigate = useNavigation();
    // Hum yahan cartItemDetails ko use kar rahe hain, jaisa ki aapke pichle code mein tha.

    const { cartItems, removeAllFromCart } = useCart();
    const cartItemDetails = cartItems;

    // console.log(params,"CartItems");

    // State for Modals
    const [showConfirmationModal, setShowConfirmationModal] = useState(false); // Pehla modal (Confirm Order)
    const [showSuccessModal, setShowSuccessModal] = useState(false); // Doosra modal (Order Success)

    // Delivery Fee
    const DELIVERY_FEE = 5.0;

    // Cart items aur total ko calculate karein
    const calculateSubtotal = () => {
        return cartItemDetails
            .reduce((sum, item) => sum + item.price * item.quantity, 0)
            .toFixed(2);
    };

    const calculateGrandTotal = () => {
        const subtotal = parseFloat(calculateSubtotal());
        return (subtotal + DELIVERY_FEE).toFixed(2);
    };

    const subtotal = calculateSubtotal();
    const grandTotal = calculateGrandTotal();

    // Focus effect on Cart Load (CartScreen ki tarah)
    //   useFocusEffect(
    //     useCallback(() => {
    //       return () => {};
    //     }, [])
    //   );

    const [fontsLoaded] = useFonts({
        // Yahan apni custom fonts ki mapping dein
        'Poppins-Medium': require('./assets/fonts/Poppins-Medium.ttf'),
        'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
        'Poppins-Light': require('./assets/fonts/Poppins-Light.ttf'),
    });

    const [isLoading, setIsLoading] = useState(false)
    // Agar cart khali ho aur user check out karne ki koshish kare
    // if (isLoading || cartItemDetails.length === 0) {
    //     return (
    //         <>
    //             {/* <CustomTopBar title="Checkout" /> */}
    //             <View style={[styles.container, styles.centerContent]}>
    //                 <Feather name="shopping-cart" size={80} color="#ccc" />
    //                 <Text style={styles.emptyText}>Cart is Empty!</Text>
    //                 <Text style={styles.emptySubText}>Please add items to proceed.</Text>
    //             </View>
    //         </>
    //     );
    // }

    // --- 1. Order Confirmation aur Cart Clearing ---
    const confirmOrder = async () => {
        // 1. Confirmation Modal band karein
        setShowConfirmationModal(false);

        // 2. Cart ko permanent empty karein
        // await deleteAllCarts();
        console.log("Cart cleared permanently after order confirmation.");

        // 3. Success Modal dikhao
        setShowSuccessModal(true);
    };

    // --- 2. Final Navigation ---
    const goToHomeScreen = () => {
        // Success Modal band karein
        setShowSuccessModal(false);
        removeAllFromCart();
        // Home Screen par navigate karein
        // MainTabs aur HomeTab aapke Navigation structure par depend karta hai.
        navigate("Home");
    }

    // Place Order Button click
    const handlePlaceOrder = () => {
        // Confirmation modal dikhao
        setShowConfirmationModal(true);
    };

    const { width, height } = Dimensions.get("window");

    return (
        <>
            <View style={styles.container}>
                {/* <CustomTopBar title="Checkout" showBackButton={true} /> */}
                <View style={styles.header}>
                    <Text style={[styles.pageTitle, {
                        fontSize: width < 375 ? 24 : 28
                    }]}>My Checkout</Text>
                    <TouchableOpacity onPress={() => navigate('Cart')} style={{ padding: 5 }}>
                        <Icon name="arrow-left" size={
                            width < 375 ? 20 : 24
                        } color={SECONDARY_TEXT} />
                    </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} style={{ padding: 10 }}>
                    {/* --- 1. Delivery Address --- */}
                    <View style={styles.card}>
                        <View style={styles.cardHeader}>
                            <Text style={styles.cardTitle}>Delivery Address</Text>
                            <TouchableOpacity>
                                <Text style={styles.changeText}>Change</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.addressBox}>
                            <Ionicons
                                name="location-outline"
                                size={20}
                                color="#fba519"
                                style={{ marginRight: 10 }}
                            />
                            <View>
                                <Text style={styles.addressName}>{mockAddress.name}</Text>
                                <Text style={styles.addressDetail}>{mockAddress.street}</Text>
                                <Text style={styles.addressDetail}>{mockAddress.city}</Text>
                            </View>
                        </View>
                    </View>

                    {/* --- 2. Payment Method --- */}
                    <View style={styles.card}>
                        <View style={styles.cardHeader}>
                            <Text style={styles.cardTitle}>Payment Method</Text>
                            <TouchableOpacity>
                                <Text style={styles.changeText}>Change</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.paymentBox}>
                            <Ionicons
                                name="card-outline"
                                size={20}
                                color={PRIMARY_TEXT}
                                style={{ marginRight: 10 }}
                            />
                            <Text style={styles.paymentText}>
                                {mockPayment.type}
                            </Text>
                        </View>
                    </View>

                    {/* --- 3. Order Summary (CartScreen ki tarah) --- */}
                    <View style={[styles.card, styles.summaryCard]}>
                        <Text style={styles.cardTitle}>Order Summary</Text>
                        <View style={styles.totalRow}>
                            <Text style={styles.totalText}>
                                Subtotal ({cartItemDetails.length} items)
                            </Text>
                            <Text style={styles.totalAmount}>${subtotal}</Text>
                        </View>

                        <View style={styles.totalRow}>
                            <Text style={styles.totalText}>Delivery Fee</Text>
                            <Text style={styles.totalAmount}>${DELIVERY_FEE.toFixed(2)}</Text>
                        </View>

                        <View style={[styles.totalRow, styles.grandTotalRow]}>
                            <Text style={styles.grandTotalText}>Grand Total</Text>
                            <Text style={styles.grandTotalAmount}>${grandTotal}</Text>
                        </View>
                    </View>
                </ScrollView>
            </View>

            {/* --- Place Order Button (Fixed at the bottom) --- */}
            <View style={styles.fixedBottom}>
                <TouchableOpacity
                    style={styles.placeOrderButton}
                    onPress={handlePlaceOrder}
                >
                    <Text style={styles.placeOrderButtonText}>
                        Place Order: ${grandTotal}
                    </Text>
                </TouchableOpacity>
            </View>

            {/* ------------------------------------------------------------------ */}
            {/* --- MODAL 1: Custom Confirmation Modal (Pehle wala) --- */}
            {/* ------------------------------------------------------------------ */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={showConfirmationModal}
                onRequestClose={() => {
                    setShowConfirmationModal(false);
                }}
            >
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Text style={styles.modalTitle}>Confirm Order</Text>
                        <Text style={styles.modalText}>
                            Please confirm the order of ${grandTotal} for delivery to {mockAddress.name}.
                        </Text>
                        <View style={styles.modalButtonContainer}>
                            <Pressable
                                style={[styles.modalButton, styles.buttonCancel]}
                                onPress={() => setShowConfirmationModal(false)}
                            >
                                <Text style={styles.textStyle}>Cancel</Text>
                            </Pressable>
                            <Pressable
                                style={[styles.modalButton, styles.buttonConfirm]}
                                onPress={confirmOrder} // Ab yeh success modal ko call karega
                            >
                                <Text style={styles.textStyle}>Yes, Confirm!</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* ------------------------------------------------------------------ */}
            {/* --- MODAL 2: Order Success Modal (Naya Modal) --- */}
            {/* {------------------------------------------------------------------} */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={showSuccessModal}
                onRequestClose={goToHomeScreen} // Back button press par bhi home chala jaye
            >
                <View style={styles.centeredView}>
                    <View style={styles.successModalView}>
                        <Ionicons name="checkmark-circle" size={80} color="#53db87" />
                        <Text style={styles.successTitle}>Order Placed Successfully!</Text>
                        <Text style={styles.successText}>
                            Your order #{Math.floor(Math.random() * 100000) + 10000} has been placed.
                            You will receive an email confirmation shortly.
                        </Text>
                        <Pressable
                            style={[styles.modalButton, styles.successButton]}
                            onPress={goToHomeScreen} // Home Screen par jayega
                        >
                            <Text style={styles.textStyle}>Back to Home</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
        </>
    );
};

// ---------------------------------------------------
// Stylesheet
// ---------------------------------------------------

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: PRIMARY_BG,
        position: "absolute",
        height: "100%",
        width: "100%",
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
    centerContent: {
        justifyContent: "center",
        alignItems: "center",
    },
    emptyText: {
        fontSize: 20,
        fontWeight: "bold",
        color: PRIMARY_TEXT,
        marginTop: 20,
    },
    emptySubText: {
        fontSize: 12,
        color: SECONDARY_TEXT,
        marginTop: 5,
        textAlign: "center",
    },

    // --- Card Styles ---
    card: {
        backgroundColor: CARD_BG,
        borderRadius: 10,
        padding: 15,
        marginVertical: 8,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: PRIMARY_TEXT,
        letterSpacing: 0.8,
    },
    changeText: {
        fontSize: 14,
        color: "#fba519",
        fontWeight: "600",
    },

    // --- Address Box ---
    addressBox: {
        flexDirection: "row",
        alignItems: "flex-start",
        borderTopWidth: 1,
        borderTopColor: "#eee",
        paddingTop: 10,
    },
    addressName: {
        fontSize: 14,
        fontWeight: "600",
        color: PRIMARY_TEXT,
        fontWeight: "600",
    },
    addressDetail: {
        fontSize: 12,
        color: SECONDARY_TEXT,
        marginTop: 2,
    },

    // --- Payment Box ---
    paymentBox: {
        flexDirection: "row",
        alignItems: "center",
        borderTopWidth: 1,
        borderTopColor: "#eee",
        paddingTop: 10,
    },
    paymentText: {
        fontSize: 12,
        color: PRIMARY_TEXT,
    },

    // --- Summary Styles (Copied from CartScreen) ---
    summaryCard: {
        marginBottom: 100, // Fixed bottom button ke liye space
    },
    totalRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 5,
        borderTopWidth: 1,
        borderTopColor: "#eee",
        marginTop: 5,
        paddingTop: 10,
    },
    totalText: {
        fontSize: 12,
        color: SECONDARY_TEXT,
        fontWeight: "400",
        letterSpacing: 0.8,
    },
    totalAmount: {
        fontSize: 12,
        fontWeight: "500",
        color: PRIMARY_TEXT,
        letterSpacing: 0.8,
    },
    grandTotalRow: {
        borderTopWidth: 1,
        borderTopColor: "#ccc",
        paddingTop: 10,
        marginTop: 5,
    },
    grandTotalText: {
        fontSize: 14,
        fontWeight: "600",
        color: PRIMARY_TEXT,
        letterSpacing: 0.8,
    },
    grandTotalAmount: {
        fontSize: 14,
        fontWeight: "600",
        letterSpacing: 0.8,
        color: "#fba519",
    },

    // --- Fixed Bottom Button ---
    fixedBottom: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: 10,
        elevation: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    placeOrderButton: {
        backgroundColor: ACCENT_COLOR,
        borderRadius: 30,
        paddingVertical: 15,
        marginTop: 15,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeOrderButtonText: {
        color: PRIMARY_TEXT,
        fontFamily: "Poppins-Light",
        fontSize: 18,
        fontWeight: 'bold',
    },

    // --- Common Modal Styles ---
    centeredView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.5)", // Dim background
    },
    modalView: {
        margin: 20,
        backgroundColor: CARD_BG,
        borderRadius: 15,
        padding: 25,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        width: "80%",
    },
    modalTitle: {
        marginBottom: 10,
        textAlign: "center",
        fontSize: 18,
        fontWeight: "bold",
        color: PRIMARY_TEXT,
    },
    modalText: {
        marginBottom: 20,
        textAlign: "center",
        fontSize: 14,
        color: SECONDARY_TEXT,
    },
    modalButtonContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        marginTop: 10,
    },
    modalButton: {
        borderRadius: 8,
        padding: 10,
        elevation: 2,
        flex: 1,
        marginHorizontal: 5,
        alignItems: "center",
        justifyContent: "center",
    },
    buttonCancel: {
        backgroundColor: SECONDARY_TEXT,
    },
    buttonConfirm: {
        backgroundColor: ACCENT_COLOR,
    },
    textStyle: {
        color: "white",
        fontWeight: "bold",
        textAlign: "center",
    },

    // --- Success Modal Specific Styles ---
    successModalView: {
        margin: 20,
        backgroundColor: CARD_BG,
        borderRadius: 15,
        padding: 30,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        width: "85%",
    },
    successTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: PRIMARY_TEXT, // Dark green color
        marginTop: 15,
        marginBottom: 10,
        textAlign: 'center',
    },
    successText: {
        fontSize: 14,
        color: SECONDARY_TEXT,
        textAlign: 'center',
        marginBottom: 25,
    },
    successButton: {
        backgroundColor: ACCENT_COLOR, // Green button for success
        width: '100%',
        padding: 12,
        marginTop: 10,
    }
});

export default CheckoutScreen;