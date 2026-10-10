import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import type { LoginFormValues } from "../types";
import { loginSchema } from "../utils";
import LoginHeroSection from "../components/loginHeroSection";
import LoginFormFields from "../components/loginFormFields";

import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { loginRequest } from "../slice";

const loginContent = STRINGS.auth.login;

function Login() {
  const dispatch = useAppDispatch();

  const { loading,googleAuthLoading } = useAppSelector((state) => state.auth);

  const formMethods = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { handleSubmit } = formMethods;

  const handleLogin = (formValues: LoginFormValues) => {
    dispatch(loginRequest(formValues));
  };

  return (
    <FormProvider {...formMethods}>
      <main className="min-h-dvh bg-[#f5f4fc] px-4 py-6 sm:px-6 lg:flex lg:items-center lg:justify-center lg:px-8 lg:py-8">
        <section className="mx-auto grid min-h-[680px] w-full max-w-[1180px] overflow-hidden rounded-[28px] bg-white shadow-[0_25px_70px_rgba(47,40,120,0.12)] lg:grid-cols-[1.05fr_0.95fr]">
          <LoginHeroSection content={loginContent.hero} />

          <LoginFormFields
            content={loginContent.form}
            onSubmit={handleSubmit(handleLogin)}
            loading={loading}
            googleAuthLoading={googleAuthLoading}
          />
        </section>
      </main>
    </FormProvider>
  );
}

export default Login;
