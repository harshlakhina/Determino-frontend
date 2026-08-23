import { combineReducers } from "@reduxjs/toolkit";
import {
  loginReducer as LoginReducer,
  signUpReducer as SignUpReducer,
} from "@/modules/auth/slice";
import OnBoardingReducer from "@/modules/onBoarding/slice";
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
