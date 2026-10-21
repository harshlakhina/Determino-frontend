import { Icon } from "@iconify/react";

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
        {getTrendingTopicsLoading ? (
          Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-7 w-20 animate-pulse rounded-md bg-gray-200"
            />
          ))
        ) : getTrendingTopics.length > 0 ? (
          getTrendingTopics.map((topic) => (
            <span
              key={topic.id}
              className="rounded-md bg-primary-50 px-3 py-1.5 text-[11px] font-semibold text-primary-600 transition-colors hover:bg-primary-100"
            >
              {topic.name}
            </span>
          ))
        ) : (
          <div className="flex w-full flex-col items-center justify-center rounded-lg border border-dashed border-border-default bg-gray-50/70 px-4 py-7 text-center">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50">
              <Icon
                icon="solar:hashtag-square-linear"
                className="text-2xl text-primary-600"
              />
            </div>

            <p className="text-sm font-semibold text-text-primary">
              No trending topics yet
            </p>

            <p className="mt-1 max-w-[220px] text-xs leading-5 text-text-secondary">
              Trending discussions will show up here as the community grows.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default TrendingTopics;
