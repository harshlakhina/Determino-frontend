import { STRINGS } from "@/common/constants/string";
import {
  HEATMAP_COLORS,
  WEEK_DAYS,
  createActivityMap,
  getDaysOfYear,
  getLevel,
  getMonthLabels,
  groupIntoWeeks,
} from "../utils";

const CELL_SIZE = 16;
const GAP = 4;

function toLocalDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const formatStudyTime = (minutes: number) => {
  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${remainingMinutes}m`;
};

function HeatMap({ data }: any) {
  if (!data) return null;
  const weeks = groupIntoWeeks(getDaysOfYear(2026));
  const activityMap = createActivityMap(data);
  const monthLabels = getMonthLabels(weeks);

  return (
    <div className="w-full rounded-3xl border border-gray-100 bg-white p-6 shadow-md mt-10">
      <h2 className="mb-6 text-2xl font-bold text-gray-800">{STRINGS.home.heatMap.title}</h2>

      <div className="overflow-x-auto">
        <div className="inline-block min-w-max">
          {/* Month labels */}
          <div
            className="mb-3 grid"
            style={{
              gridTemplateColumns: `50px repeat(${weeks.length}, ${CELL_SIZE}px)`,
              columnGap: GAP,
            }}
          >
            <div />
            {weeks.map((_, index) => (
              <div key={index} className="text-xs font-semibold text-gray-400">
                {monthLabels[index]}
              </div>
            ))}
          </div>

          {/* Heatmap grid */}
          <div
            className="grid"
            style={{
              gridTemplateColumns: `50px repeat(${weeks.length}, ${CELL_SIZE}px)`,
              gridTemplateRows: `repeat(7, ${CELL_SIZE}px)`,
              columnGap: GAP,
              rowGap: GAP,
            }}
          >
            {WEEK_DAYS.map((day) => (
              <div
                key={day}
                className="flex items-center text-sm font-medium text-gray-500"
              >
                {day}
              </div>
            ))}

            {weeks.map((week, weekIndex) =>
              week.map((day, dayIndex) => {
                const dateKey = day ? toLocalDateKey(day) : null;
                const minutes = dateKey ? (activityMap.get(dateKey) ?? 0) : 0;
                const color = day
                  ? HEATMAP_COLORS[getLevel(minutes)]
                  : HEATMAP_COLORS[0];

                return (
                  <div
                    key={`${weekIndex}-${dayIndex}`}
                    title={
                      day
                        ? `${day.toDateString()} • ${formatStudyTime(minutes)}`
                        : ""
                    }
                    className="cursor-pointer transition-all duration-200 hover:scale-110"
                    style={{
                      gridColumn: weekIndex + 2,
                      gridRow: dayIndex + 1,
                      width: CELL_SIZE,
                      height: CELL_SIZE,
                      backgroundColor: color,
                      borderRadius: 4,
                    }}
                  />
                );
              }),
            )}
          </div>

          {/* Legend */}
          <div className="mt-6 flex justify-center items-center gap-2 text-sm text-gray-500">
            <span>{STRINGS.home.heatMap.less}</span>
            {HEATMAP_COLORS.map((color, index) => (
              <div
                key={index}
                className="h-4 w-4 rounded"
                style={{ backgroundColor: color }}
              />
            ))}
            <span>{STRINGS.home.heatMap.more}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeatMap;
