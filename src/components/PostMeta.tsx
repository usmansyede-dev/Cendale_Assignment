import { formatDate } from "@/lib/format";

interface PostMetaProps {
  date: string;
  category?: string;
  readingMinutes?: number;
  className?: string;
}

/** Category · date · reading time, shared by cards and the post header. */
export function PostMeta({ date, category, readingMinutes, className = "" }: PostMetaProps) {
  return (
    <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-muted ${className}`}>
      {category && (
        <>
          <span className="font-semibold uppercase tracking-[0.14em] text-accent">{category}</span>
          <span aria-hidden="true" className="text-line">
            /
          </span>
        </>
      )}
      <time dateTime={date}>{formatDate(date)}</time>
      {readingMinutes !== undefined && (
        <>
          <span aria-hidden="true" className="text-line">
            /
          </span>
          <span>{readingMinutes} min read</span>
        </>
      )}
    </div>
  );
}
