import { RouterProvider } from "react-router-dom";
import routes from "./routes/appRoutes";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import { store } from "./store/store";
import colors from "./common/theme/colors";

function App() {
  return (
    <>
      <Provider store={store}>
        <RouterProvider router={routes} />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: colors.glass.toastBackground,
              backdropFilter: "blur(12px)",
              color: colors.text.primary,
              border: `1px solid ${colors.glass.toastBorder}`,
              borderRadius: "16px",
              boxShadow: colors.shadow.toast,
            },
          }}
        />
      </Provider>
    </>
  );
}

export default App;
