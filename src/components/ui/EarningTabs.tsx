import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import colors from '../../theme/colors';

interface EarningTabsProps {
  onTabSelect?: (tab: string) => void;
}

const EarningTabs: React.FC<EarningTabsProps> = ({ onTabSelect }) => {
  const tabs = ['today', 'this week', 'this month'];
  const [selectedTab, setSelectedTab] = useState<string>('today');

  const handleSelect = (tab: string) => {
    setSelectedTab(tab);
    onTabSelect?.(tab);
  };

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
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
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    backgroundColor: '#33cd57',
  },
  scrollContainer: {
    paddingHorizontal: 16,
  },
  tab: {
    backgroundColor: colors.bgOffWhiteSecondary,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.borderLight,
    minWidth: 80,
  },
  selectedTab: {
    backgroundColor: colors.brandPrimary,
    borderColor: colors.brandPrimary,
  },
  tabText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  selectedTabText: {
    color: '#fff',
  },
});

export default EarningTabs;
