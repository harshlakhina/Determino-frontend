import { STRINGS } from "@/common/constants/string";
import { Icon } from "@iconify/react";

const questions = [
  {
    id: 1,
    name: "Rohit Kumar",
    category: "SSC CGL",
    subject: "Quant",
    time: "2h ago",
    title: "How I improved 50 marks in Quant",
    description:
      "Sharing my approach that helped me a lot in the last 3 months. Consistency + Smart Practice is the key! 🚀",
    tags: ["#Quant", "#SSC CGL", "#Strategy"],
    type: "Study Tip",
    helpful: "24 found this helpful",
    replies: "18 replies",
  },
  {
    id: 2,
    name: "Rohit Kumar",
    category: "SSC CGL",
    subject: "Quant",
    time: "7h ago",
    title: "Goes so doubt post",
    description:
      "Carry any you'r 1 quesc has a doubts of learning games by community?",
    tags: ["#Quant", "#SSC CGL", "#Strategy"],
    type: "Doubt",
    helpful: "12 found this helpful",
    replies: "9 replies",
  },
  {
    id: 3,
    name: "Neha Agarwal",
    category: "UPSC",
    subject: "Polity",
    time: "4h ago",
    title: "My 6 Month Strategy for UPSC Prelims",
    description:
      "Sharing my strategy that helped me structure my preparation in last 6 months. Hope this helps!",
    tags: ["#UPSC", "#Strategy", "#Prelims"],
    type: "Resource",
    helpful: "156 found this helpful",
    replies: "43 replies",
  },
];

function QuestionList() {
  return (
    <div className="space-y-4">
      {questions.map((question) => (
        <article
          key={question.id}
          className="rounded-xl border border-[#E7E7EE] bg-white p-4 sm:p-5"
        >
          {/* User Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              {/* Avatar */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F5F3FF]">
                <Icon
                  icon="solar:user-bold"
                  className="text-xl text-[#5746DF]"
                />
              </div>

              {/* User Info */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[13px] font-bold text-[#172033]">
                    {question.name}
                  </span>

                  <span className="text-[12px] text-[#64748B]">
                    {question.category}
                  </span>

                  <span className="text-[#CBD5E1]">•</span>

                  <span className="text-[12px] text-[#64748B]">
                    {question.subject}
                  </span>

                  <span className="text-[#CBD5E1]">•</span>

                  <span className="text-[12px] text-[#64748B]">
                    {question.time}
                  </span>
                </div>
              </div>
            </div>

            {/* Type + More */}
            <div className="flex shrink-0 items-center gap-3">
              <span className="hidden rounded-md bg-[#F5F3FF] px-2.5 py-1 text-[11px] font-semibold text-[#5746DF] sm:block">
                {question.type}
              </span>

              <button
                type="button"
                aria-label="More options"
                className="text-[#64748B] hover:text-[#172033]"
              >
                <Icon icon="solar:menu-dots-bold" className="text-lg" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="ml-0 mt-3 sm:ml-[52px]">
            <h2 className="text-[15px] font-bold text-[#172033]">
              {question.title}
            </h2>

            <p className="mt-1 text-[12px] leading-5 text-[#475569]">
              {question.description}
            </p>

            {/* Tags */}
            <div className="mt-3 flex flex-wrap gap-2">
              {question.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-[#F5F3FF] px-2.5 py-1 text-[10px] font-semibold text-[#5746DF]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  className="flex items-center gap-1.5 text-[11px] font-medium text-[#475569] hover:text-[#5746DF]"
                >
                  <Icon icon="solar:like-linear" className="text-[17px]" />
                  {STRINGS.connect.questionList.helpful}
                </button>

                <button
                  type="button"
                  className="flex items-center gap-1.5 text-[11px] font-medium text-[#475569] hover:text-[#5746DF]"
                >
                  <Icon
                    icon="solar:chat-round-linear"
                    className="text-[17px]"
                  />
                  {STRINGS.connect.questionList.discuss}
                </button>

                <button
                  type="button"
                  className="flex items-center gap-1.5 text-[11px] font-medium text-[#475569] hover:text-[#5746DF]"
                >
                  <Icon icon="solar:bookmark-linear" className="text-[17px]" />
                  {STRINGS.connect.questionList.save}
                </button>

                <button
                  type="button"
                  className="flex items-center gap-1.5 text-[11px] font-medium text-[#475569] hover:text-[#5746DF]"
                >
                  <Icon icon="solar:share-linear" className="text-[17px]" />
                  {STRINGS.connect.questionList.share}
                </button>
              </div>

              {/* Stats */}
              <div className="text-[10px] text-[#64748B]">
                {question.helpful} · {question.replies}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default QuestionList;
