import React from 'react';
import {
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  Image,
  Platform,
  ScrollView,
  ImageBackground,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Header from '../components/common/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';
import OrderCategoriesChip from '../components/ui/OrderCategoriesChip';
import fonts from '../theme/fonts';
import { useAppSelector } from '../store/hooks';
import SectionHeader from '../components/common/SectionHeader';
import ProfileRow from '../components/ui/ProfileRow';
import { styles } from '../styles/screens/ProfileScreenStyles';

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation();
  const partnerName = useAppSelector(state => state.partner.name);

  return (
    <View style={styles.root}>
      <StatusBar
        backgroundColor={colors.background}
        barStyle="dark-content"
        translucent={false}
      />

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
              <Text style={styles.headerTitle}>Profile</Text>
            </View>
          }
        />

        <ScrollView style={styles.scrollContainer}>
          <View style={styles.imageContainer}>
            <ImageBackground
              source={{
                uri: 'https://plus.unsplash.com/premium_photo-1661883237884-263e8de8869b?q=80&w=1189&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
              }}
              style={styles.imageBackground}
            >
              <View style={styles.overlay}>
                <Text style={styles.restaurantName} numberOfLines={1} >
                  {partnerName}
                </Text>
                <TouchableOpacity activeOpacity={0.8} style={styles.editButton}>
                  <Icon name="edit" size={17} color={colors.textPrimary} />
                  <Text style={styles.editBtnText}>Edit</Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          </View>
          {/*  */}
          <View style={styles.detailCard}>
            <Text style={styles.title}>Owner Details</Text>

            <View style={styles.row}>
              {/* Avatar */}
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>R</Text>
              </View>

              {/* Info */}
              <View style={styles.info}>
                <Text style={styles.name}>Restaurant Owner</Text>
                <Text style={styles.role}>Restaurant Owner</Text>
              </View>
            </View>
            <View style={styles.contactRow}>
              <Icon name="phone" size={16} color="#6B7280" />
              <Text style={styles.contactText}>+91 7488888888</Text>
            </View>

            <View style={styles.contactRow}>
              <Icon name="email" size={16} color="#6B7280" />
              <Text style={styles.contactText}>owner@restaurant.com</Text>
            </View>
          </View>
          <SectionHeader title="RESTAURANT" />

          <View style={styles.detailCard}>
            <ProfileRow
              iconName="store"
              title="Restaurant Profile"
              subtitle="Edit name, images, cuisines"
            />
            <View style={styles.divider} />
            <ProfileRow
              iconName="location-on"
              title="Location & Address"
              subtitle="MG Road, Kestopur, Newtown"
            />
            <View style={styles.divider} />
            <ProfileRow
              iconName="schedule"
              title="Working hours"
              subtitle="10:00 - 23:00"
            />
          </View>

          <SectionHeader title="ACCOUNT" />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default ProfileScreen;
