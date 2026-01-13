import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { styles } from '../styles/screens/PartnerDashboardStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { useAppSelector } from '../store/hooks';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CustomSwitch from '../components/ui/CustomSwitch';

const PartnerDashBoard: React.FC = () => {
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
          <View style={{flexDirection:'row'}} >
            <Text style={styles.restaurantName}>{name}</Text>
            <Text style={isAcceptingOrders ? styles.openRestro: styles.closeRestro} > {isAcceptingOrders ? 'OPEN' : 'CLOSE'}</Text>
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
                trackColor={{ false: colors.danger, true: colors.success, }}
                thumbColor={colors.textInverse}
                style={{ transform: [{ scaleX: 1.5 }, { scaleY: 1.5 }] }}
              />
            </View>
          </View>
        </View>

        {/*  */}
        <View style={styles.innerContainer}>
          {/* <Text style={styles.title}>Partner Dashboard</Text> */}
          {/* <Text style={styles.subtitle}>Welcome back, {name}!</Text> */}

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
                        backgroundColor: isActive ? colors.success:  colors.brandPrimarySoft,
                        padding:4, paddingHorizontal:8, borderRadius:6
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

            {/* <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={[styles.button, { flex: 1, marginHorizontal: 5 }]}
                  onPress={handleEditProfile}
                >
                  <Text style={styles.buttonText}>Edit Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.button,
                    {
                      flex: 1,
                      marginHorizontal: 5,
                      backgroundColor: '#1E293B',
                    },
                  ]}
                  onPress={handleViewMenu}
                >
                  <Text style={styles.buttonText}>View Menu</Text>
                </TouchableOpacity>
              </View> */}
          </View>

          {/* <View style={styles.detailSection}>
            <Text style={styles.sectionTitle}>Restaurant Information</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Restaurant Name:</Text>
              <Text style={styles.detailValue}>{name}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Address:</Text>
              <Text style={styles.detailValue}>
                {addressOne}{addressTwo ? `, ${addressTwo}` : ''}, {city}, {district} - {pinCode}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Email:</Text>
              <Text style={styles.detailValue}>{email}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Contact:</Text>
              <Text style={styles.detailValue}>{contact}</Text>
            </View>
          </View> */}

          {/* <View style={styles.detailSection}>
            <Text style={styles.sectionTitle}>Business Details</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>GST Number:</Text>
              <Text style={styles.detailValue}>{businessLicense}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>FSSAI License:</Text>
              <Text style={styles.detailValue}>
                {hasFssaiLicense ? `Yes - ${fssaiLicenseNumber}` : 'No'}
              </Text>
            </View>
          </View> */}

          {/* <View style={styles.detailSection}>
            <Text style={styles.sectionTitle}>Banking Information</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Bank Name:</Text>
              <Text style={styles.detailValue}>{bankName}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>IFSC Code:</Text>
              <Text style={styles.detailValue}>{ifscCode}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Account Number:</Text>
              <Text style={styles.detailValue}>{accountNo}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Account Holder:</Text>
              <Text style={styles.detailValue}>{accountHolder}</Text>
            </View>
          </View> */}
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

export default PartnerDashBoard;
