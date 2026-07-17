import { Toaster } from "react-hot-toast";

function AppToaster() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,

          className: "rounded-xl border border-slate-200 bg-white shadow-xl",

          success: {
            style: {
              borderLeft: "4px solid #22c55e",
            },
          },

          error: {
            style: {
              borderLeft: "4px solid #ef4444",
            },
          },
        }}
      />
    </>
  );
}

export default AppToaster;
