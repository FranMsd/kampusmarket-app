import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../hooks/useTheme';
import { useMinDelay } from '../hooks/useMinDelay';

import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import WishlistScreen from '../screens/WishlistScreen';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import AboutScreen from '../screens/AboutScreen';

const RootStack = createNativeStackNavigator();
const HomeStackNav = createNativeStackNavigator();
const ProfileStackNav = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack bersarang di dalam tab "Home": Katalog -> Detail Produk.
function HomeStack() {
  return (
    <HomeStackNav.Navigator screenOptions={{ headerShown: false }}>
      <HomeStackNav.Screen name="HomeCatalog" component={HomeScreen} />
      <HomeStackNav.Screen name="ProductDetail" component={ProductDetailScreen} />
    </HomeStackNav.Navigator>
  );
}

// Stack bersarang di dalam tab "Profile": Profil -> Settings -> About.
// Dengan begini, tab bar tetap terlihat di ProfileMain, tapi otomatis
// tersembunyi (native-stack push) saat masuk ke Settings/About.
function ProfileStack() {
  return (
    <ProfileStackNav.Navigator screenOptions={{ headerShown: false }}>
      <ProfileStackNav.Screen name="ProfileMain" component={ProfileScreen} />
      <ProfileStackNav.Screen name="Settings" component={SettingsScreen} />
      <ProfileStackNav.Screen name="About" component={AboutScreen} />
    </ProfileStackNav.Navigator>
  );
}

const TAB_ICONS = {
  Home: { active: 'storefront', inactive: 'storefront-outline' },
  Wishlist: { active: 'heart', inactive: 'heart-outline' },
  Cart: { active: 'bag-handle', inactive: 'bag-handle-outline' },
  Profile: { active: 'person-circle', inactive: 'person-circle-outline' },
};

const TAB_LABELS = {
  Home: 'Home',
  Wishlist: 'Wishlist',
  Cart: 'Keranjang',
  Profile: 'Profil',
};

// Menu utama berbentuk tab di bawah layar — hanya bisa diakses
// setelah pengguna login.
function MainTabs() {
  const { colors } = useTheme();
  const { totalItems } = useCart();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.stampOrange,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.line,
          borderTopWidth: 1.5,
          borderStyle: 'dashed',
          height: 64,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
        tabBarBadgeStyle: {
          backgroundColor: colors.stampRed,
          fontSize: 10,
        },
        tabBarIcon: ({ focused, color, size }) => {
          const icon = TAB_ICONS[route.name];
          return (
            <Ionicons
              name={focused ? icon.active : icon.inactive}
              size={size ? size - 2 : 20}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} options={{ title: TAB_LABELS.Home }} />
      <Tab.Screen
        name="Wishlist"
        component={WishlistScreen}
        options={{ title: TAB_LABELS.Wishlist }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: TAB_LABELS.Cart,
          tabBarBadge: totalItems > 0 ? totalItems : undefined,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStack}
        options={{ title: TAB_LABELS.Profile }}
      />
    </Tab.Navigator>
  );
}

// Root: Splash -> (Login | MainTabs). Selama sesi tersimpan sedang
// dicek (isBootstrapping), Splash Screen tetap tampil. Setelah itu,
// pengguna WAJIB login dulu sebelum bisa mengakses menu utama — kecuali
// sesi login sebelumnya masih tersimpan di AsyncStorage.
export default function RootNavigator() {
  const { isLoggedIn, isBootstrapping } = useAuth();
  const { isReady: themeReady } = useTheme();
  const minSplashElapsed = useMinDelay(1100);

  const showSplash = isBootstrapping || !themeReady || !minSplashElapsed;

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      {isLoggedIn ? (
        <RootStack.Screen name="MainTabs" component={MainTabs} />
      ) : (
        <RootStack.Screen name="Login" component={LoginScreen} />
      )}
    </RootStack.Navigator>
  );
}
