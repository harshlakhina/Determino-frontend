import ActiveStudyRooms from "./activeStudyRooms";
import StudyGroups from "./studyGroups";
import TrendingTopics from "./trendingTopics";

function RightSection() {
  return (
    <aside className="w-full space-y-4">
      <StudyGroups />
      <ActiveStudyRooms />
      <TrendingTopics />
    </aside>
  );
}

export default RightSection;
