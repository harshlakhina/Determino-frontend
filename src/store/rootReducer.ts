import { combineReducers } from "@reduxjs/toolkit";
import LoginReducer from "@/modules/auth/loginSlice";
import SignUpReducer from "@/modules/auth/signUpSlice";

const rootReducer = combineReducers({
  login: LoginReducer,
  signUp: SignUpReducer,
});

export default rootReducer;

export type RootState = ReturnType<typeof rootReducer>;
