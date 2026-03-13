import { View, Text } from 'react-native'
import { useSelector } from 'react-redux'

const Header = () => {
  const count = useSelector((state) => state.counter.value)

  return (
    <View style={{ padding: 20, backgroundColor: '#7f77dd', width: '100%', alignItems: 'center' }}>
      <Text style={{ color: '#fff', fontSize: 13, opacity: 0.8 }}>Redux Counter App</Text>
      <Text style={{ color: '#fff', fontSize: 36, fontWeight: '500' }}>{count}</Text>
      <Text style={{ color: '#EEEDFE', fontSize: 11 }}>store.counter.value</Text>
    </View>
  )
}

export default Header