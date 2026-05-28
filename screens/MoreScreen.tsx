import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Linking, Alert } from 'react-native'

const R = '#4A0020'

export default function MoreScreen({ navigation }: any) {
  const sections = [
    {
      title: 'AmsterWine',
      items: [
        { label: '📍 475 9th Ave Space B, Hell\'s Kitchen', action: () => Linking.openURL('https://maps.apple.com/?address=475+9th+Ave+Space+B,+New+York,+NY+10018') },
        { label: '🌐 Visit Website', action: () => Linking.openURL('https://amster-auctions.vercel.app') },
        { label: '📞 Contact Us', action: () => Linking.openURL('mailto:hello@amsterauctions.com') },
      ]
    },
    {
      title: 'Wallet & Payment',
      items: [
        { label: '💳 Add Payment Method', action: () => navigation.navigate('Payment') },
        { label: '🔒 Payments secured by Stripe', action: null },
        { label: "💰 Buyer's Premium: 18%", action: null },
        { label: '💳 Credit Card Fee: 2%', action: null },
        { label: '🏛️ NY Sales Tax: 8.875%', action: null },
        { label: '🏆 Seller Commission: 8%', action: null },
      ]
    },
    {
      title: 'Legal',
      items: [
        { label: '📄 Terms of Service', action: () => navigation.navigate('Terms') },
        { label: '🔒 Privacy Policy', action: () => navigation.navigate('Privacy') },
        { label: '🍷 Must Be 21+ To Bid', action: null },
        { label: '🏛️ Licensed by NY State Liquor Authority', action: null },
      ]
    },
    {
      title: 'About',
      items: [
        { label: '🏪 Est. 2019 · Hell\'s Kitchen NYC', action: null },
        { label: '🍾 7,000+ Bottles in Stock', action: null },
        { label: '🚚 Free 1-Hour NYC Delivery', action: null },
      ]
    }
  ]

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.brand}>
          <Text style={styles.brandAmster}>Amster</Text>
          <Text style={styles.brandWine}>Wine</Text>
          <Text style={styles.brandAuctions}>Auctions</Text>
        </Text>
        <Text style={styles.headerSub}>New York City · Est. 2019</Text>
      </View>

      <TouchableOpacity style={styles.mapCard} onPress={() => Linking.openURL('https://maps.apple.com/?address=475+9th+Ave+Space+B,+New+York,+NY+10018')}>
        <View style={styles.mapPreview}>
          <Text style={styles.mapEmoji}>📍</Text>
          <View>
            <Text style={styles.mapTitle}>Visit Our Showroom</Text>
            <Text style={styles.mapAddress}>475 9th Ave Space B</Text>
            <Text style={styles.mapAddress}>New York, NY 10018</Text>
            <Text style={styles.mapLink}>Tap to open in Maps →</Text>
          </View>
        </View>
      </TouchableOpacity>

      {sections.map((section, si) => (
        <View key={si} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title.toUpperCase()}</Text>
          {section.items.map((item, ii) => (
            <TouchableOpacity key={ii} style={styles.item} onPress={item.action || undefined} activeOpacity={item.action ? 0.6 : 1}>
              <Text style={[styles.itemText, item.action && styles.itemTextLink]}>{item.label}</Text>
              {item.action && <Text style={styles.chevron}>›</Text>}
            </TouchableOpacity>
          ))}
        </View>
      ))}

      <Text style={styles.footer}>© 2025 AmsterAuctions · All rights reserved</Text>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { backgroundColor: '#111111', padding: 32, paddingTop: 60, alignItems: 'center' },
  brand: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  brandAmster: { color: R },
  brandWine: { color: '#555555', textDecorationLine: 'line-through', fontSize: 24 },
  brandAuctions: { color: R, fontStyle: 'italic' },
  headerSub: { color: '#888888', fontSize: 13, letterSpacing: 2 },
  mapCard: { backgroundColor: '#FFFFFF', margin: 16, borderWidth: 1, borderColor: '#E0E0E0', padding: 20 },
  mapPreview: { flexDirection: 'row', gap: 16, alignItems: 'flex-start' },
  mapEmoji: { fontSize: 32 },
  mapTitle: { fontSize: 16, fontWeight: '700', color: '#111111', marginBottom: 4 },
  mapAddress: { fontSize: 13, color: '#555555', lineHeight: 20 },
  mapLink: { fontSize: 12, color: R, marginTop: 8, fontWeight: '600' },
  section: { backgroundColor: '#FFFFFF', marginHorizontal: 16, marginBottom: 12, borderWidth: 1, borderColor: '#E0E0E0' },
  sectionTitle: { fontSize: 10, letterSpacing: 2, color: '#888888', padding: 12, paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  item: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  itemText: { fontSize: 14, color: '#111111' },
  itemTextLink: { color: R },
  chevron: { fontSize: 20, color: '#CCCCCC' },
  footer: { textAlign: 'center', padding: 24, color: '#AAAAAA', fontSize: 12 },
})
