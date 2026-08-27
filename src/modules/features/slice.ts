import { createSlice } from "@reduxjs/toolkit";

const featuresSlice = createSlice({
  name: "features",
  initialState: {},
  reducers: {},
});

export const featuresReducer = featuresSlice.reducer;
export default featuresSlice.reducer;
