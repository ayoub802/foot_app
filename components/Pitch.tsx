import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import React from 'react';

const PitchSoccer = () => {
  return (
    <View style={style.fullpitch}>
      {/* Team Home */}
      <TeamHome />
      {/* Corners */}
      <View style={style.cornerWrapper}>
        <View style={style.cornerTopLeft} />
        <View style={style.cornerTopRight} />
        <View style={style.cornerBottomLeft} />
        <View style={style.cornerBottomRight} />
      </View>

      {/* Middel */}
      <View style={style.middelLine} />
      <View style={style.pointMiddel} />
      <View style={style.circleMiddel} />

      {/* Stadium Goal Top */}
      <View style={style.goalPitch}>
        <View style={style.subGoalPitch} />
      </View>
      <View style={style.halfCircleGoal} />

      {/* Stadium Goal Bottom */}
      <View style={style.goalPitchBottom}>
        <View style={style.subGoalPitchBottom} />
      </View>
      <View style={style.halfCircleGoalBottom} />
    </View>
  );
};

const TeamHome = () => {
  return (
    <View
      style={{
        flexDirection: 'column',
        height: '50%',
        justifyContent: 'space-between',
        // alignItems: 'center',
        padding: 8,
        position: 'absolute',
        width: '100%',
        zIndex: 20,
      }}
    >
      <PlayerCard />
    </View>
  );
};

