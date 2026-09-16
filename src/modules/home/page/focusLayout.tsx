import { AnimatePresence, motion } from "motion/react";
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

  const hasActiveSession =
    session?.status === "RUNNING" || session?.status === "PAUSED";

  useEffect(() => {
    if (!hasActiveSession) {
      return;
    }

    const enterFullscreen = async () => {
      try {
        if (!document.fullscreenElement) {
          await document.documentElement.requestFullscreen();
        }
      } catch (error) {
        console.error("Failed to enter fullscreen:", error);
      }
    };

    enterFullscreen();
  }, [hasActiveSession]);

  if (loading) {
    return <Loader />;
  }

  return (
    <AnimatePresence mode="wait">
      {hasActiveSession ? (
        <motion.div
          key="focus-session"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{
            duration: 0.45,
            ease: "easeInOut",
          }}
          className="min-h-screen"
        >
          <FocusSession />
        </motion.div>
      ) : (
        <FocusSetup />
      )}
    </AnimatePresence>
  );
}

export default FocusLayout;
