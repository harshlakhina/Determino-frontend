import { Icon } from "@iconify/react";

type ProfileQuestion = {
  id: number;
  title: string;
  content: string;
  time: string;
  replies: number;
};

type ProfileQuestionCardProps = {
  question: ProfileQuestion;
};

function ProfileQuestionCard({ question }: ProfileQuestionCardProps) {
  return (
    <article className="min-w-0 rounded-2xl border border-border-default bg-background-card p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-sm font-bold text-white">
          AS
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold text-text-primary">
            Agam Sidana
          </h3>
          <p className="text-xs text-text-secondary">{question.time}</p>
        </div>
      </div>

      <h3 className="mt-5 text-lg font-bold text-text-primary">
        {question.title}
      </h3>

      <p className="mt-2 break-words text-sm leading-6 text-text-secondary">
        {question.content}
      </p>

      <div className="my-4 h-px bg-border-light" />

      <div className="flex items-center gap-1.5 text-sm text-text-secondary">
        <Icon icon="solar:chat-round-linear" />
        {question.replies} replies
      </div>
    </article>
  );
}

export default ProfileQuestionCard;
