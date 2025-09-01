import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Modal {
  id: string;
  type: 'contact' | 'appointment' | 'confirmation' | 'error' | 'success';
  isOpen: boolean;
  data?: Record<string, unknown>;
}

interface UIState {
  modals: Record<string, Modal>;
  mobileMenuOpen: boolean;
  globalLoading: boolean;
  loadingStates: Record<string, boolean>;
  notifications: Array<{
    id: string;
    type: 'success' | 'error' | 'info' | 'warning';
    message: string;
    duration?: number;
  }>;
  scrollPosition: number;
  sidebarOpen: boolean;
}

const initialState: UIState = {
  modals: {},
  mobileMenuOpen: false,
  globalLoading: false,
  loadingStates: {},
  notifications: [],
  scrollPosition: 0,
  sidebarOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<{ id: string; type: Modal['type']; data?: Record<string, unknown> }>) => {
      const { id, type, data } = action.payload;
      state.modals[id] = {
        id,
        type,
        isOpen: true,
        data,
      };
    },
    closeModal: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.modals[id]) {
        state.modals[id].isOpen = false;
      }
    },
    removeModal: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      delete state.modals[id];
    },
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    setMobileMenuOpen: (state, action: PayloadAction<boolean>) => {
      state.mobileMenuOpen = action.payload;
    },
    setGlobalLoading: (state, action: PayloadAction<boolean>) => {
      state.globalLoading = action.payload;
    },
    setLoadingState: (state, action: PayloadAction<{ key: string; loading: boolean }>) => {
      const { key, loading } = action.payload;
      if (loading) {
        state.loadingStates[key] = true;
      } else {
        delete state.loadingStates[key];
      }
    },
    addNotification: (state, action: PayloadAction<{ type: UIState['notifications'][0]['type']; message: string; duration?: number }>) => {
      const notification = {
        id: Date.now().toString(),
        ...action.payload,
      };
      state.notifications.push(notification);
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.notifications = state.notifications.filter(notification => notification.id !== id);
    },
    clearNotifications: (state) => {
      state.notifications = [];
    },
    setScrollPosition: (state, action: PayloadAction<number>) => {
      state.scrollPosition = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
  },
});

export const {
  openModal,
  closeModal,
  removeModal,
  toggleMobileMenu,
  setMobileMenuOpen,
  setGlobalLoading,
  setLoadingState,
  addNotification,
  removeNotification,
  clearNotifications,
  setScrollPosition,
  toggleSidebar,
  setSidebarOpen,
} = uiSlice.actions;

export default uiSlice.reducer;