import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface FormSubmission {
  id: string;
  formType: 'contact' | 'consultation' | 'newsletter' | 'appointment';
  status: 'idle' | 'submitting' | 'success' | 'error';
  data?: Record<string, unknown>;
  submittedAt?: string;
  error?: string;
}

interface FormState {
  submissions: Record<string, FormSubmission>;
  globalLoading: boolean;
}

const initialState: FormState = {
  submissions: {},
  globalLoading: false,
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    startSubmission: (state, action: PayloadAction<{ id: string; formType: FormSubmission['formType']; data: Record<string, unknown> }>) => {
      const { id, formType, data } = action.payload;
      state.submissions[id] = {
        id,
        formType,
        status: 'submitting',
        data,
      };
      state.globalLoading = true;
    },
    submitSuccess: (state, action: PayloadAction<{ id: string }>) => {
      const { id } = action.payload;
      if (state.submissions[id]) {
        state.submissions[id].status = 'success';
        state.submissions[id].submittedAt = new Date().toISOString();
      }
      state.globalLoading = false;
    },
    submitError: (state, action: PayloadAction<{ id: string; error: string }>) => {
      const { id, error } = action.payload;
      if (state.submissions[id]) {
        state.submissions[id].status = 'error';
        state.submissions[id].error = error;
      }
      state.globalLoading = false;
    },
    resetSubmission: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.submissions[id]) {
        state.submissions[id].status = 'idle';
        delete state.submissions[id].error;
      }
    },
    clearSubmission: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      delete state.submissions[id];
    },
    clearAllSubmissions: (state) => {
      state.submissions = {};
      state.globalLoading = false;
    },
  },
});

export const {
  startSubmission,
  submitSuccess,
  submitError,
  resetSubmission,
  clearSubmission,
  clearAllSubmissions,
} = formSlice.actions;

export default formSlice.reducer;