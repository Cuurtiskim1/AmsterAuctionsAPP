import { useState, useEffect } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native'
import * as WebBrowser from 'expo-web-browser'
import { supabase } from '../lib/supabase'

WebBrowser.maybeCompleteAuthSession()

const R = '#4A0020'

export default function LoginScreen() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
      setChecking(false)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  async function handleLogin() {
    if (!email || !password) { Alert.alert('Error', 'Please fill in all fields'); return }
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) Alert.alert('Login Failed', error.message)
    setLoading(false)
  }

  async function handleRegister() {
    if (!email || !password) { Alert.alert('Error', 'Please fill in all fields'); return }
    if (password.length < 6) { Alert.alert('Error', 'Password must be at least 6 characters'); return }
    setLoading(true)
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) { Alert.alert('Error', error.message) }
    else { Alert.alert('Check your email', 'We sent you a confirmation link. Please verify your email then log in.') }
    setLoading(false)
  }

  async function handleGoogleLogin() {
    setGoogleLoading(true)
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: 'amsterauctions://auth', skipBrowserRedirect: true }
      })
      if (error) { Alert.alert('Error', error.message); setGoogleLoading(false); return }
      if (data.url) {
        const result = await WebBrowser.openAuthSessionAsync(data.url, 'amsterauctions://auth')
        if (result.type === 'success' && result.url) {
          const params = new URLSearchParams(result.url.split('#')[1])
          const accessToken = params.get('access_token')
          const refreshToken = params.get('refresh_token')
          if (accessToken && refreshToken) {
            await supabase.auth.setSession({ access_token: accessToken, refresh_token: refreshToken })
          }
        }
      }
    } catch { Alert.alert('Error', 'Google login failed. Please try email login.') }
    setGoogleLoading(false)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    setUser(null)
  }

  if (checking) return <View style={styles.center}><Text style={{ color: '#888888' }}>Loading...</Text></View>

  if (user) return (
    <View style={styles.center}>
      <Text style={styles.welcomeEmoji}>👋</Text>
      <Text style={styles.welcome}>Welcome back</Text>
      <Text style={styles.emailText}>{user.email}</Text>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>You can now place bids on any live auction lot.</Text>
      </View>
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>LOG OUT</Text>
      </TouchableOpacity>
    </View>
  )

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container}>

        <Text style={styles.title}>
          {mode === 'login' ? <>Log <Text style={{ color: R, fontStyle: 'italic' }}>In</Text></> : <>Create <Text style={{ color: R, fontStyle: 'italic' }}>Account</Text></>}
        </Text>
        <Text style={styles.sub}>
          {mode === 'login' ? 'Sign in to place bids on AmsterAuctions' : 'Register to bid on rare wines and spirits'}
        </Text>

        {/* GOOGLE BUTTON */}
        <TouchableOpacity style={[styles.googleBtn, googleLoading && { opacity: 0.7 }]} onPress={handleGoogleLogin} disabled={googleLoading}>
          <Text style={styles.googleIcon}>G</Text>
          <Text style={styles.googleText}>{googleLoading ? 'Connecting...' : mode === 'login' ? 'Continue with Google' : 'Sign up with Google'}</Text>
        </TouchableOpacity>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.dividerLine} />
        </View>

        <Text style={styles.label}>EMAIL</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="your@email.com" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />

        <Text style={styles.label}>PASSWORD</Text>
        <TextInput style={styles.input} value={password} onChangeText={setPassword} placeholder={mode === 'register' ? 'Min. 6 characters' : 'Your password'} secureTextEntry />

        <TouchableOpacity style={[styles.btn, loading && { opacity: 0.7 }]} onPress={mode === 'login' ? handleLogin : handleRegister} disabled={loading}>
          <Text style={styles.btnText}>{loading ? '...' : mode === 'login' ? 'LOG IN' : 'CREATE ACCOUNT'}</Text>
        </TouchableOpacity>

        {/* TOGGLE */}
        <TouchableOpacity style={styles.toggleBtn} onPress={() => { setMode(mode === 'login' ? 'register' : 'login'); setEmail(''); setPassword('') }}>
          <Text style={styles.toggleText}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <Text style={{ color: R, fontWeight: '700' }}>{mode === 'login' ? 'Register →' : 'Log In →'}</Text>
          </Text>
        </TouchableOpacity>

        <Text style={styles.legal}>Must be 21+ to bid · Licensed by NY State Liquor Authority</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 60, backgroundColor: '#FFFFFF', flexGrow: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, backgroundColor: '#FFFFFF' },
  welcomeEmoji: { fontSize: 48, marginBottom: 12 },
  welcome: { fontSize: 24, fontWeight: '700', color: '#111111', marginBottom: 6 },
  emailText: { fontSize: 15, color: '#666666', marginBottom: 24 },
  infoBox: { backgroundColor: '#F5F5F5', borderWidth: 1, borderColor: '#E0E0E0', padding: 16, marginBottom: 24, width: '100%' },
  infoText: { fontSize: 14, color: '#555555', textAlign: 'center', lineHeight: 20 },
  title: { fontSize: 36, fontWeight: '900', color: '#111111', marginBottom: 8 },
  sub: { fontSize: 14, color: '#666666', fontStyle: 'italic', marginBottom: 32 },
  googleBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E0E0E0', padding: 14, gap: 12, marginBottom: 24, backgroundColor: '#FFFFFF' },
  googleIcon: { fontSize: 18, fontWeight: '900', color: '#4285F4' },
  googleText: { fontSize: 15, color: '#111111', fontWeight: '500' },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#E0E0E0' },
  dividerText: { fontSize: 13, color: '#888888' },
  label: { fontSize: 10, letterSpacing: 2, color: '#888888', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#E0E0E0', padding: 14, fontSize: 15, marginBottom: 16, backgroundColor: '#FFFFFF' },
  btn: { backgroundColor: R, padding: 16, alignItems: 'center', marginTop: 8, marginBottom: 16 },
  btnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 12, letterSpacing: 2 },
  toggleBtn: { alignItems: 'center', marginBottom: 24 },
  toggleText: { fontSize: 14, color: '#666666' },
  logoutBtn: { borderWidth: 1, borderColor: R, padding: 14, paddingHorizontal: 40 },
  logoutText: { color: R, fontWeight: 'bold', fontSize: 12, letterSpacing: 2 },
  legal: { fontSize: 11, color: '#AAAAAA', textAlign: 'center' },
})
