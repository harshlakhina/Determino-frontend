const trendingTopics = [
  "Quantitative Aptitude",
  "Current Affairs",
  "SSC CGL Strategy",
  "Polity",
  "Time Management",
];

function TrendingTopics() {
  return (
    <section className="rounded-xl border border-[#E7E7EE] bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-[#172033]">
          Trending Topics
        </h2>

        <button className="text-[12px] font-semibold text-[#5746DF]">
          View All
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {trendingTopics.map((topic) => (
          <button
            key={topic}
            className="rounded-md bg-[#F5F3FF] px-3 py-1.5 text-[10px] font-semibold text-[#5746DF] hover:bg-[#ECE8FF]"
          >
            {topic}
          </button>
        ))}
      </div>
    </section>
  );
}

export default TrendingTopics;