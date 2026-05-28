import { useState, useEffect } from 'react'
import { View, Text, Image, ScrollView, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native'
import { supabase } from '../lib/supabase'

const R = '#4A0020'

export default function LotDetailScreen({ route }: any) {
  const { lot: initialLot } = route.params
  const [lot, setLot] = useState(initialLot)
  const [bidAmount, setBidAmount] = useState('')
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))

    const channel = supabase
      .channel('lot-' + lot.id)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'lots', filter: 'id=eq.' + lot.id }, (payload: any) => {
        setLot((prev: any) => ({ ...prev, current_bid: payload.new.current_bid, bid_count: payload.new.bid_count }))
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [])

  async function handleBid() {
    if (!user) { Alert.alert('Login required', 'Please log in to place a bid'); return }
    if (!bidAmount || parseInt(bidAmount) <= lot.current_bid) {
      Alert.alert('Invalid bid', `Bid must be higher than $${lot.current_bid.toLocaleString()}`)
      return
    }
    setLoading(true)
    const { error } = await supabase.from('bids').insert({ lot_id: lot.id, user_id: user.id, amount: parseInt(bidAmount) })
    if (error) { Alert.alert('Error', error.message) }
    else {
      await supabase.from('lots').update({ current_bid: parseInt(bidAmount), bid_count: lot.bid_count + 1 }).eq('id', lot.id)
      Alert.alert('Success!', `Bid of $${parseInt(bidAmount).toLocaleString()} placed successfully`)
      setBidAmount('')
    }
    setLoading(false)
  }

  const estTotal = Math.round(lot.current_bid * 1.18 * 1.02 * 1.08875)

  return (
    <ScrollView style={styles.container}>
      {lot.image_url ? (
        <Image source={{ uri: lot.image_url }} style={styles.image} resizeMode="contain" />
      ) : (
        <View style={styles.imagePlaceholder} />
      )}
      <View style={styles.body}>
        <Text style={styles.region}>{lot.region}</Text>
        <Text style={styles.title}>{lot.title}</Text>
        <Text style={styles.vintage}>{lot.vintage}</Text>
        <Text style={styles.description}>{lot.description}</Text>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>ESTIMATE</Text>
            <Text style={styles.statValue}>${lot.estimate_low?.toLocaleString()} - ${lot.estimate_high?.toLocaleString()}</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>TOTAL BIDS</Text>
            <Text style={styles.statValue}>{lot.bid_count}</Text>
          </View>
        </View>

        <View style={styles.currentBidBox}>
          <Text style={styles.currentBidLabel}>CURRENT BID</Text>
          <Text style={styles.currentBidAmount}>${lot.current_bid.toLocaleString()}</Text>
          <Text style={styles.estTotal}>Est. total with fees: ${estTotal.toLocaleString()}</Text>
        </View>

        {lot.status === 'closed' ? (
          <View style={styles.closedBox}>
            <Text style={styles.closedText}>Auction Closed</Text>
            <Text style={styles.closedSub}>Winning bid: ${lot.current_bid.toLocaleString()}</Text>
          </View>
        ) : (
          <View>
            <Text style={styles.bidLabel}>YOUR BID (min. ${(lot.current_bid + 1).toLocaleString()})</Text>
            <View style={styles.bidRow}>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder={`$${(lot.current_bid + 100).toLocaleString()}`}
                value={bidAmount}
                onChangeText={setBidAmount}
              />
              <TouchableOpacity style={[styles.bidBtn, loading && { opacity: 0.7 }]} onPress={handleBid} disabled={loading}>
                <Text style={styles.bidBtnText}>{loading ? '...' : 'BID'}</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.feeNote}>+ 18% buyer's premium · 2% card fee · NY tax</Text>
          </View>
        )}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  image: { width: '100%', height: 350, backgroundColor: '#F5F5F5' },
  imagePlaceholder: { width: '100%', height: 350, backgroundColor: '#F0E8EA' },
  body: { padding: 20 },
  region: { fontSize: 10, letterSpacing: 2, color: '#888888', textTransform: 'uppercase', marginBottom: 4 },
  title: { fontSize: 26, fontWeight: '900', color: '#111111', marginBottom: 4 },
  vintage: { fontSize: 16, color: R, fontStyle: 'italic', marginBottom: 12 },
  description: { fontSize: 14, color: '#555555', lineHeight: 22, marginBottom: 20 },
  statsRow: { flexDirection: 'row', gap: 2, backgroundColor: '#E0E0E0', marginBottom: 16 },
  stat: { flex: 1, backgroundColor: '#FFFFFF', padding: 16, alignItems: 'center' },
  statLabel: { fontSize: 9, color: '#888888', letterSpacing: 1.5, marginBottom: 4 },
  statValue: { fontSize: 14, fontWeight: '700', color: '#111111' },
  currentBidBox: { backgroundColor: '#F5F5F5', borderWidth: 1, borderColor: '#E0E0E0', padding: 20, marginBottom: 20 },
  currentBidLabel: { fontSize: 10, color: '#888888', letterSpacing: 1.5, marginBottom: 6 },
  currentBidAmount: { fontSize: 44, fontWeight: '900', color: '#111111', marginBottom: 4 },
  estTotal: { fontSize: 12, color: '#888888' },
  bidLabel: { fontSize: 10, color: '#888888', letterSpacing: 1.5, marginBottom: 8 },
  bidRow: { flexDirection: 'row', gap: 12, marginBottom: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: '#E0E0E0', padding: 14, fontSize: 16 },
  bidBtn: { backgroundColor: R, padding: 14, paddingHorizontal: 24, justifyContent: 'center' },
  bidBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13, letterSpacing: 1.5 },
  feeNote: { fontSize: 11, color: '#888888', marginBottom: 20 },
  closedBox: { backgroundColor: '#F5F5F5', borderWidth: 1, borderColor: '#E0E0E0', padding: 24, alignItems: 'center' },
  closedText: { fontSize: 18, fontWeight: '700', color: '#111111', marginBottom: 4 },
  closedSub: { fontSize: 14, color: '#888888', fontStyle: 'italic' },
})
