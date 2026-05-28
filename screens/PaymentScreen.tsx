import { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView, ActivityIndicator } from 'react-native'
import { StripeProvider, useStripe } from '@stripe/stripe-react-native'
import { supabase } from '../lib/supabase'

const R = '#4A0020'
const STRIPE_KEY = 'pk_test_51TTzPT1cGzFvdVC6u8nWrvb23NNbPjbnJYoATy9QS85mv6JXaLFrmE4TlWSZgzo9U97OApVkFA6BjEqrD5LrdhbS00aeGDolCe'

function PaymentContent() {
  const { initPaymentSheet, presentPaymentSheet } = useStripe()
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [cards, setCards] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [addingCard, setAddingCard] = useState(false)

  useEffect(() => { loadProfile() }, [])

  async function loadProfile() {
    const { data: { user } } = await supabase.auth.getUser()
    setUser(user)
    if (user) {
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      setProfile(data)
      if (data?.stripe_customer_id) {
        await loadCards(data.stripe_customer_id)
      }
    }
    setLoading(false)
  }

  async function loadCards(customerId: string) {
    try {
      const res = await fetch(`https://amster-auctions.vercel.app/api/stripe/list-cards?customerId=${customerId}`)
      const data = await res.json()
      if (data.cards) setCards(data.cards)
    } catch {}
  }

  async function handleAddCard() {
    if (!user) { Alert.alert('Login Required', 'Please log in first'); return }
    setAddingCard(true)
    try {
      const res = await fetch('https://amster-auctions.vercel.app/api/stripe/setup-intent', { method: 'POST' })
      const { clientSecret, customerId, error: apiError } = await res.json()
      if (apiError) { Alert.alert('Error', apiError); setAddingCard(false); return }

      const { error: initError } = await initPaymentSheet({
        setupIntentClientSecret: clientSecret || undefined,
        paymentIntentClientSecret: undefined,
        merchantDisplayName: 'AmsterAuctions',
        style: 'alwaysLight',
      })

      if (initError) { Alert.alert('Error', initError.message); setAddingCard(false); return }

      const { error: presentError } = await presentPaymentSheet()
      if (presentError) {
        if (presentError.code !== 'Canceled') Alert.alert('Error', presentError.message)
      } else {
        await supabase.from('profiles').upsert({ id: user.id, stripe_customer_id: customerId, email: user.email })
        Alert.alert('Success', 'Payment method added!')
        await loadProfile()
      }
    } catch (err) {
      Alert.alert('Error', 'Something went wrong. Please try again.')
    }
    setAddingCard(false)
  }

  async function handleSetDefault(cardId: string) {
    if (!profile?.stripe_customer_id) return
    try {
      await fetch('https://amster-auctions.vercel.app/api/stripe/set-default', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerId: profile.stripe_customer_id, paymentMethodId: cardId })
      })
      await supabase.from('profiles').update({ payment_method_id: cardId }).eq('id', user.id)
      Alert.alert('Success', 'Default card updated!')
      await loadProfile()
    } catch {
      Alert.alert('Error', 'Could not update default card')
    }
  }

  if (loading) return <View style={styles.center}><ActivityIndicator color={R} /></View>

  if (!user) return (
    <View style={styles.center}>
      <Text style={styles.emoji}>🔒</Text>
      <Text style={styles.title}>Login Required</Text>
      <Text style={styles.sub}>Please log in to manage your payment methods.</Text>
    </View>
  )

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTag}>WALLET</Text>
        <Text style={styles.headerTitle}>Payment <Text style={styles.headerTitleRed}>Methods</Text></Text>
        <Text style={styles.headerSub}>Required to bid. Only charged if you win.</Text>
      </View>

      <View style={styles.body}>
        {cards.length > 0 ? (
          <View style={styles.cardsSection}>
            <Text style={styles.sectionTitle}>YOUR CARDS</Text>
            {cards.map((card, i) => (
              <View key={card.id} style={[styles.cardItem, card.id === profile?.payment_method_id && styles.cardItemDefault]}>
                <View style={styles.cardLeft}>
                  <Text style={styles.cardBrand}>{card.card.brand.toUpperCase()}</Text>
                  <Text style={styles.cardNumber}>•••• •••• •••• {card.card.last4}</Text>
                  <Text style={styles.cardExpiry}>Expires {card.card.exp_month}/{card.card.exp_year}</Text>
                </View>
                <View style={styles.cardRight}>
                  {card.id === profile?.payment_method_id ? (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultBadgeText}>DEFAULT</Text>
                    </View>
                  ) : (
                    <TouchableOpacity style={styles.setDefaultBtn} onPress={() => handleSetDefault(card.id)}>
                      <Text style={styles.setDefaultText}>Set Default</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.noCard}>
            <Text style={styles.noCardEmoji}>💳</Text>
            <Text style={styles.noCardTitle}>No Payment Method</Text>
            <Text style={styles.noCardSub}>Add a card to start bidding on lots.</Text>
          </View>
        )}

        <TouchableOpacity style={[styles.btn, addingCard && { opacity: 0.7 }]} onPress={handleAddCard} disabled={addingCard}>
          {addingCard ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.btnText}>+ ADD NEW CARD</Text>}
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>How payments work</Text>
          <Text style={styles.infoText}>• Your card is saved securely by Stripe</Text>
          <Text style={styles.infoText}>• No charge when adding your card</Text>
          <Text style={styles.infoText}>• Only charged if you win an auction</Text>
          <Text style={styles.infoText}>• 18% buyer's premium + 2% card fee + NY tax</Text>
        </View>

        <Text style={styles.secureText}>🔒 Secured by Stripe · 256-bit SSL encryption</Text>
      </View>
    </ScrollView>
  )
}