const PlayerCard = () => {
  return (
    <View
      style={{
        width: 64,
        maxWidth: 64,
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
      }}
    >
      <View style={{ position: 'relative' }}>
        <TouchableOpacity
          style={{
            backgroundColor: 'transparent',
            flexDirection: 'column',
            height: 42,
            width: 42,
          }}
        >
          <Image
            source={{
              uri: 'https://static.flashscore.com/res/image/data/IPHoowvH-nHsZyKtn.png',
            }}
            resizeMode="cover"
            style={{
              width: '100%',
              height: '100%',
            }}
          />
        </TouchableOpacity>
        <View
          style={{
            position: 'absolute',
            bottom: -14,
            left: '50%',
            transform: [{ translateX: '-50%' }],
            maxWidth: 70,
            backgroundColor: '#010a0f',
            flexDirection: 'row',
            paddingHorizontal: 3,
            paddingVertical: 2,
            gap: 2,
            borderRadius: 4,
            alignSelf: 'flex-start',
            shadowColor: '#ffffff1a', // replace with var(--color-container-shadow)
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 1, // 1 for fully visible shadow
            shadowRadius: 0, // blur radius
            elevation: 2,
          }}
        >
          <Text
            style={{
              fontSize: 12,
              lineHeight: 15,

              color: '#999',
              fontFamily: 'Poppins-Medium',
            }}
          >
            1
          </Text>
          <TouchableOpacity style={{ overflow: 'hidden' }}>
            <Text
              style={{
                fontFamily: 'Poppins-Medium',
                fontSize: 12,
                lineHeight: 15,
                color: '#fff',
              }}
            >
              Kelleher
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            position: 'absolute',
            bottom: 5,
            zIndex: 1,
            right: -14,
            maxWidth: 25,
            backgroundColor: '#f3a000',
            alignSelf: 'flex-start',
            borderRadius: 4,
            justifyContent: 'center',
            paddingHorizontal: 3,
          }}
        >
          <Text
            style={{
              fontSize: 11,
              color: '#ffffff',
              fontFamily: 'Poppins-Medium',
              lineHeight: 14,
            }}
          >
            6.9
          </Text>
        </View>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  fullpitch: {
    borderWidth: 2,
    borderColor: '#395058',
    overflow: 'hidden',
    position: 'relative',
    height: 780,
  },
  cornerWrapper: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
    width: '100%',
  },
  cornerTopLeft: {
    borderWidth: 2,
    borderColor: '#395058',
    height: 30,
    width: 30,
    borderRadius: 100,
    position: 'absolute',
    top: -15,
    left: -15,
  },
  cornerTopRight: {
    borderWidth: 2,
    borderColor: '#395058',
    height: 30,
    width: 30,
    borderRadius: 100,
    position: 'absolute',
    top: -15,
    right: -15,
  },
  cornerBottomLeft: {
    borderWidth: 2,
    borderColor: '#395058',
    height: 30,
    width: 30,
    borderRadius: 100,
    position: 'absolute',
    bottom: -15,
    left: -15,
  },
  cornerBottomRight: {
    borderWidth: 2,
    borderColor: '#395058',
    height: 30,
    width: 30,
    borderRadius: 100,
    position: 'absolute',
    bottom: -15,
    right: -15,
  },
  middelLine: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: '#395058',
    width: '100%',
    top: '50%', // move to 50%
    transform: [{ translateY: -2 }],
  },
  pointMiddel: {
    backgroundColor: '#395058',
    borderRadius: 100,
    position: 'absolute',
    width: 6,
    height: 6,
    left: '50%',
    top: '50%',
    transform: [{ translateX: -3 }, { translateY: -4 }],
  },
  circleMiddel: {
    borderWidth: 2,
    borderColor: '#395058',
    borderRadius: 100,
    position: 'absolute',
    width: 76,
    height: 76,
    left: '50%',
    top: '50%',
    transform: [{ translateX: -38 }, { translateY: -38 }],
  },
  goalPitch: {
    borderWidth: 2,
    borderColor: '#395058',
    position: 'absolute',
    width: '50%',
    height: '10%',
    left: '25%',
    top: -2,
    overflow: 'hidden',
    zIndex: 1000,
    backgroundColor: '#001E28',
  },
  goalPitchBottom: {
    borderWidth: 2,
    borderColor: '#395058',
    position: 'absolute',
    width: '50%',
    height: '10%',
    left: '25%',
    bottom: -2,
    overflow: 'hidden',
    zIndex: 1000,
    backgroundColor: '#001E28',
  },
  subGoalPitch: {
    borderWidth: 2,
    borderColor: '#395058',
    position: 'absolute',
    width: '50%',
    height: 24,
    left: '25%',
    top: -2,
  },
  subGoalPitchBottom: {
    borderWidth: 2,
    borderColor: '#395058',
    position: 'absolute',
    width: '50%',
    height: 24,
    left: '25%',
    bottom: -2,
  },
  halfCircleGoal: {
    position: 'absolute',
    top: 55,
    left: '50%',
    width: 90,
    height: 45,
    borderTopLeftRadius: 50, // half of width
    borderTopRightRadius: 50, // half of width
    borderWidth: 2,
    borderColor: '#395058',
    backgroundColor: 'transparent',
    transform: [{ translateX: -45 }, { rotate: '180deg' }],
  },
  halfCircleGoalBottom: {
    position: 'absolute',
    bottom: 55,
    left: '50%',
    width: 90,
    height: 45,
    borderBottomLeftRadius: 50, // half of width
    borderBottomRightRadius: 50, // half of width
    borderWidth: 2,
    borderColor: '#395058',
    backgroundColor: 'transparent',
    transform: [{ translateX: -45 }, { rotate: '180deg' }],
  },
  Do: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  no: {
    // flexGrow: 1,
    // flexShrink: 1,
    // flexBasis: 'auto',
  },
  Yi: {
    flexDirection: 'column', // since <a> had contents
  },
  po: {
    flexDirection: 'row',
    justifyContent: 'center',
    textAlign: 'center',
  },
  qo: {
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 9999,
    color: '#fff',
    fontSize: 12, // ~ .75rem
    fontWeight: '700',
    height: 32, // 2rem ≈ 32px
    width: 32,
    backgroundColor: '#111',
    overflow: 'hidden',
  },
  zo: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 4, // .25rem ≈ 4px
    textAlign: 'center',
    alignSelf: 'center',
  },
});

export default PitchSoccer;
