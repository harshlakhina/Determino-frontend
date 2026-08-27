import { combineReducers } from "@reduxjs/toolkit";
import { authReducer } from "@/modules/auth/slice";
import OnBoardingReducer from "@/modules/onBoarding/slice";
import focusReducer from "@/modules/home/slice";
import connectReducer from "@/modules/connect/slice";

const rootReducer = combineReducers({
  auth: authReducer,
  onBoarding: OnBoardingReducer,
  focus: focusReducer,
  connect: connectReducer,
});

export default rootReducer;
