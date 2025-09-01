import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Locale = 'en' | 'ar';

interface LanguageState {
  currentLocale: Locale;
  isRTL: boolean;
}

const initialState: LanguageState = {
  currentLocale: 'en',
  isRTL: false,
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLocale: (state, action: PayloadAction<Locale>) => {
      state.currentLocale = action.payload;
      state.isRTL = action.payload === 'ar';
    },
    toggleLocale: (state) => {
      state.currentLocale = state.currentLocale === 'en' ? 'ar' : 'en';
      state.isRTL = state.currentLocale === 'ar';
    },
  },
});

export const { setLocale, toggleLocale } = languageSlice.actions;

export default languageSlice.reducer;