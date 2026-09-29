import { FormProvider, useForm } from "react-hook-form";

import ChatWindow from "../components/chatWindow";
import MessageHeader from "../components/messageHeader";
import ChatSidebar from "../components/chatSidebar";

function ChatsPage() {
  const methods = useForm();

  return (
    <FormProvider {...methods}>
      <div className="flex h-dvh flex-col overflow-hidden">
        <MessageHeader />

        <div className="flex min-h-0 flex-1">
          <ChatSidebar />
          <ChatWindow />
        </div>
      </div>
    </FormProvider>
  );
}

export default ChatsPage;
