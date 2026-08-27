import ConnectHeader from "../components/connectHeader";
import ConnectMain from "./connectMain";

function Connect() {
  return (
    <div className="flex h-screen w-full flex-col overflow-hidden">
      {/* Header */}
      <div className="shrink-0 px-4 py-2">
        <ConnectHeader />
      </div>

      {/* Main */}
      <ConnectMain />
    </div>
  );
}

export default Connect;
