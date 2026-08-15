import { combineReducers } from "@reduxjs/toolkit";
import LoginReducer from "@/modules/auth/loginSlice";
import SignUpReducer from "@/modules/auth/signUpSlice";
import OnBoardingReducer from "@/modules/onBoarding/onBoardingSlice";
import focusReducer from "@/modules/home/slice";
import connectReducer from "@/modules/connect/slice";

const rootReducer = combineReducers({
  login: LoginReducer,
  signUp: SignUpReducer,
  onBoarding: OnBoardingReducer,
  focus: focusReducer,
  connect: connectReducer,
});

export default rootReducer;
