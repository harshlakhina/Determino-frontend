import ConnectHeader from "../components/header/connectHeader";
import LeftSection from "../components/feed/leftSection";
import RightSection from "../components/sidebar/rightSection";

function Connect() {
  return (
    <div className="flex h-screen w-full flex-col overflow-hidden px-4 py-2">
      {/* Header */}
      <div className="shrink-0">
        <ConnectHeader />
      </div>

      {/* Main */}
      <main className="min-h-0 flex-1 pt-2">
        <div
          className="
            grid
            h-full
            min-h-0
            grid-cols-1
            gap-6
            lg:grid-cols-[minmax(0,1fr)_420px]
          "
        >
          {/* =====================================================
              LEFT FEED
              Scrolls, but scrollbar is invisible
          ===================================================== */}

          <section
            className="
              min-h-0
              overflow-y-auto
              pr-2

              [scrollbar-width:none]
              [-ms-overflow-style:none]
              [&::-webkit-scrollbar]:hidden
            "
          >
            <LeftSection />
          </section>

          {/* =====================================================
              RIGHT SIDEBAR
              Scrolls independently, but scrollbar is invisible
          ===================================================== */}

          <aside
            className="
              hidden
              min-h-0
              lg:block
            "
          >
            <div
              className="
                h-full
                overflow-y-auto

                [scrollbar-width:none]
                [-ms-overflow-style:none]
                [&::-webkit-scrollbar]:hidden
              "
            >
              <RightSection />
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default Connect;