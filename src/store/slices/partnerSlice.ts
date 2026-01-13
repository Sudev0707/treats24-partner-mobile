import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface PartnerData {
  name: string;
  addressOne: string;
  addressTwo: string;
  city: string;
  district: string;
  pinCode: string;
  email: string;
  contact: string;
  password: string;
  confirmPassword: string;
  businessLicense: string;
  hasFssaiLicense: boolean | null;
  fssaiLicenseNumber: string;
  hasGST: boolean | null;
  panNumber: string;
  bankName: string;
  ifscCode: string;
  accountNo: string;
  accountHolder: string;
}

const initialState: PartnerData = {
  name: '',
  addressOne: '',
  addressTwo: '',
  city: '',
  district: '',
  pinCode: '',
  email: '',
  contact: '',
  password: '',
  confirmPassword: '',
  businessLicense: '',
  hasFssaiLicense: null,
  fssaiLicenseNumber: '',
  hasGST: null,
  panNumber: '',
  bankName: '',
  ifscCode: '',
  accountNo: '',
  accountHolder: '',
};

const partnerSlice = createSlice({
  name: 'partner',
  initialState,
  reducers: {
    saveStep1Data: (state, action: PayloadAction<Partial<PartnerData>>) => {
      Object.assign(state, action.payload);
    },
    saveStep2Data: (state, action: PayloadAction<Partial<PartnerData>>) => {
      Object.assign(state, action.payload);
    },
    saveAllData: (state, action: PayloadAction<PartnerData>) => {
      Object.assign(state, action.payload);
    },
    resetPartnerData: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const { saveStep1Data, saveStep2Data, saveAllData, resetPartnerData } = partnerSlice.actions;
export default partnerSlice.reducer;
