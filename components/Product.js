import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { useDispatch } from 'react-redux'
import { increment, decrement, reset } from './redux/action'

const Product = () => {
  const dispatch = useDispatch()

  return (
    <View style={styles.container}>
      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.btnDec} onPress={() => dispatch(decrement())}>
          <Text style={styles.btnDecText}>−</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnInc} onPress={() => dispatch(increment())}>
          <Text style={styles.btnIncText}>+</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.btnReset} onPress={() => dispatch(reset())}>
        <Text style={styles.btnResetText}>Reset</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { width: '100%', padding: 24, gap: 12 },
  btnRow: { flexDirection: 'row', gap: 12 },
  btnInc: { flex: 1, backgroundColor: '#1e2e1e', borderRadius: 12, padding: 18, alignItems: 'center' },
  btnIncText: { color: '#97C459', fontSize: 28, fontWeight: '500' },
  btnDec: { flex: 1, backgroundColor: '#3a1e1e', borderRadius: 12, padding: 18, alignItems: 'center' },
  btnDecText: { color: '#F09595', fontSize: 28, fontWeight: '500' },
  btnReset: { backgroundColor: '#f1f1f1', borderRadius: 12, padding: 12, alignItems: 'center' },
  btnResetText: { color: '#888', fontSize: 13 },
})

export default Product