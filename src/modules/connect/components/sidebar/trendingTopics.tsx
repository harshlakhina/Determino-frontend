import { STRINGS } from "@/common/constants/string";
import { trendingTopicsData } from "../../utils";

function TrendingTopics() {
  const { trendingTopics } = STRINGS.connect;

  return (
    <section className="rounded-xl border border-border-default bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-text-primary">
          {trendingTopics.title}
        </h2>

        <button className="text-[12px] font-semibold text-primary-600">
          {trendingTopics.viewAll}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {trendingTopicsData.map((topic) => (
          <button
            key={topic}
            className="rounded-md bg-primary-50 px-3 py-1.5 text-[10px] font-semibold text-primary-600 hover:bg-primary-100"
          >
            {topic}
          </button>
        ))}
      </div>
    </section>
  );
}

export default TrendingTopics;
