import { useEffect, useState } from 'react'
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, ActivityIndicator } from 'react-native'
import { supabase } from '../lib/supabase'
import CountdownTimer from '../components/CountdownTimer'

const R = '#4A0020'

export default function LotsScreen({ navigation }: any) {
  const [lots, setLots] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLots()
  }, [])

  async function fetchLots() {
    const { data } = await supabase
      .from('lots')
      .select('*')
      .in('status', ['live', 'upcoming'])
      .order('closes_at', { ascending: true })
    setLots(data || [])
    setLoading(false)
  }

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator color={R} size="large" />
    </View>
  )

  return (
    <FlatList
      data={lots}
      style={styles.container}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('LotDetail', { lot: item })}>
          {item.image_url ? (
            <Image source={{ uri: item.image_url }} style={styles.image} resizeMode="contain" />
          ) : (
            <View style={[styles.image, styles.imagePlaceholder]} />
          )}
          <View style={styles.cardBody}>
            <Text style={styles.region}>{item.region}</Text>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.vintage}>{item.vintage}</Text>
            <CountdownTimer closesAt={item.closes_at} />
            <View style={styles.bidRow}>
              <View>
                <Text style={styles.bidLabel}>CURRENT BID</Text>
                <Text style={styles.bidAmount}>${item.current_bid.toLocaleString()}</Text>
              </View>
              <Text style={styles.bids}>{item.bid_count} bids</Text>
            </View>
            <TouchableOpacity style={styles.bidBtn} onPress={() => navigation.navigate('LotDetail', { lot: item })}>
              <Text style={styles.bidBtnText}>BID NOW</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      )}
      ListEmptyComponent={<Text style={styles.empty}>No active lots right now.</Text>}
    />
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: '#FFFFFF', margin: 12, marginBottom: 0, overflow: 'hidden', borderWidth: 1, borderColor: '#E0E0E0' },
  image: { width: '100%', height: 220, backgroundColor: '#F5F5F5' },
  imagePlaceholder: { backgroundColor: '#F0E8EA' },
  cardBody: { padding: 16 },
  region: { fontSize: 10, letterSpacing: 2, color: '#888888', textTransform: 'uppercase', marginBottom: 4 },
  title: { fontSize: 22, fontWeight: '900', color: '#111111', marginBottom: 2 },
  vintage: { fontSize: 14, color: R, fontStyle: 'italic', marginBottom: 12 },
  bidRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12 },
  bidLabel: { fontSize: 9, color: '#888888', letterSpacing: 1.5, marginBottom: 2 },
  bidAmount: { fontSize: 24, fontWeight: '900', color: '#111111' },
  bids: { fontSize: 12, color: '#888888' },
  bidBtn: { backgroundColor: R, padding: 13, alignItems: 'center' },
  bidBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 12, letterSpacing: 2 },
  empty: { textAlign: 'center', padding: 40, color: '#888888', fontSize: 16 },
})
