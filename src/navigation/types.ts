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

export type AppStackParamList = {
  PartnerDashBoard: PartnerDashBoardParams;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  App: NavigatorScreenParams<AppStackParamList>;
};
