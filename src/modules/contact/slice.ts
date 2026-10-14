import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ContactState, CreateContactUsPayload } from "./types";

const initialState: ContactState = {
  createContactLoading: false,
  createContactError: null,
};
const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    createContactRequest: (
      state,
      _action: PayloadAction<CreateContactUsPayload>,
    ) => {
      state.createContactLoading = true;
      state.createContactError = null;
    },
    createContactSuccess: (state) => {
      state.createContactLoading = false;
      state.createContactError = null;
    },
    createContactFailure: (state, action: PayloadAction<string>) => {
      state.createContactLoading = false;
      state.createContactError = action.payload;
    },
  },
});

export const {
  createContactFailure,
  createContactRequest,
  createContactSuccess,
} = contactSlice.actions;

export default contactSlice.reducer;
