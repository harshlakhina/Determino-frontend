import RightSection from "../components/rightSection";
import LeftSection from "../components/leftSection";
import ConnectHeader from "../components/connectHeader";

function Connect() {
  return (
    <div className="min-h-screen w-full bg-white">
      <ConnectHeader />

      <main className="mx-auto w-full px-5 py-8 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
          {/* Left */}
          <LeftSection />

          {/* Right */}
          <RightSection />
        </div>
      </main>
    </div>
  );
}

export default Connect;
