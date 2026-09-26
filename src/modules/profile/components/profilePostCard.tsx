import { Icon } from "@iconify/react";

type ProfilePost = {
  id: number;
  title: string;
  content: string;
  time: string;
  helpful: number;
  replies: number;
  tags: string[];
};

type ProfilePostCardProps = {
  post: ProfilePost;
};

function ProfilePostCard({ post }: ProfilePostCardProps) {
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
          <p className="text-xs text-text-secondary">{post.time}</p>
        </div>
      </div>

      <h3 className="mt-5 text-lg font-bold text-text-primary">{post.title}</h3>

      <p className="mt-2 break-words text-sm leading-6 text-text-secondary">
        {post.content}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary-600"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="my-4 h-px bg-border-light" />

      <div className="flex flex-wrap items-center gap-3 text-sm text-text-secondary sm:gap-5">
        <button
          type="button"
          className="flex items-center gap-1.5 hover:text-primary-600"
        >
          <Icon icon="solar:bolt-linear" />
          {post.helpful} helpful
        </button>

        <button
          type="button"
          className="flex items-center gap-1.5 hover:text-primary-600"
        >
          <Icon icon="solar:chat-round-linear" />
          {post.replies} replies
        </button>

        <button
          type="button"
          className="flex items-center gap-1.5 text-error-600 sm:ml-auto"
        >
          <Icon icon="solar:trash-bin-trash-linear" />
          Delete
        </button>
      </div>
    </article>
  );
}

export default ProfilePostCard;
