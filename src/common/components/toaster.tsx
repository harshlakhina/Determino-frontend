import { Toaster } from "react-hot-toast";
import colors from "@/common/theme/colors";

function AppToaster() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,

          className:
            "rounded-xl border border-border-default bg-background-card shadow-xl",

          success: {
            style: {
              borderLeft: `4px solid ${colors.success[500]}`,
            },
          },

          error: {
            style: {
              borderLeft: `4px solid ${colors.error[500]}`,
            },
          },
        }}
      />
    </>
  );
}

export default AppToaster;
