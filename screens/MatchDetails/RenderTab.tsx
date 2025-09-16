import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from '../../styles';

const RenderTab = ({ activeTab, setActiveTab }: any) => {
  return (
    <View style={styles.MatchDetailStyle.tabBar}>
      {['INFO', 'STATS', 'LINE-UPS', 'ODDS', 'H2H'].map(tab => (
        <TouchableOpacity
          key={tab}
          style={[
            styles.MatchDetailStyle.tab,
            activeTab === tab && styles.MatchDetailStyle.activeTab,
          ]}
          onPress={() => setActiveTab(tab)}
        >
          <Text
            style={[
              styles.MatchDetailStyle.tabText,
              activeTab === tab && styles.MatchDetailStyle.activeTabText,
            ]}
          >
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default RenderTab;
