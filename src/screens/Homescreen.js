import React from 'react'
import { SafeAreaView, StyleSheet, Text, View } from 'react-native'
import { Colors } from '../constants/Colors'

const Homescreen = () => {
  return (
    //safearea view is used to avoid the notch in the screen,makes sure your UI stays inside the safe area where it’s visible to the user.
    <SafeAreaView style={styles.container}>  
    <View>
      <Text>Homescreen styles</Text>
    </View>
    
    </SafeAreaView>
  )}

  //unlike react, we dont have sep css files in react native, we use StyleSheet to style the components and wirte in inside component inside js fun callled style
  const styles = StyleSheet.create({
    container:{
        backgroundColor : Colors.background,
        

    }
})

export default Homescreen