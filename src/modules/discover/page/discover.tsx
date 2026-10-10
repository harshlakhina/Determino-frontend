import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import { useAppDispatch } from "@/common/hooks/reduxHooks";
import DiscoverHeader from "../components/discoverHeader";
import DiscoverList from "../components/discoverList";
import { popularExamRequest } from "../slice";

function Discover() {
  const methods = useForm();
  const dispatch = useAppDispatch();
  const [isSearchTyping, setIsSearchTyping] = useState(false);

  useEffect(() => {
    dispatch(popularExamRequest());
  }, [dispatch]);

  return (
    <FormProvider {...methods}>
      <main className="min-h-screen bg-background-secondary pb-6">
        <DiscoverHeader setIsSearchTyping={setIsSearchTyping} />
        <DiscoverList searchTypingLoading={isSearchTyping} />
      </main>
    </FormProvider>
  );
}

export default Discover;
