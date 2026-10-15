import { STRINGS } from "@/common/constants/string";
import { useAppSelector } from "@/common/hooks/reduxHooks";

function TrendingTopics() {
  const { trendingTopics } = STRINGS.connect;

  const getTrendingTopicsLoading = useAppSelector(
    (state) => state.connect.getTrendingTopicsLoading,
  );

  const getTrendingTopics = useAppSelector(
    (state) => state.connect.getTrendingTopics,
  );

  return (
    <section className="rounded-xl border border-border-default bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-text-primary">
          {trendingTopics.title}
        </h2>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {getTrendingTopicsLoading
          ? Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-7 w-20 animate-pulse rounded-md bg-gray-200"
              />
            ))
          : getTrendingTopics.map((topic) => (
              <h1
                key={topic.id}
                className="rounded-md bg-primary-50 px-3 py-1.5 text-[11px] font-semibold text-primary-600 hover:bg-primary-100"
              >
                {topic.name}
              </h1>
            ))}
      </div>
    </section>
  );
}

export default TrendingTopics;
