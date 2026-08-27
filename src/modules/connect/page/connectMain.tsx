import ConnectFeed from "./connectFeed";
import ConnectSidebar from "./connectSidebar";

function ConnectMain() {
  return (
    <main className="min-h-0 flex-1 px-4">
      <div
        className="
          grid
          h-full
          min-h-0
          w-full
          grid-cols-1
          gap-6
          lg:grid-cols-[minmax(0,1fr)_420px]
        "
      >
        <ConnectFeed />
        <ConnectSidebar />
      </div>
    </main>
  );
}

export default ConnectMain;
