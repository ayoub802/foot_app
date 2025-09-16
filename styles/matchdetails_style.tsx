import { Dimensions, StyleSheet } from 'react-native';
const { width, height } = Dimensions.get('window');

export const MatchDetailStyle = StyleSheet.create({
  //   container__wrapper: {
  //     backgroundColor: '#2B022B',
  //     height: height * 0.35,
  //   },
  container__wrapper: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  safeArea: {
    flex: 1,
    backgroundColor: '#001E28',
  },

  // Match Info Section
  matchInfo: {
    paddingVertical: 30,
    paddingHorizontal: 20,
  },

  teamContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  team: {
    alignItems: 'center',
    flex: 1,
  },

  teamLogo: {
    width: 75,
    height: 75,
    borderRadius: 11,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  teamInitial: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },

  teamName: {
    color: '#FFFFFF',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
    fontFamily: 'Poppins-Medium',
  },

  scoreContainer: {
    alignItems: 'center',
    flex: 1,
  },

  score: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 10,
    fontFamily: 'Orbitron-Medium',
  },

  liveIndicator: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: 12,
  },

  liveText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
  },

  // Tab Bar
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 20,
    borderRadius: 25,
    padding: 4,
    marginBottom: 20,
  },

  tab: {
    flex: 1,
    paddingVertical: 6,
    alignItems: 'center',
    borderRadius: 20,
  },

  activeTab: {
    backgroundColor: '#2c711a',
  },

  tabText: {
    color: '#AAAAAA',
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
  },

  activeTabText: {
    color: '#FFFFFF',
  },

  contentContainer: {
    backgroundColor: '#001E28',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    height: '100%',
    width: width * 0.9,
    alignSelf: 'center',
  },

  // Stats Section
  statsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    width: 40,
    textAlign: 'center',
  },

  statInfo: {
    flex: 1,
    marginHorizontal: 15,
  },

  statLabel: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 8,
  },

  statBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    flexDirection: 'row',
    overflow: 'hidden',
  },

  statBarFill: {
    height: '100%',
  },

  // Lineup Section
  lineupContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  formationText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },

  field: {
    backgroundColor: '#4CAF50',
    height: 400,
    borderRadius: 10,
    position: 'relative',
    overflow: 'hidden',
  },

  playerPosition: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: -25 }],
  },

  playerCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#7A1D7A',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  playerNumber: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  playerName: {
    color: '#FFFFFF',
    fontSize: 10,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },

  // Polling Section
  pollingContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  pollHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  pollTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },

  pollVotes: {
    fontSize: 14,
    color: '#666666',
  },

  pollOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  pollOption: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    minWidth: 60,
    alignItems: 'center',
  },

  pollOptionWinning: {
    backgroundColor: '#4CAF50',
  },

  pollPercentage: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
  },

  pollBar: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    flexDirection: 'row',
    marginBottom: 15,
    overflow: 'hidden',
  },

  pollBarSegment: {
    height: '100%',
  },

  voteButton: {
    backgroundColor: '#FF4081',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignSelf: 'center',
    marginBottom: 20,
  },

  voteButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Result Section
  resultSection: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 15,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 15,
  },

  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  teamResult: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },

  resultOdds: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },

  drawText: {
    fontSize: 14,
    color: '#666666',
  },
});
