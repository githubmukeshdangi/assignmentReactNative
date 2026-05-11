import { View, Text } from 'react-native'
import React from 'react'
import DashBoard from './src/screens/dashBoard/DashBoard'
import { SafeAreaView } from 'react-native-safe-area-context'

const App = () => {
  return (
    <SafeAreaView style={{flex:1}}>
    <DashBoard />
    </SafeAreaView>
  )
}

export default App