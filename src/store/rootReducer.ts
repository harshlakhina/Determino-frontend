import { combineReducers } from "@reduxjs/toolkit";
import LoginReducer from "@/modules/auth/loginSlice";

const rootReducer = combineReducers({
  login: LoginReducer,
});

export default rootReducer;

export type RootState = ReturnType<typeof rootReducer>;
