

import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Animated,
  RefreshControl,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
} from 'react-native';

import { axiosInstance } from '../../services/api';
import constant from '../../services/api/constant';
import Header from '../../components/header/Header';
import TransactionCard from '../../components/transactionCard/TransactionCard';
import SvgIndex from '../../assets/svgIndex';
import styles from './dashBoard.style';

const HEADER_MAX_HEIGHT = 400;
const HEADER_MIN_HEIGHT = 90;

const DashBoard = () => {
  const scrollY = useRef(new Animated.Value(0)).current;

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [showArrow, setShowArrow] = useState(false);

  const animatedHeight = scrollY.interpolate({
    inputRange: [0, 150],
    outputRange: [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT],
    extrapolate: 'clamp',
  });

  const opacity = scrollY.interpolate({
    inputRange: [0, 120],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  useEffect(() => {
   fetchProducts()
  }, []);

  const fetchProducts = async () => {
    try {
      const {data} = await axiosInstance.get(constant.products);
      setProducts(data.products)
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchProducts();
  };

  const expandHeader = () => {
    scrollY.setValue(0);
    setExpanded(true);
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const ListHeader = () => {
  return (
    <View style={styles.listHeaderContainer}>
      <Text style={styles.recentText}>
        Recent Transactions
      </Text>

    <TouchableOpacity>
        <Text style={styles.seeAllText}>
        View All
      </Text>
    </TouchableOpacity>
    </View>
  );
};

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#b4b4e0" barStyle="dark-content" />

      <Animated.View
        style={[
          styles.headerContainer,
          {
            height: animatedHeight,
          },
        ]}>
        <Animated.View
          style={{
            opacity,
            flex: 1,
          }}>
          <Header />
        </Animated.View>

       {showArrow ? (
  <TouchableOpacity
    activeOpacity={0.8}
    style={styles.arrowButton}
    onPress={expandHeader}
    hitSlop={10}>
    <SvgIndex.ArrowIcon />
  </TouchableOpacity>
):<View
    style={styles.arrowButton}
   >
    <SvgIndex.Arrowup />
  </View>}
      </Animated.View>

      <Animated.FlatList
        data={products}
        keyExtractor={(_,index) => `${index}`}
        contentContainerStyle={{
          paddingTop: HEADER_MAX_HEIGHT + 20,
          paddingBottom: 20,
          backgroundColor: '#e2e6fc',
        }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<ListHeader/>}
        renderItem={({item}) => <TransactionCard item={item} />}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            
          />
        }
       onScroll={Animated.event(
  [{nativeEvent: {contentOffset: {y: scrollY}}}],
  {
    useNativeDriver: false,
    listener: (event: any) => {
      const offsetY = event.nativeEvent.contentOffset.y;

      if (offsetY > 120) {
        setShowArrow(true);
      } else {
        setShowArrow(false);
      }
    },
  },
)}
      />
    </View>
  );
};

export default DashBoard;

