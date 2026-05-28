import { ScrollView, View, Text, StyleSheet } from 'react-native'

const R = '#4A0020'

export default function PrivacyScreen() {
  const sections = [
    { title: '1. Information We Collect', content: 'AmsterAuctions collects: account information (name, email, phone, date of birth for age verification), bidding activity, payment information processed securely through Stripe, device and usage data, and communications with our support team.' },
    { title: '2. How We Use Your Information', content: 'We use your information to operate the auction platform, process bids and payments, verify your identity and age, send outbid and auction close notifications, prevent fraud, comply with NY State Liquor Authority requirements, and improve our platform.' },
    { title: '3. Age Verification', content: 'As a licensed alcohol auction platform, we are legally required to verify that all users are 21 years of age or older. We collect and retain date of birth information for this purpose. Any account found to belong to a person under 21 will be immediately terminated.' },
    { title: '4. Data Security', content: 'AmsterAuctions employs industry-standard security measures including SSL/TLS encryption, encrypted storage, row-level security on all database tables, and automated fraud detection monitoring.' },
    { title: '5. Information Sharing', content: 'We do not sell your personal information. We may share your information with payment processors, shipping partners, law enforcement when required by law, and the NY State Liquor Authority for compliance purposes.' },
    { title: '6. Fraud Prevention', content: 'To protect the integrity of our auctions, we actively monitor all bidding activity including IP addresses, device fingerprints, and behavioral patterns to detect fraud. This data is retained for up to 3 years.' },
    { title: '7. Data Retention', content: 'We retain your account information for as long as your account is active. Bidding history is retained for 7 years for legal compliance. If you delete your account, we remove your personal information within 30 days, except where retention is required by law.' },
    { title: '8. Your Rights', content: 'You have the right to access, correct, and request deletion of your personal information. To exercise these rights contact: privacy@amsterauctions.com.' },
    { title: '9. Cookies', content: 'AmsterAuctions uses cookies to maintain your login session, remember your preferences, analyze site traffic, and detect and prevent fraud.' },
    { title: '10. Contact', content: 'privacy@amsterauctions.com · AmsterAuctions · 475 9th Ave Space B · New York, NY 10018' },
  ]

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.tag}>LEGAL</Text>
        <Text style={styles.title}>Privacy Policy</Text>
        <Text style={styles.date}>Last updated: May 2025 · AmsterAuctions NYC</Text>
      </View>
      {sections.map((s, i) => (
        <View key={i} style={styles.section}>
          <Text style={styles.sectionTitle}>{s.title}</Text>
          <Text style={styles.sectionContent}>{s.content}</Text>
        </View>
      ))}
      <View style={styles.footer}>
        <Text style={styles.footerText}>By using AmsterAuctions you agree to our Privacy Policy</Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { padding: 24, paddingTop: 40, borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  tag: { fontSize: 10, letterSpacing: 3, color: R, marginBottom: 8 },
  title: { fontSize: 28, fontWeight: '900', color: '#111111', marginBottom: 6 },
  date: { fontSize: 12, color: '#888888' },
  section: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#111111', marginBottom: 10 },
  sectionContent: { fontSize: 14, color: '#444444', lineHeight: 22 },
  footer: { backgroundColor: '#F5F5F5', padding: 24, margin: 16, borderWidth: 1, borderColor: '#E0E0E0' },
  footerText: { fontSize: 13, color: '#888888', textAlign: 'center' },
})
