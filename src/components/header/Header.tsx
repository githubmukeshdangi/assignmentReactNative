

import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import SvgIndex from '../../assets/svgIndex';
import Button from '../button/Button';
import styles from './header.style';

const Header = () => {
  return (
    <View style={styles.container}>
        <View>
          <Text style={styles.greeting}>Good Morning,</Text>
          <View style={styles.heading}>
          <Text style={styles.name}>Mukesh</Text>
          <SvgIndex.Hand />
        </View>

<View style={styles.buttonRow}>
  <Button onPress={()=>{}} />
  <Button active={false} onPress={()=>{}} title='Wallet' />
</View>
       
      </View>

      <View style={styles.balanceCard}>
        <View style={styles.flex}>
          <SvgIndex.EyeIcon/>
        <Text style={styles.balanceTitle}>Your Account Balance</Text>
        </View>

        <Text style={styles.balance}>$58,250<Text style={styles.pointText}>.00</Text></Text>

        <TouchableOpacity style={styles.bottomRow}>
            <View style={styles.withdrawBox}>
              <SvgIndex.Withdraw />
            </View>
            <Text style={styles.wText}>Withdrawal</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

