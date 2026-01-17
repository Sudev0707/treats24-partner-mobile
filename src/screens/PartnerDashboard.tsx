import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { AppTabParamList } from '../navigation/types';
import { styles } from '../styles/screens/PartnerDashboardStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { useAppSelector } from '../store/hooks';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CustomSwitch from '../components/ui/CustomSwitch';
import NewOrderCard from '../components/ui/NewOrderCard';
import OrderCard from '../components/ui/OrderCard';
import SectionHeader from '../components/common/SectionHeader';
import dummyOrders from '../data/dummyOrders';

const PartnerDashboard: React.FC = () => {
  const navigation = useNavigation<BottomTabNavigationProp<AppTabParamList>>();
  const [isMenuModalVisible, setIsMenuModalVisible] = useState(false);
  const [notificationCount, setNotificationCount] = useState(5);
  const [isActive, setIsActive] = useState(false);
  const [isAcceptingOrders, setIsAcceptingOrders] = useState(true);
  // setIsActive(!isActive)

  const partnerData = useAppSelector(state => state.partner);
  // console.log('partnerData: ', partnerData);

  const {
    name,
    addressOne,
    addressTwo,
    city,
    district,
    pinCode,
    email,
    contact,
    businessLicense,
    hasFssaiLicense,
    fssaiLicenseNumber,
    bankName,
    ifscCode,
    accountNo,
    accountHolder,
  } = partnerData;

  const handleViewMenu = () => {
    // TODO: Navigate to menu management screen
    console.log('View Menu pressed');
  };

  const handleSettings = () => {
    // TODO: Navigate to settings screen
    console.log('Settings pressed');
  };

  const handleLogout = () => {
    // TODO: Implement logout logic
    console.log('Logout pressed');
    // navigation.goBack(); // Removed since no navigation prop in tab screen
  };

  return (
    <>
      <View
        style={{
          height: StatusBar.currentHeight,
          backgroundColor: colors.brandPrimary,
        }}
      />
      <StatusBar
        backgroundColor={colors.brandPrimary}
        barStyle="light-content"
      />
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={{ flexDirection: 'row' }}>
            <Text style={styles.restaurantName}>{name}</Text>
            <Text
              style={isAcceptingOrders ? styles.openRestro : styles.closeRestro}
            >
              {' '}
              {isAcceptingOrders ? 'OPEN' : 'CLOSE'}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Icon name="location-on" size={16} color="#FFFFFF" />
            <Text style={styles.locationText}>
              {addressOne}, {city}, {district}
            </Text>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Image
            source={require('../assets/icons/notification.png')}
            style={styles.notificationIcon}
          />
          {notificationCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{notificationCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
      {/* <SafeAreaView style={styles.container}> */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.statusSection}>
          <View style={styles.statusInnerView}>
            <View>
              <Text style={styles.statusTitle}>Restaurant Status</Text>
              <Text style={styles.statusText}>
                {isAcceptingOrders
                  ? 'Accepting orders'
                  : 'Not accepting orders'}
              </Text>
            </View>
            <View style={styles.statusSwitchContainer}>
              <CustomSwitch
                value={isAcceptingOrders}
                onValueChange={setIsAcceptingOrders}
                trackColor={{ false: colors.danger, true: colors.success }}
                thumbColor={colors.textInverse}
                style={{ transform: [{ scaleX: 1.5 }, { scaleY: 1.5 }] }}
              />
            </View>
          </View>
        </View>

        <View style={styles.cardsContainer}>
          <View style={[styles.cardBase, styles.todayOrdersCard]}>
            <View></View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Today's Orders</Text>
              <Text style={styles.cardNumber}>4</Text>
            </View>
          </View>

          <View style={[styles.cardBase, styles.todayEarningsCard]}>
            <View></View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Today's Earnings</Text>
              <Text style={styles.cardNumber}>₹ 4,500</Text>
            </View>
          </View>
          <View style={[styles.cardBase, styles.thisWeekCard]}>
            <View></View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>This Week</Text>
              <Text style={styles.cardNumber}>₹ 24,500</Text>
            </View>
          </View>
          <View style={[styles.cardBase, styles.pendingCard]}>
            <View></View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Pending</Text>
              <Text style={styles.cardNumber}>4</Text>
              <Text style={styles.cardTitle}>orders in progress</Text>
            </View>
          </View>
        </View>

        {/*  */}
        <View style={styles.innerContainer}>
          <NewOrderCard onPress={() => {}} text=" ⚪ 1 New Order" icon=">" />

          <SectionHeader title="Recent Orders" onViewAll={() => navigation.navigate('Orders')} />

          {dummyOrders.map(item => (
            <OrderCard
              key={item.orderId}
              orderId={item.orderId}
              status={item.status}
              customerName={item.customerName}
              details={item.details}
              total={item.total}
              time={item.time}
              onPress={() => {}}
            />
          ))}

          <View style={styles.detailSection}>
            <View style={styles.innerDetailSection}>
              {/* <Text style={styles.sectionTitle}>Profile Overview</Text> */}
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Restaurant:</Text>
                <Text style={styles.detailValue}>{name}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Location:</Text>
                <Text style={styles.detailValue}>
                  {addressOne} {city} {district}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Contact:</Text>
                <Text style={styles.detailValue}>{contact}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Status:</Text>
                <TouchableOpacity activeOpacity={0.8} onPress={() => ''}>
                  <Text
                    style={[
                      styles.detailValue,
                      {
                        color: isActive ? colors.success : colors.danger,
                        fontFamily: fonts.family.regular,
                        backgroundColor: isActive
                          ? colors.success
                          : colors.brandPrimarySoft,
                        padding: 4,
                        paddingHorizontal: 8,
                        borderRadius: 6,
                      },
                    ]}
                  >
                    {isActive ? 'Active Partner' : 'In Review'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {!isActive && (
              <Text style={styles.reviewText}>
                Your restaurant is under review. Our team is verifying the
                details and will activate it soon.
              </Text>
            )}
          </View>
        </View>
      </ScrollView>

      {/* <PartnerMenuModal
          visible={isMenuModalVisible}
          onClose={() => setIsMenuModalVisible(false)}
          onEditProfile={handleEditProfile}
          onViewMenu={handleViewMenu}
          onLogout={handleLogout}
          onSettings={handleSettings}
          partnerName={name}
          partnerEmail={email}
        /> */}
      {/* </SafeAreaView> */}
    </>
  );
};

export default PartnerDashboard;
