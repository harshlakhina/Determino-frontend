import RightSection from "../components/rightSection";

function ConnectSidebar() {
  return (
    <aside className="hidden min-h-0 min-w-0 lg:block">
      <div
        className="
          h-full
          min-h-0
          overflow-y-auto
          overscroll-contain
          pb-28

          [scrollbar-width:none]
          [-ms-overflow-style:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        <RightSection />
      </div>
    </aside>
  );
}

export default ConnectSidebar;
