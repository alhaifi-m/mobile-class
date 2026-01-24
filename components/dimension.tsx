import { StyleSheet, Text, View, Dimensions } from 'react-native'
import React from 'react'

const Dimension = () => {
    // Javascript Destructing
    // Spread Operator
  const { width, height } = Dimensions.get('window');

  return (
    <View>
      <Text>Width: {width}, Height: {height}</Text>
    </View>
  )
}

export default Dimension

const styles = StyleSheet.create({})