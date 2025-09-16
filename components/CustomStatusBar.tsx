import React from 'react';
import { View, StatusBar, Platform, StyleSheet } from 'react-native';

export default function CustomStatusBar({
  backgroundColor,
  barStyle = 'light-content',
  ...props
}: any) {
  return (
    <View style={[styles.statusBar, { backgroundColor }]}>
      <StatusBar
        translucent
        barStyle={barStyle}
        backgroundColor={backgroundColor}
        {...props}
      />
    </View>
  );
}

// const STATUSBAR_HEIGHT = Platform.OS === 'ios' ? 44 : StatusBar.currentHeight;

const styles = StyleSheet.create({
  statusBar: {
    // height: STATUSBAR_HEIGHT,
  },
});
