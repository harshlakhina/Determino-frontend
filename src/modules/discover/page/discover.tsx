import { FormProvider, useForm } from "react-hook-form";

import DiscoverHeader from "../components/discoverHeader";
import DiscoverList from "../components/discoverList";
import { useEffect } from "react";
import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { popularExamRequest } from "../slice";

function Discover() {
  const methods = useForm();
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(popularExamRequest());
  }, []);

  return (
    <FormProvider {...methods}>
      <main className="min-h-screen bg-background-secondary pb-6">
        <DiscoverHeader />
        <DiscoverList />
      </main>
    </FormProvider>
  );
}

export default Discover;
