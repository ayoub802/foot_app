import { View, Text, Image } from 'react-native';
import React from 'react';
import styles from '../../styles';

const MatchInfo = () => {
  return (
    <View style={styles.MatchDetailStyle.matchInfo}>
      <View style={styles.MatchDetailStyle.teamContainer}>
        <View style={styles.MatchDetailStyle.team}>
          <View style={styles.MatchDetailStyle.teamLogo}>
            <Image
              source={{
                uri: 'https://static.flashscore.com/res/image/data/bBj3NWfM-r9Mudk7j.png',
              }}
              style={{
                width: 50,
                height: 50,
              }}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.MatchDetailStyle.teamName}>Brentford</Text>
        </View>

        <View style={styles.MatchDetailStyle.scoreContainer}>
          <Text style={styles.MatchDetailStyle.score}>1 : 2</Text>
          <View style={styles.MatchDetailStyle.liveIndicator}>
            <Text style={styles.MatchDetailStyle.liveText}>LIVE 39'</Text>
          </View>
        </View>

        <View style={styles.MatchDetailStyle.team}>
          <View style={[styles.MatchDetailStyle.teamLogo]}>
            <Image
              source={{
                uri: 'https://static.flashscore.com/res/image/data/GMmvDEdM-IROrZEJb.png',
              }}
              style={{
                width: 50,
                height: 50,
              }}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.MatchDetailStyle.teamName}>Chelsea</Text>
        </View>
      </View>
    </View>
  );
};

export default MatchInfo;
