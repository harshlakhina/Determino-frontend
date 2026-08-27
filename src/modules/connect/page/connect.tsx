import ConnectHeader from "../components/connectHeader";
import LeftSection from "../components/leftSection";
import RightSection from "../components/rightSection";

function Connect() {
  return (
    <div className="flex h-screen w-full flex-col overflow-hidden">
      {/* Header */}
      <div className="shrink-0 px-4 py-2">
        <ConnectHeader />
      </div>

      {/* Main */}
      <main className="min-h-0 flex-1 px-4">
        <div className="grid h-full min-h-0 w-full grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
          {/* Left */}
          <section
            id="connect-feed-scroll"
            className="min-h-0 min-w-0 overflow-y-auto overscroll-contain pb-28 pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <LeftSection />
          </section>

          {/* Right */}
          <aside className="hidden min-h-0 min-w-0 lg:block">
            <div className="h-full min-h-0 overflow-y-auto overscroll-contain pb-28 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <RightSection />
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default Connect;
