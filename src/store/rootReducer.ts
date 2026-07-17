import { combineReducers } from "@reduxjs/toolkit";
import LoginReducer from "@/modules/auth/loginSlice";
import SignUpReducer from "@/modules/auth/signUpSlice";
import OnBoardingReducer from "@/modules/onBoarding/onBoardingSlice";

const rootReducer = combineReducers({
  login: LoginReducer,
  signUp: SignUpReducer,
  onBoarding: OnBoardingReducer,
});

export default rootReducer;

export type RootState = ReturnType<typeof rootReducer>;
