import { ScrollView, View, Text, StyleSheet } from 'react-native'

const R = '#4A0020'

export default function TermsScreen() {
  const sections = [
    { title: '1. Age Requirement — 21+', content: 'You must be at least 21 years of age to use AmsterAuctions. By registering for an account, placing a bid, or accessing any part of this platform, you confirm that you are 21 years of age or older. Misrepresenting your age may result in permanent account suspension and reporting to relevant authorities.' },
    { title: "2. Buyer's Premium", content: "All winning bidders are subject to a Buyer's Premium of 18% on the final hammer price. For example, if the winning bid is $3,000, the total due will be $3,540. The Buyer's Premium is non-negotiable and non-refundable except in cases of lot cancellation by AmsterAuctions. NY State taxes also apply." },
    { title: "3. Seller's Commission", content: "Sellers who consign lots through AmsterAuctions are subject to a Seller's Commission of 8% of the final hammer price. AmsterAuctions will issue payment to the seller within 14 business days of the auction close." },
    { title: '4. Bidding Rules & Obligations', content: 'All bids placed on AmsterAuctions are legally binding. By placing a bid, you enter into a binding agreement to purchase the lot at that price plus the 18% Buyer\'s Premium if you are the winning bidder. You may not retract a bid once placed.' },
    { title: '5. Payment & Non-Payment', content: 'Winning bidders are required to complete payment within 48 hours of auction close. Failure to pay will result in immediate account suspension, permanent ban from the platform, and potential legal action.' },
    { title: '6. Anti-Fraud Policy', content: 'AmsterAuctions has a zero-tolerance policy for fraud, bid manipulation, and scamming. Shill bidding, account sharing, and any form of auction manipulation will result in immediate permanent account termination and may be reported to law enforcement.' },
    { title: '7. Alcohol Laws & Compliance', content: 'AmsterAuctions operates under the New York State Liquor Authority license. All transactions must comply with applicable federal, state, and local alcohol laws. All lots are sold for personal consumption only.' },
    { title: '8. Fee Summary', content: "Buyer's Premium: 18% of the hammer price. Seller's Commission: 8% of the hammer price. NY Sales Tax: 8.875% where applicable. There are no listing fees, registration fees, or subscription fees." },
    { title: '9. Governing Law', content: 'These Terms of Service are governed by the laws of the State of New York. Any disputes shall be resolved in the courts of New York County.' },
    { title: '10. Contact', content: 'legal@amsterauctions.com · AmsterAuctions · 475 9th Ave Space B · New York, NY 10018' },
  ]

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.tag}>LEGAL</Text>
        <Text style={styles.title}>Terms of Service</Text>
        <Text style={styles.date}>Last updated: May 2025 · AmsterAuctions NYC</Text>
      </View>
      {sections.map((s, i) => (
        <View key={i} style={styles.section}>
          <Text style={styles.sectionTitle}>{s.title}</Text>
          <Text style={styles.sectionContent}>{s.content}</Text>
        </View>
      ))}
      <View style={styles.footer}>
        <Text style={styles.footerText}>By using AmsterAuctions you agree to these Terms of Service</Text>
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
