import { useEffect } from "react";

import Loader from "@/common/components/loader";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import { checkCurrentSessionRequest } from "../slice";
import FocusSession from "../components/focusSession";
import FocusSetup from "./focusSetup";

function FocusLayout() {
  const dispatch = useAppDispatch();

  const { loading, session } = useAppSelector((state) => state.focus);

  useEffect(() => {
    dispatch(checkCurrentSessionRequest());
  }, [dispatch]);

  if (loading) {
    return <Loader />;
  }

  return session ? <FocusSession /> : <FocusSetup />;
}

export default FocusLayout;
