import { StyleSheet, Text, View, Alert as NativeAlert, Button} from 'react-native'
import React from 'react'

const alertBtn = () => {
    // title, message, array of buttons, options
    NativeAlert.alert('Alert Title', 'Alert Message', [
        {
            text: 'Cancel',
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel'
        },
        {
            text: 'OK',
            onPress: () => console.log('OK Pressed'),
            style: 'default'
        },
        {
            text: 'Ask me later',
            onPress: () => console.log('Ask me later pressed'),
            style: 'default'
        }
    ])
}
const Alert = () => {
  return (
    <View>
        <Button title="Show Alert" color={"#0000FF"} onPress={alertBtn}  />

    </View>
  )
}

export default Alert

const styles = StyleSheet.create({})