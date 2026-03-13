import { View } from 'react-native'
import { Provider } from 'react-redux'
import store from '../components/redux/store'
import Header from '../components/Header'
import Product from '../components/Product'

const Index = () => {
  return (
    <Provider store={store}>
      <View style={{ flex: 1, backgroundColor: '#0f0f1a' }}>
        <Header />
        <Product />
      </View>
    </Provider>
  )
}

export default Index