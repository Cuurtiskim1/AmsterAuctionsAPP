import { useState, useEffect } from 'react'
import { View, Text, StyleSheet } from 'react-native'

const R = '#4A0020'

export default function CountdownTimer({ closesAt }: { closesAt: string }) {
  const [timeLeft, setTimeLeft] = useState('')
  const [urgent, setUrgent] = useState(false)

  useEffect(() => {
    function update() {
      const now = new Date()
      const end = new Date(closesAt)
      const diff = end.getTime() - now.getTime()

      if (diff <= 0) { setTimeLeft('Auction Closed'); return }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      setUrgent(diff < 1000 * 60 * 60 * 24)

      if (days > 0) setTimeLeft(`${days}d ${hours}h ${minutes}m`)
      else setTimeLeft(`${hours}h ${minutes}m ${seconds}s`)
    }

    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [closesAt])

  return (
    <View style={[styles.container, urgent && styles.urgent]}>
      <View style={[styles.dot, urgent && styles.dotUrgent]} />
      <Text style={styles.label}>CLOSES IN  </Text>
      <Text style={[styles.time, urgent && styles.timeUrgent]}>{timeLeft}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, backgroundColor: '#F5F5F5', borderWidth: 1, borderColor: '#E0E0E0', marginBottom: 16 },
  urgent: { backgroundColor: '#FFF0F3', borderColor: R },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#44AA44' },
  dotUrgent: { backgroundColor: R },
  label: { fontSize: 10, color: '#888888', letterSpacing: 1.5 },
  time: { fontSize: 16, fontWeight: '900', color: '#111111' },
  timeUrgent: { color: R },
})
