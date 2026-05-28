import { useEffect, useRef, useState } from 'react'
import { View, Text, Animated, StyleSheet, TouchableOpacity } from 'react-native'

const R = '#4A0020'
const FONT = 36

export default function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const [phase, setPhase] = useState<'wine' | 'auctions'>('wine')
  const [showAgeGate, setShowAgeGate] = useState(false)
  const [denied, setDenied] = useState(false)

  const fadeLoc = useRef(new Animated.Value(0)).current
  const fadeAmster = useRef(new Animated.Value(0)).current
  const fadeWine = useRef(new Animated.Value(0)).current
  const strikeWidth = useRef(new Animated.Value(0)).current
  const fadeAuctions = useRef(new Animated.Value(0)).current
  const fadeTagline = useRef(new Animated.Value(0)).current
  const ageGateBottom = useRef(new Animated.Value(-220)).current

  useEffect(() => {
    setTimeout(() => Animated.timing(fadeLoc, { toValue: 1, duration: 600, useNativeDriver: false }).start(), 400)
    setTimeout(() => Animated.timing(fadeAmster, { toValue: 1, duration: 700, useNativeDriver: false }).start(), 900)
    setTimeout(() => Animated.timing(fadeWine, { toValue: 1, duration: 600, useNativeDriver: false }).start(), 1700)
    setTimeout(() => Animated.timing(strikeWidth, { toValue: 95, duration: 500, useNativeDriver: false }).start(), 2500)
    setTimeout(() => {
      setPhase('auctions')
      Animated.timing(fadeAuctions, { toValue: 1, duration: 700, useNativeDriver: false }).start()
    }, 3300)
    setTimeout(() => Animated.timing(fadeTagline, { toValue: 1, duration: 600, useNativeDriver: false }).start(), 4100)
    setTimeout(() => {
      setShowAgeGate(true)
      Animated.timing(ageGateBottom, { toValue: 0, duration: 600, useNativeDriver: false }).start()
    }, 4900)
  }, [])

  function handleYes() {
    Animated.timing(ageGateBottom, { toValue: -220, duration: 400, useNativeDriver: false })
      .start(() => onFinish())
  }

  function handleNo() { setDenied(true) }

  if (denied) return (
    <View style={styles.denied}>
      <Text style={styles.deniedTitle}>Access Denied</Text>
      <Text style={styles.deniedSub}>You must be 21+ to use AmsterAuctions</Text>
    </View>
  )

  return (
    <View style={styles.container}>
      <View style={styles.lineTop} />

      <Animated.Text style={[styles.location, { opacity: fadeLoc }]}>
        New York City · Est. 2019
      </Animated.Text>

      <View style={styles.logoRow}>
        <Animated.Text style={[styles.amster, { opacity: fadeAmster }]}>Amster</Animated.Text>
        <View style={styles.swapBox}>
          {phase === 'wine' && (
            <>
              <Animated.Text style={[styles.word, { opacity: fadeWine }]}>Wine</Animated.Text>
              <Animated.View style={[styles.strike, { width: strikeWidth }]} />
            </>
          )}
          {phase === 'auctions' && (
            <Animated.Text style={[styles.wordAuctions, { opacity: fadeAuctions }]}>Auctions</Animated.Text>
          )}
        </View>
      </View>

      <Animated.Text style={[styles.tagline, { opacity: fadeTagline }]}>
        Rare Wines & Extraordinary Spirits
      </Animated.Text>

      <View style={styles.lineBottom} />

      {showAgeGate && (
        <Animated.View style={[styles.ageGate, { bottom: ageGateBottom }]}>
          <Text style={styles.ageTitle}>Age Verification Required</Text>
          <Text style={styles.ageSub}>You must be 21 or older to enter</Text>
          <View style={styles.ageBtns}>
            <TouchableOpacity style={styles.btnYes} onPress={handleYes}>
              <Text style={styles.btnYesText}>YES, I AM 21+</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnNo} onPress={handleNo}>
              <Text style={styles.btnNoText}>NO, I AM NOT</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  denied: { flex: 1, backgroundColor: '#111111', alignItems: 'center', justifyContent: 'center', padding: 40 },
  deniedTitle: { fontSize: 28, fontWeight: '900', color: '#FFFFFF', marginBottom: 12 },
  deniedSub: { fontSize: 14, color: '#555555', fontStyle: 'italic', textAlign: 'center' },
  lineTop: { position: 'absolute', top: 80, left: 40, right: 40, height: 1, backgroundColor: R, opacity: 0.3 },
  lineBottom: { position: 'absolute', bottom: 150, left: 40, right: 40, height: 1, backgroundColor: R, opacity: 0.3 },
  location: { fontSize: 10, letterSpacing: 4, color: R, textTransform: 'uppercase', marginBottom: 28, textAlign: 'center' },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  amster: { fontSize: FONT, fontWeight: '900', color: R, letterSpacing: -1 },
  swapBox: { width: 160, height: 48, justifyContent: 'center', overflow: 'hidden' },
  word: { fontSize: FONT, fontWeight: '900', color: '#111111', letterSpacing: -1 },
  strike: { position: 'absolute', height: 3, backgroundColor: R, top: 22, left: 0 },
  wordAuctions: { fontSize: FONT - 4, fontWeight: '900', color: R, fontStyle: 'italic', letterSpacing: -1 },
  tagline: { fontSize: 10, letterSpacing: 4, color: '#AAAAAA', textTransform: 'uppercase', marginTop: 20, textAlign: 'center' },
  ageGate: { position: 'absolute', left: 0, right: 0, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E0E0E0', padding: 24, paddingBottom: 44, alignItems: 'center' },
  ageTitle: { fontSize: 11, letterSpacing: 3, color: '#333333', textTransform: 'uppercase', marginBottom: 6, fontWeight: 'bold' },
  ageSub: { fontSize: 13, color: '#777777', marginBottom: 20, fontStyle: 'italic' },
  ageBtns: { flexDirection: 'row', gap: 12 },
  btnYes: { backgroundColor: R, paddingVertical: 13, paddingHorizontal: 24 },
  btnYesText: { color: '#FFFFFF', fontSize: 12, letterSpacing: 2, fontWeight: 'bold' },
  btnNo: { backgroundColor: '#111111', paddingVertical: 13, paddingHorizontal: 24 },
  btnNoText: { color: '#FFFFFF', fontSize: 12, letterSpacing: 2, fontWeight: 'bold' },
})
