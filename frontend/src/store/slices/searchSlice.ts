import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  url: string;
  category: 'services' | 'team' | 'blog' | 'pages';
  image?: string;
}

interface SearchState {
  isOpen: boolean;
  query: string;
  results: SearchResult[];
  loading: boolean;
  error: string | null;
  hasSearched: boolean;
  recentSearches: string[];
  popularSearches: string[];
  selectedIndex: number;
}

const initialState: SearchState = {
  isOpen: false,
  query: '',
  results: [],
  loading: false,
  error: null,
  hasSearched: false,
  recentSearches: [],
  popularSearches: [
    'Legal consultation',
    'Corporate law',
    'Litigation services',
    'Commercial contracts'
  ],
  selectedIndex: -1,
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    openSearch: (state) => {
      state.isOpen = true;
      state.selectedIndex = -1;
    },
    closeSearch: (state) => {
      state.isOpen = false;
      state.query = '';
      state.results = [];
      state.selectedIndex = -1;
      state.error = null;
      state.hasSearched = false;
    },
    setQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
      state.selectedIndex = -1;
    },
    searchStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    searchSuccess: (state, action: PayloadAction<SearchResult[]>) => {
      state.loading = false;
      state.results = action.payload;
      state.hasSearched = true;
      state.error = null;
      state.selectedIndex = -1;
    },
    searchFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
      state.hasSearched = true;
    },
    addRecentSearch: (state, action: PayloadAction<string>) => {
      const query = action.payload.trim();
      if (query && !state.recentSearches.includes(query)) {
        state.recentSearches = [query, ...state.recentSearches.slice(0, 4)];
      }
    },
    clearRecentSearches: (state) => {
      state.recentSearches = [];
    },
    navigateUp: (state) => {
      const maxIndex = state.results.length - 1;
      if (state.selectedIndex <= 0) {
        state.selectedIndex = maxIndex;
      } else {
        state.selectedIndex -= 1;
      }
    },
    navigateDown: (state) => {
      const maxIndex = state.results.length - 1;
      if (state.selectedIndex >= maxIndex) {
        state.selectedIndex = -1;
      } else {
        state.selectedIndex += 1;
      }
    },
    setSelectedIndex: (state, action: PayloadAction<number>) => {
      const maxIndex = state.results.length - 1;
      if (action.payload < -1) {
        state.selectedIndex = maxIndex;
      } else if (action.payload > maxIndex) {
        state.selectedIndex = -1;
      } else {
        state.selectedIndex = action.payload;
      }
    },
    clearSearch: (state) => {
      state.query = '';
      state.results = [];
      state.error = null;
      state.hasSearched = false;
      state.selectedIndex = -1;
    },
    clearResults: (state) => {
      state.results = [];
      state.hasSearched = false;
      state.selectedIndex = -1;
    },
  },
});

export const {
  openSearch,
  closeSearch,
  setQuery,
  searchStart,
  searchSuccess,
  searchFailure,
  addRecentSearch,
  clearRecentSearches,
  navigateUp,
  navigateDown,
  setSelectedIndex,
  clearSearch,
  clearResults,
} = searchSlice.actions;

export default searchSlice.reducer;