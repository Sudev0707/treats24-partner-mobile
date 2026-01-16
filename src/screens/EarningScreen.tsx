import React, { useState } from 'react';
import {
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  Image,
  Platform,
  Dimensions,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/common/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import OrderCategoriesChip from '../components/ui/OrderCategoriesChip';
import fonts from '../theme/fonts';
import EarningTabs from '../components/ui/EarningTabs';
import { styles } from '../styles/screens/EarningScreenStyles';
import SectionHeader from '../components/common/SectionHeader';

const EarningScreen: React.FC = () => {
  const navigation = useNavigation();
  const tabs = ['today', 'this week', 'this month'] as const;
  type TabType = (typeof tabs)[number];
  const [selectedTab, setSelectedTab] = useState<TabType>('today');

  const screenWidth = Dimensions.get('window').width;
  const tabWidth = (screenWidth - 32 - 16) / 3; // 32 for paddingHorizontal 16*2, 16 for total marginHorizontal 4*4 (4 margins of 4 each)

  const earnings: Record<TabType, string> = {
    today: '₹4,250',
    'this week': '₹28,500',
    'this month': '₹1,24,000',
  };

  const handleSelect = (tab: TabType) => {
    setSelectedTab(tab);
  };

  const handleTabSelect = (tab: TabType) => {
    setSelectedTab(tab);
  };

  return (
    <View style={styles.root}>
      <StatusBar
        backgroundColor={colors.background}
        barStyle="dark-content"
        translucent={false}
      />

      {/* 🔥 Android StatusBar Spacer */}
      {Platform.OS === 'android' && <View style={styles.statusBarSpacer} />}

      <SafeAreaView
        style={styles.container}
        edges={Platform.OS === 'ios' ? ['top', 'bottom'] : ['bottom']}
      >
        <Header
          leftContent={
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Image
                  source={require('../assets/icons/iconsback.png')}
                  style={styles.backIcon}
                />
              </TouchableOpacity>

              <Text style={styles.headerTitle}>Earnings</Text>
            </View>
          }
          backgroundColor="#33cd57"
          // rightContent={<Text style={styles.headerTitle}>Export</Text>}
        />
        <View style={styles.tabContainer}>
          <View style={styles.tabRow}>
            {tabs.map(tab => (
              <TouchableOpacity activeOpacity={0.7}
                key={tab}
                style={[
                  styles.tab,
                  { width: tabWidth },
                  selectedTab === tab && styles.selectedTab,
                ]}
                onPress={() => handleSelect(tab)}
              >
                <Text
                  style={[
                    styles.tabText,
                    selectedTab === tab && styles.selectedTabText,
                  ]}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.earningsContainer}>
            <Text style={styles.totalEarningsLabel}>Total earnings</Text>
            <Text style={styles.totalEarningsValue}>
              {earnings[selectedTab]}
            </Text>
          </View>
        </View>
        {/*  */}
        <ScrollView style={styles.scrollContainer} >
          <SectionHeader title="Recent Transactions" onViewAll={() => {}} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default EarningScreen;