export default function PaymentScreen() {
  return (
    <StripeProvider publishableKey={STRIPE_KEY}>
      <PaymentContent />
    </StripeProvider>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  emoji: { fontSize: 48, marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '700', color: '#111111', marginBottom: 8 },
  sub: { fontSize: 14, color: '#666666', textAlign: 'center', lineHeight: 20 },
  header: { backgroundColor: '#111111', padding: 32, paddingTop: 60 },
  headerTag: { fontSize: 10, letterSpacing: 3, color: '#FFFFFF', marginBottom: 12 },
  headerTitle: { fontSize: 32, fontWeight: '900', color: '#FFFFFF', marginBottom: 8 },
  headerTitleRed: { color: R, fontStyle: 'italic' },
  headerSub: { fontSize: 14, color: '#888888', fontStyle: 'italic' },
  body: { padding: 20 },
  cardsSection: { marginBottom: 20 },
  sectionTitle: { fontSize: 10, letterSpacing: 2, color: '#888888', marginBottom: 12 },
  cardItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#E0E0E0', padding: 16, marginBottom: 8, backgroundColor: '#FAFAFA' },
  cardItemDefault: { borderColor: R, backgroundColor: '#FFF8F8' },
  cardLeft: {},
  cardBrand: { fontSize: 12, fontWeight: '700', color: '#111111', marginBottom: 2 },
  cardNumber: { fontSize: 15, color: '#111111', marginBottom: 2 },
  cardExpiry: { fontSize: 12, color: '#888888' },
  cardRight: {},
  defaultBadge: { backgroundColor: R, paddingHorizontal: 10, paddingVertical: 4 },
  defaultBadgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  setDefaultBtn: { borderWidth: 1, borderColor: R, paddingHorizontal: 10, paddingVertical: 4 },
  setDefaultText: { color: R, fontSize: 11, fontWeight: '600' },
  noCard: { alignItems: 'center', padding: 32 },
  noCardEmoji: { fontSize: 48, marginBottom: 12 },
  noCardTitle: { fontSize: 18, fontWeight: '700', color: '#111111', marginBottom: 8 },
  noCardSub: { fontSize: 14, color: '#666666', textAlign: 'center' },
  btn: { backgroundColor: R, padding: 16, alignItems: 'center', marginBottom: 24 },
  btnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 12, letterSpacing: 2 },
  infoBox: { backgroundColor: '#F9F5F5', borderWidth: 1, borderColor: '#E8D5D5', padding: 20, marginBottom: 16 },
  infoTitle: { fontSize: 14, fontWeight: '700', color: '#111111', marginBottom: 12 },
  infoText: { fontSize: 13, color: '#555555', lineHeight: 24 },
  secureText: { fontSize: 11, color: '#AAAAAA', textAlign: 'center', marginBottom: 20 },
})
