import { RouterProvider } from "react-router-dom";
import routes from "./routes/appRoutes";
import { Provider } from "react-redux";
import { store } from "./store/store";
import AppToaster from "./common/components/toaster";

function App() {
  return (
    <>
      <Provider store={store}>
        <RouterProvider router={routes} />
        <AppToaster />
      </Provider>
    </>
  );
}

export default App;
