import { View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Text } from '../../components/ui/text'

const ProfileScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
        <View>
         <Text variant='link'>Heading Text</Text>
        </View>
    </SafeAreaView>
      )
}

export default ProfileScreen