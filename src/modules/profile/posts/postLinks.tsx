import type { ProfilePostLinksProps } from "../types";

const PostLinks = ({ links }: ProfilePostLinksProps) => {
  if (!links.length) {
    return null;
  }

  return (
    <div className="space-y-2 px-4 pt-1 pb-3 sm:px-5">
      {links.map((link) => (
        <a
          key={link.id}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-xl border border-border-default/80 bg-background-secondary p-3 transition hover:border-primary-600 hover:bg-primary-50"
        >
          <p className="truncate text-[13px] font-medium text-primary-600">
            {link.url}
          </p>
        </a>
      ))}
    </div>
  );
};

export default PostLinks;
