import { Button as Btn, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Button = () => {
  return (
    <View>
        <Btn title="Press Me" color={"#f3f"} onPress={() => alert('Button Pressed!')}  />
    </View>
  )
}

export default Button

const styles = StyleSheet.create({})