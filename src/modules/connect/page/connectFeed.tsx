import LeftSection from "../components/leftSection";

function ConnectFeed() {
  return (
    <section
      id="connect-feed-scroll"
      className="
        min-h-0
        min-w-0
        overflow-y-auto
        overscroll-contain
        pr-2
        pb-28

        [scrollbar-width:none]
        [-ms-overflow-style:none]
        [&::-webkit-scrollbar]:hidden
      "
    >
      <LeftSection />
    </section>
  );
}

export default ConnectFeed;
