import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Touchable,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { HugeiconsIcon } from '@hugeicons/react-native';
import {
  ArrowLeft01Icon,
  Notification01Icon,
} from '@hugeicons/core-free-icons';

const { width, height } = Dimensions.get('window');

const HeaderTop = () => {
  return (
    <View style={style.container}>
      <View style={style.wrapper}>
        <TouchableOpacity>
          <HugeiconsIcon
            icon={ArrowLeft01Icon}
            size={24}
            color="#ffffff"
            strokeWidth={1.5}
          />
        </TouchableOpacity>
        <View style={style.wrapper__text}>
          <Text style={style.header__title}>Premier League</Text>
          <Text style={style.sub__header}>Queen Elizabeth Olympic Park</Text>
        </View>
        <TouchableOpacity>
          <HugeiconsIcon
            icon={Notification01Icon}
            size={24}
            color="#ffffff"
            strokeWidth={1.5}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    width: width * 0.9,
    alignSelf: 'center',
  },
  wrapper: {
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    flexDirection: 'row',
  },
  wrapper__text: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  header__title: {
    color: '#ffffff',
  },
  sub__header: {
    color: '#aaaaaa',
    fontSize: 12,
  },
});
export default HeaderTop;
