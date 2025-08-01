import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  scannedBarcode: '',
  selectedProducts: null,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setScannedBarcode: (state, action) => {
      state.scannedBarcode = action.payload;
    },
     setSelectedProducts: (state, action) => {
      state.selectedProducts = action.payload;
    },

    // setSelectedProducts: (state, action) => {
    //   const exists = state?.selectedProducts?.some(p => p.sku === action.payload.sku);
    //   if (!exists) {
    //     state.selectedProducts.push(action.payload);
    //   }
    // },
  },
});

export const { setScannedBarcode, setSelectedProducts } = productSlice.actions;

export default productSlice.reducer;
