

import React, { memo } from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import styles from './transactionCard.style';

const TransactionCard = ({item}:{item:any}) => {
  return (
    <TouchableOpacity style={styles.container}>
      <Image source={{uri: item.thumbnail}} style={styles.image} />

      <View style={styles.middle}>
        <Text numberOfLines={1} style={styles.title}>
          {item.title}
        </Text>

        <Text numberOfLines={1} style={styles.description}>
          {item.description}
        </Text>
      </View>

      <Text style={styles.price}>₹ {item.price}</Text>
    </TouchableOpacity>
  );
};

export default memo(TransactionCard);

