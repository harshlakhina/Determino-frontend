import { FormProvider, useForm } from "react-hook-form";
import type { LoginFormValues } from "../types";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../schema";
import LoginHeroSection from "../components/loginHeroSection";
import LoginFormFields from "../components/loginFormFields";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { loginRequest } from "../loginSlice";

const loginContent = STRINGS.auth.login;

function Login() {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.login);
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
      <main className="min-h-dvh bg-background-secondary lg:flex lg:items-center lg:justify-center lg:px-6 lg:py-10">
        <section className="mx-auto w-full max-w-6xl overflow-hidden bg-background-card lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:rounded-[32px] lg:border lg:border-primary-100 lg:shadow-lg lg:shadow-primary-600/10">
          <LoginHeroSection content={loginContent.hero} />

          <LoginFormFields
            content={loginContent.form}
            onSubmit={handleSubmit(handleLogin)}
            loading={loading}
          />
        </section>
      </main>
    </FormProvider>
  );
}

export default Login;
