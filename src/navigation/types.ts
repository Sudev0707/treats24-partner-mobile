import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  PartnerSignIn: undefined;
  PartnerSignUp: { selectedBank?: string };
  BankSelection: undefined;
};

type PartnerDashBoardParams = {
  name: string;
  addressOne: string;
  addressTwo: string;
  city: string;
  district: string;
  pinCode: string;
  email: string;
  contact: string;
  businessLicense: string;
  hasFssaiLicense: boolean | null;
  fssaiLicenseNumber: string;
  bankName: string;
  ifscCode: string;
  accountNo: string;
  accountHolder: string;
};

export type AppTabParamList = {
  Home: undefined;
  Orders: undefined;
  Menu: undefined;
  Earnings: undefined;
  Profile: undefined;
};

export type AppStackParamList = {
  Dashboard: PartnerDashBoardParams;
  TabNavigator: NavigatorScreenParams<AppTabParamList>;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  App: NavigatorScreenParams<AppStackParamList>;
};
