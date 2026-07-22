import { STRINGS } from "@/common/constants/string";
import { FormProvider, useForm } from "react-hook-form";
import type { SignUpFormValues } from "../types";
import SignUpHeroSection from "../components/signUpHeroSection";
import SignUpFormSection from "../components/signUpFormSection";
import { yupResolver } from "@hookform/resolvers/yup";
import { signUpSchema } from "../schema";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { signUpRequest } from "../signUpSlice";

const signUpContent = STRINGS.auth.signUp;

function SignUpPage() {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.signUp);
  const formMethods = useForm<SignUpFormValues>({
    resolver: yupResolver(signUpSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const { handleSubmit } = formMethods;

  const handleSignUp = (formValues: SignUpFormValues) => {
    const { firstName, lastName, password, email } = formValues;
    const finalPayload = {
      firstName,
      lastName,
      password,
      email,
    };
    dispatch(signUpRequest(finalPayload));
  };

  return (
    <FormProvider {...formMethods}>
      <main className="min-h-dvh bg-background-secondary lg:flex lg:items-center lg:justify-center lg:px-6 lg:py-10">
        <section className="mx-auto w-full max-w-6xl overflow-hidden bg-background-card lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:rounded-[32px] lg:border lg:border-primary-100 lg:shadow-lg lg:shadow-primary-600/10">
          <SignUpHeroSection content={signUpContent.hero} />

          <SignUpFormSection
            content={signUpContent.form}
            onSubmit={handleSubmit(handleSignUp)}
            loading={loading}
          />
        </section>
      </main>
    </FormProvider>
  );
}

export default SignUpPage;
