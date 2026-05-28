import { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert, KeyboardAvoidingView, Platform, Image } from 'react-native'
import * as ImagePicker from 'expo-image-picker'

const R = '#4A0020'

export default function SellScreen() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [image, setImage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  async function pickImage() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (status !== 'granted') { Alert.alert('Permission needed', 'Please allow access to your photos.'); return }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 0.8,
    })
    if (!result.canceled) setImage(result.assets[0].uri)
  }

  async function takePhoto() {
    const { status } = await ImagePicker.requestCameraPermissionsAsync()
    if (status !== 'granted') { Alert.alert('Permission needed', 'Please allow access to your camera.'); return }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: false,
      quality: 0.8,
    })
    if (!result.canceled) setImage(result.assets[0].uri)
  }

  async function handleSubmit() {
    if (!name || !email) { Alert.alert('Required', 'Please fill in your name and email'); return }
    setLoading(true)
    try {
      const res = await fetch('https://amster-auctions.vercel.app/api/sell', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, message })
      })
      const data = await res.json()
      if (data.error) { Alert.alert('Error', data.error) }
      else { setSubmitted(true) }
    } catch { Alert.alert('Error', 'Something went wrong. Please try again.') }
    setLoading(false)
  }

  if (submitted) return (
    <View style={styles.center}>
      <Text style={styles.checkmark}>✓</Text>
      <Text style={styles.successTitle}>Request Received</Text>
      <Text style={styles.successSub}>Our specialists will reach out within 24 hours to arrange your complimentary appraisal.</Text>
    </View>
  )

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.header}>
          <Text style={styles.headerTag}>FOR COLLECTORS & ESTATES</Text>
          <Text style={styles.headerTitle}>Sell Your{'\n'}<Text style={styles.headerTitleRed}>Collection</Text></Text>
          <Text style={styles.headerSub}>Complimentary inspection, appraisal, and evaluation. No obligation whatsoever.</Text>
        </View>

        <View style={styles.steps}>
          {[
            { icon: '🔍', title: 'Complimentary Inspection', desc: "Bring your bottles to our Hell's Kitchen showroom. No charge, no obligation." },
            { icon: '📋', title: 'Professional Appraisal', desc: 'Detailed written appraisal with current market valuations.' },
            { icon: '✅', title: 'Expert Evaluation', desc: 'Provenance verification, label condition, fill level, and authenticity assessment.' },
            { icon: '💼', title: 'We Handle Everything', desc: 'Photography, listing, bidder outreach, and payment collection.' },
          ].map((step, i) => (
            <View key={i} style={styles.step}>
              <Text style={styles.stepIcon}>{step.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDesc}>{step.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.form}>
          <Text style={styles.formTitle}>Request Free Appraisal</Text>

          <Text style={styles.label}>FULL NAME *</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Your full name" />

          <Text style={styles.label}>PHONE NUMBER</Text>
          <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="+1 (212) 000-0000" keyboardType="phone-pad" />

          <Text style={styles.label}>EMAIL ADDRESS *</Text>
          <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="your@email.com" keyboardType="email-address" autoCapitalize="none" />

          <Text style={styles.label}>TELL US ABOUT YOUR COLLECTION</Text>
          <TextInput style={[styles.input, styles.textarea]} value={message} onChangeText={setMessage} placeholder="Describe your bottles — producer, vintage, quantity..." multiline numberOfLines={4} />

          <Text style={styles.label}>ATTACH PHOTOS (OPTIONAL)</Text>
          <View style={styles.photoButtons}>
            <TouchableOpacity style={styles.photoBtn} onPress={pickImage}>
              <Text style={styles.photoBtnIcon}>🖼️</Text>
              <Text style={styles.photoBtnText}>Choose Photo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.photoBtn} onPress={takePhoto}>
              <Text style={styles.photoBtnIcon}>📷</Text>
              <Text style={styles.photoBtnText}>Take Photo</Text>
            </TouchableOpacity>
          </View>

          {image && (
            <View style={styles.imagePreview}>
              <Image source={{ uri: image }} style={styles.previewImg} resizeMode="cover" />
              <TouchableOpacity style={styles.removeImg} onPress={() => setImage(null)}>
                <Text style={styles.removeImgText}>✕ Remove</Text>
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity style={[styles.btn, loading && { opacity: 0.7 }]} onPress={handleSubmit} disabled={loading}>
            <Text style={styles.btnText}>{loading ? 'SENDING...' : 'SUBMIT REQUEST →'}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  checkmark: { fontSize: 64, color: R, marginBottom: 16 },
  successTitle: { fontSize: 24, fontWeight: '700', color: '#111111', marginBottom: 12 },
  successSub: { fontSize: 15, color: '#666666', textAlign: 'center', fontStyle: 'italic', lineHeight: 22 },
  header: { backgroundColor: '#111111', padding: 32, paddingTop: 60 },
  headerTag: { fontSize: 10, letterSpacing: 3, color: '#FFFFFF', marginBottom: 12 },
  headerTitle: { fontSize: 36, fontWeight: '900', color: '#FFFFFF', marginBottom: 12, lineHeight: 42 },
  headerTitleRed: { color: R, fontStyle: 'italic' },
  headerSub: { fontSize: 14, color: '#888888', fontStyle: 'italic', lineHeight: 20 },
  steps: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  step: { flexDirection: 'row', gap: 16, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F0F0F0', alignItems: 'flex-start' },
  stepIcon: { fontSize: 24, marginTop: 2 },
  stepTitle: { fontSize: 15, fontWeight: '700', color: '#111111', marginBottom: 4 },
  stepDesc: { fontSize: 13, color: '#555555', lineHeight: 19 },
  form: { padding: 20 },
  formTitle: { fontSize: 20, fontWeight: '700', color: '#111111', marginBottom: 20 },
  label: { fontSize: 10, letterSpacing: 1.5, color: '#888888', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#E0E0E0', padding: 14, fontSize: 15, marginBottom: 16, backgroundColor: '#FFFFFF' },
  textarea: { height: 100, textAlignVertical: 'top' },
  photoButtons: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  photoBtn: { flex: 1, borderWidth: 1, borderColor: '#E0E0E0', padding: 14, alignItems: 'center', borderStyle: 'dashed' },
  photoBtnIcon: { fontSize: 24, marginBottom: 4 },
  photoBtnText: { fontSize: 12, color: '#555555' },
  imagePreview: { marginBottom: 16 },
  previewImg: { width: '100%', height: 200, marginBottom: 8 },
  removeImg: { alignItems: 'center', padding: 8 },
  removeImgText: { color: '#CC0000', fontSize: 13 },
  btn: { backgroundColor: R, padding: 16, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13, letterSpacing: 2 },
})
