import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import React, { useState } from 'react';
import HeaderTop from './header_top';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from '../../styles';
import { ScrollView } from '../../components/ui/scroll-view';
import MatchInfo from './MatchInfo';
import RenderTab from './RenderTab';
import CustomStatusBar from '../../components/CustomStatusBar';
import PitchSoccer from '../../components/Pitch';

const MatchDetailScreen = () => {
  const [activeTab, setActiveTab] = useState('INFO');

  const renderStats = () => (
    <View style={styles.MatchDetailStyle.statsContainer}>
      <View style={styles.MatchDetailStyle.statRow}>
        <Text style={styles.MatchDetailStyle.statValue}>40%</Text>
        <View style={styles.MatchDetailStyle.statInfo}>
          <Text style={styles.MatchDetailStyle.statLabel}>Ball Possession</Text>
          <View style={styles.MatchDetailStyle.statBar}>
            <View
              style={[
                styles.MatchDetailStyle.statBarFill,
                { width: '40%', backgroundColor: '#8B4A8B' },
              ]}
            />
            <View
              style={[
                styles.MatchDetailStyle.statBarFill,
                { width: '60%', backgroundColor: '#4CAF50' },
              ]}
            />
          </View>
        </View>
        <Text style={styles.MatchDetailStyle.statValue}>60%</Text>
      </View>

      <View style={styles.MatchDetailStyle.statRow}>
        <Text style={styles.MatchDetailStyle.statValue}>13</Text>
        <View style={styles.MatchDetailStyle.statInfo}>
          <Text style={styles.MatchDetailStyle.statLabel}>Goal Attempts</Text>
          <View style={styles.MatchDetailStyle.statBar}>
            <View
              style={[
                styles.MatchDetailStyle.statBarFill,
                { width: '43%', backgroundColor: '#8B4A8B' },
              ]}
            />
            <View
              style={[
                styles.MatchDetailStyle.statBarFill,
                { width: '57%', backgroundColor: '#4CAF50' },
              ]}
            />
          </View>
        </View>
        <Text style={styles.MatchDetailStyle.statValue}>17</Text>
      </View>

      <View style={styles.MatchDetailStyle.statRow}>
        <Text style={styles.MatchDetailStyle.statValue}>4</Text>
        <View style={styles.MatchDetailStyle.statInfo}>
          <Text style={styles.MatchDetailStyle.statLabel}>Shot on Goal</Text>
          <View style={styles.MatchDetailStyle.statBar}>
            <View
              style={[
                styles.MatchDetailStyle.statBarFill,
                { width: '29%', backgroundColor: '#8B4A8B' },
              ]}
            />
            <View
              style={[
                styles.MatchDetailStyle.statBarFill,
                { width: '71%', backgroundColor: '#4CAF50' },
              ]}
            />
          </View>
        </View>
        <Text style={styles.MatchDetailStyle.statValue}>10</Text>
      </View>

      <View style={styles.MatchDetailStyle.statRow}>
        <Text style={styles.MatchDetailStyle.statValue}>5</Text>
        <View style={styles.MatchDetailStyle.statInfo}>
          <Text style={styles.MatchDetailStyle.statLabel}>Shot off Goal</Text>
          <View style={styles.MatchDetailStyle.statBar}>
            <View
              style={[
                styles.MatchDetailStyle.statBarFill,
                { width: '56%', backgroundColor: '#4CAF50' },
              ]}
            />
            <View
              style={[
                styles.MatchDetailStyle.statBarFill,
                { width: '44%', backgroundColor: '#8B4A8B' },
              ]}
            />
          </View>
        </View>
        <Text style={styles.MatchDetailStyle.statValue}>4</Text>
      </View>

      <View style={styles.MatchDetailStyle.statRow}>
        <Text style={styles.MatchDetailStyle.statValue}>4</Text>
        <View style={styles.MatchDetailStyle.statInfo}>
          <Text style={styles.MatchDetailStyle.statLabel}>Blocked Shots</Text>
          <View style={styles.MatchDetailStyle.statBar}>
            <View
              style={[
                styles.MatchDetailStyle.statBarFill,
                { width: '57%', backgroundColor: '#4CAF50' },
              ]}
            />
            <View
              style={[
                styles.MatchDetailStyle.statBarFill,
                { width: '43%', backgroundColor: '#8B4A8B' },
              ]}
            />
          </View>
        </View>
        <Text style={styles.MatchDetailStyle.statValue}>3</Text>
      </View>
    </View>
  );

  const renderLineupField = () => {
    const westHamPlayers = [
      { name: 'Fabianski', number: '1', position: { top: 50, left: 50 } },
      { name: 'Coufal', number: '5', position: { top: 150, left: 20 } },
      { name: 'Zouma', number: '4', position: { top: 150, left: 40 } },
      { name: 'Ogbonna', number: '21', position: { top: 150, left: 60 } },
      { name: 'Cresswell', number: '3', position: { top: 150, left: 80 } },
      { name: 'Soucek', number: '28', position: { top: 250, left: 30 } },
      { name: 'Rice', number: '41', position: { top: 250, left: 70 } },
      { name: 'Bowen', number: '20', position: { top: 350, left: 20 } },
      { name: 'Benrahma', number: '22', position: { top: 350, left: 50 } },
      { name: 'Fornals', number: '8', position: { top: 350, left: 80 } },
      { name: 'Antonio', number: '9', position: { top: 450, left: 50 } },
    ];

    return (
      <View style={styles.MatchDetailStyle.lineupContainer}>
        <Text style={styles.MatchDetailStyle.formationText}>4-4-3</Text>
        <View style={styles.MatchDetailStyle.field}>
          {westHamPlayers.map((player, index) => (
            <View
              key={index}
              style={[
                styles.MatchDetailStyle.playerPosition,
                {
                  top: `${player.position.top / 6}%`,
                  left: `${player.position.left}%`,
                },
              ]}
            >
              <View style={styles.MatchDetailStyle.playerCircle}>
                <Text style={styles.MatchDetailStyle.playerNumber}>
                  {player.number}
                </Text>
              </View>
              <Text style={styles.MatchDetailStyle.playerName}>
                {player.name}
              </Text>
            </View>
          ))}
        </View>
      </View>
    );
  };

  const renderPolling = () => (
    <View style={styles.MatchDetailStyle.pollingContainer}>
      <View style={styles.MatchDetailStyle.pollHeader}>
        <Text style={styles.MatchDetailStyle.pollTitle}>Who Will Win 1x1</Text>
        <Text style={styles.MatchDetailStyle.pollVotes}>28,841 votes</Text>
      </View>

      <View style={styles.MatchDetailStyle.pollOptions}>
        <View style={styles.MatchDetailStyle.pollOption}>
          <Text style={styles.MatchDetailStyle.pollPercentage}>5,768</Text>
        </View>
        <View style={styles.MatchDetailStyle.pollOption}>
          <Text style={styles.MatchDetailStyle.pollPercentage}>4,326</Text>
        </View>
        <View
          style={[
            styles.MatchDetailStyle.pollOption,
            styles.MatchDetailStyle.pollOptionWinning,
          ]}
        >
          <Text
            style={[
              styles.MatchDetailStyle.pollPercentage,
              { color: '#FFFFFF' },
            ]}
          >
            18,747
          </Text>
        </View>
      </View>

      <View style={styles.MatchDetailStyle.pollBar}>
        <View
          style={[
            styles.MatchDetailStyle.pollBarSegment,
            { width: '20%', backgroundColor: '#8B4A8B' },
          ]}
        />
        <View
          style={[
            styles.MatchDetailStyle.pollBarSegment,
            { width: '15%', backgroundColor: '#666' },
          ]}
        />
        <View
          style={[
            styles.MatchDetailStyle.pollBarSegment,
            { width: '65%', backgroundColor: '#4CAF50' },
          ]}
        />
      </View>

      <TouchableOpacity style={styles.MatchDetailStyle.voteButton}>
        <Text style={styles.MatchDetailStyle.voteButtonText}>Vote Now</Text>
      </TouchableOpacity>

      <View style={styles.MatchDetailStyle.resultSection}>
        <Text style={styles.MatchDetailStyle.sectionTitle}>Result</Text>
        <View style={styles.MatchDetailStyle.resultRow}>
          <View style={styles.MatchDetailStyle.teamResult}>
            <Text style={styles.MatchDetailStyle.resultOdds}>4.61</Text>
          </View>
          <Text style={styles.MatchDetailStyle.drawText}>Draw 4.61</Text>
          <View style={styles.MatchDetailStyle.teamResult}>
            <Text style={styles.MatchDetailStyle.resultOdds}>1.42</Text>
          </View>
        </View>
      </View>
    </View>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'STATS':
        return renderStats();
      case 'LINE-UPS':
        return <PitchSoccer />;
      default:
        return (
          <View>
            {renderStats()}
            {renderLineupField()}
            {renderPolling()}
          </View>
        );
    }
  };

  return (
    <>
      <SafeAreaView style={styles.MatchDetailStyle.safeArea}>
        <CustomStatusBar backgroundColor="#000A0E" />
        <ScrollView>
          <View>
            <HeaderTop />
            <MatchInfo />
            <RenderTab activeTab={activeTab} setActiveTab={setActiveTab} />
          </View>
          <View style={styles.MatchDetailStyle.contentContainer}>
            {renderContent()}
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default MatchDetailScreen;
