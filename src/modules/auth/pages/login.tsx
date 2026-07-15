import { errorToast, successToast } from "@/common/utils/toast";

function Login() {
  return (
    <>
      <h1>Login</h1>
      <button onClick={() => successToast("Success")}>Toast Success</button>
      <button onClick={() => errorToast("Error")}>Toast Error</button>
    </>
  );
}

export default Login;
