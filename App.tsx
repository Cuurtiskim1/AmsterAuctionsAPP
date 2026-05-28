import { useState } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import { Text } from 'react-native'
import LotsScreen from './screens/LotsScreen'
import LotDetailScreen from './screens/LotDetailScreen'
import LoginScreen from './screens/LoginScreen'
import SellScreen from './screens/SellScreen'
import MoreScreen from './screens/MoreScreen'
import TermsScreen from './screens/TermsScreen'
import PrivacyScreen from './screens/PrivacyScreen'
import PaymentScreen from './screens/PaymentScreen'
import SplashScreen from './screens/SplashScreen'

const Tab = createBottomTabNavigator()
const Stack = createNativeStackNavigator()
const R = '#4A0020'

function LotsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#FFFFFF' }, headerTintColor: R, headerTitleStyle: { fontWeight: 'bold' } }}>
      <Stack.Screen name="Lots" component={LotsScreen} options={{ title: 'Live Auctions' }} />
      <Stack.Screen name="LotDetail" component={LotDetailScreen} options={{ title: '' }} />
    </Stack.Navigator>
  )
}

function MoreStack() {
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#FFFFFF' }, headerTintColor: R, headerTitleStyle: { fontWeight: 'bold' } }}>
      <Stack.Screen name="MoreHome" component={MoreScreen} options={{ title: 'More' }} />
      <Stack.Screen name="Terms" component={TermsScreen} options={{ title: 'Terms of Service' }} />
      <Stack.Screen name="Privacy" component={PrivacyScreen} options={{ title: 'Privacy Policy' }} />
      <Stack.Screen name="Payment" component={PaymentScreen} options={{ title: 'Payment Method' }} />
    </Stack.Navigator>
  )
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true)

  if (showSplash) return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SplashScreen onFinish={() => setShowSplash(false)} />
    </SafeAreaProvider>
  )

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ tabBarActiveTintColor: R, tabBarInactiveTintColor: '#888888', headerShown: false, tabBarStyle: { borderTopColor: '#E0E0E0' } }}>
          <Tab.Screen name="Auctions" component={LotsStack} options={{ tabBarLabel: 'Auctions', tabBarIcon: () => <Text style={{ fontSize: 18 }}>🍷</Text> }} />
          <Tab.Screen name="Sell" component={SellScreen} options={{ tabBarLabel: 'Sell', tabBarIcon: () => <Text style={{ fontSize: 18 }}>💰</Text>, headerShown: true, headerStyle: { backgroundColor: '#FFFFFF' }, headerTintColor: R, headerTitle: 'Sell Your Collection' }} />
          <Tab.Screen name="Account" component={LoginScreen} options={{ tabBarLabel: 'Account', tabBarIcon: () => <Text style={{ fontSize: 18 }}>👤</Text>, headerShown: true, headerStyle: { backgroundColor: '#FFFFFF' }, headerTintColor: R, headerTitle: 'My Account' }} />
          <Tab.Screen name="More" component={MoreStack} options={{ tabBarLabel: 'More', tabBarIcon: () => <Text style={{ fontSize: 18 }}>☰</Text> }} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  )
}
