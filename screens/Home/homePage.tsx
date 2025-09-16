import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Styles from '../../styles'
import Icon from 'react-native-vector-icons/FontAwesome';
import { HugeiconsIcon } from '@hugeicons/react-native';
import { SearchIcon } from '@hugeicons/core-free-icons';


const HomeScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={Styles.HomeStyle.container}>
        <Text>HomeScreens Test</Text>
        <Icon name="signal" size={30} color="#4CAF50" />
        <HugeiconsIcon
        icon={SearchIcon}
        size={28}
        color="blue"
        strokeWidth={1.5}
      />
      </View>
    </SafeAreaView>
  )
}

export default HomeScreen