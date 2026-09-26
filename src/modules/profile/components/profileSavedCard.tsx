import { Icon } from "@iconify/react";

type SavedPost = {
  id: number;
  title: string;
  content: string;
  time: string;
  helpful: number;
  replies: number;
};

type ProfileSavedCardProps = {
  post: SavedPost;
};

function ProfileSavedCard({ post }: ProfileSavedCardProps) {
  return (
    <article className="min-w-0 rounded-2xl border border-border-default bg-background-card p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-sm font-bold text-primary-600">
            AS
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-text-primary">
              Agam Sidana
            </h3>
            <p className="text-xs text-text-secondary">{post.time}</p>
          </div>
        </div>

        <Icon
          icon="solar:bookmark-bold"
          className="shrink-0 text-lg text-primary-600"
        />
      </div>

      <h3 className="mt-5 text-lg font-bold text-text-primary">{post.title}</h3>

      <p className="mt-2 break-words text-sm leading-6 text-text-secondary">
        {post.content}
      </p>

      <div className="my-4 h-px bg-border-light" />

      <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
        <span>{post.helpful} helpful</span>
        <span>{post.replies} replies</span>
      </div>
    </article>
  );
}

export default ProfileSavedCard;
