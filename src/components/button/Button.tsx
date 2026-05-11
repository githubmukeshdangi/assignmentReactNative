// src/components/PrimaryButton.js

import React from 'react';
import {
  TouchableOpacity,
  Text,
} from 'react-native';
import styles from './button.style';

const Button = ({
  title = 'Accounts',
  onPress,
  active = true,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.button,
        active ? styles.activeButton : styles.inactiveButton,
      ]}>
      <Text
        style={[
          styles.text,
          active ? styles.activeText : styles.inactiveText,
        ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default Button;

