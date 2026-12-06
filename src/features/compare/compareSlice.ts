import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export const MAX_COMPARE_COUNTRIES = 2;

type CompareState = {
  selectedCodes: string[];
};

const initialState: CompareState = {
  selectedCodes: [],
};

function normalizeCode(code: string): string {
  return code.trim().toUpperCase();
}

const compareSlice = createSlice({
  name: 'compare',
  initialState,
  reducers: {
    toggleCompareCountry(state, action: PayloadAction<string>) {
      const code = normalizeCode(action.payload);
      if (!code) {
        return;
      }
      const existingIndex = state.selectedCodes.indexOf(code);
      if (existingIndex >= 0) {
        state.selectedCodes.splice(existingIndex, 1);
        return;
      }
      if (state.selectedCodes.length < MAX_COMPARE_COUNTRIES) {
        state.selectedCodes.push(code);
      } else {
        state.selectedCodes = [state.selectedCodes[0], code];
      }
    },
    setCompareSlot(
      state,
      action: PayloadAction<{ slot: 0 | 1; countryCode: string }>,
    ) {
      const code = normalizeCode(action.payload.countryCode);
      if (!code) {
        return;
      }
      const filtered = state.selectedCodes.filter(item => item !== code);
      if (action.payload.slot === 0) {
        state.selectedCodes = [code, ...filtered].slice(
          0,
          MAX_COMPARE_COUNTRIES,
        );
      } else if (filtered.length === 0) {
        state.selectedCodes = [code];
      } else {
        state.selectedCodes = [filtered[0], code];
      }
    },
    removeCompareCountry(state, action: PayloadAction<string>) {
      const code = normalizeCode(action.payload);
      state.selectedCodes = state.selectedCodes.filter(item => item !== code);
    },
    clearCompare(state) {
      state.selectedCodes = [];
    },
  },
});

export const {
  toggleCompareCountry,
  setCompareSlot,
  removeCompareCountry,
  clearCompare,
} = compareSlice.actions;

export default compareSlice.reducer;
