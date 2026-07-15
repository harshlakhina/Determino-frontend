import { RouterProvider } from "react-router-dom";
import routes from "./routes/appRoutes";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import { store } from "./store/store";

function App() {
  return (
    <>
      <Provider store={store}>
        <RouterProvider router={routes} />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "rgba(255,255,255,0.75)",
              backdropFilter: "blur(12px)",
              color: "#111827",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "16px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.1)",
            },
          }}
        />
      </Provider>
    </>
  );
}

export default App;
