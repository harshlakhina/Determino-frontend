import { RouterProvider } from "react-router-dom";
import routes from "./routes/appRoutes";
import { Provider } from "react-redux";
import { persistor, store } from "./store/store";
import AppToaster from "./common/components/toaster";
import { PersistGate } from "redux-persist/integration/react";

function App() {
  return (
    <>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <RouterProvider router={routes} />
          <AppToaster />
        </PersistGate>
      </Provider>
    </>
  );
}

export default App;
