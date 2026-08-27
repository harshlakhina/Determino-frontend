import { createSlice } from "@reduxjs/toolkit";

const aboutSlice = createSlice({
  name: "about",
  initialState: {},
  reducers: {},
});

export const aboutReducer = aboutSlice.reducer;
export default aboutSlice.reducer;
