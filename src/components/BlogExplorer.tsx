"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CloseIcon, SearchIcon } from "@/components/icons";
import { PostCard } from "@/components/PostCard";
import type { PostSummary } from "@/lib/types";

/** Search box + responsive card grid. Filters by title as you type. */
export function BlogExplorer({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = useMemo(
    () => (normalizedQuery ? posts.filter((post) => post.title.toLowerCase().includes(normalizedQuery)) : posts),
    [posts, normalizedQuery],
  );

  // Press "/" anywhere on the page to jump to the search box.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      const isTyping = target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const clear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  return (
    <section aria-label="Articles" className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="text-sm text-muted">
          {normalizedQuery ? (
            <>
              <span className="font-medium text-ink">{filtered.length}</span> of {posts.length} articles match
            </>
          ) : (
            <>
              <span className="font-medium text-ink">{posts.length}</span> articles
            </>
          )}
        </p>

        <div className="relative w-full sm:max-w-sm">
          <label htmlFor="post-search" className="sr-only">
            Search articles by title
          </label>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-muted" />
          <input
            ref={inputRef}
            id="post-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => event.key === "Escape" && setQuery("")}
            placeholder="Search articles…"
            autoComplete="off"
            spellCheck={false}
            className="h-12 w-full rounded-full border border-line bg-surface pr-12 pl-11 text-[15px] text-ink shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition outline-none placeholder:text-muted/80 focus:border-accent/60 focus:ring-4 focus:ring-accent/15"
          />
          {query ? (
            <button
              type="button"
              onClick={clear}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted transition hover:bg-accent-soft hover:text-ink"
            >
              <CloseIcon className="size-4" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute top-1/2 right-4 hidden -translate-y-1/2 rounded-md border border-line px-1.5 py-0.5 font-sans text-xs text-muted sm:block">
              /
            </kbd>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filtered.map((post, index) => (
            <li key={post.id}>
              <PostCard post={post} priority={index < 3} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 flex flex-col items-center rounded-2xl border border-dashed border-line px-6 py-20 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-accent-soft text-accent">
            <SearchIcon className="size-5" />
          </span>
          <h2 className="mt-5 font-serif text-2xl font-medium">No articles match &ldquo;{query.trim()}&rdquo;</h2>
          <p className="mt-2 max-w-sm text-muted">Try a shorter word, such as &ldquo;visa&rdquo; or &ldquo;license&rdquo;.</p>
          <button
            type="button"
            onClick={clear}
            className="mt-6 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium transition hover:border-accent/40 hover:text-accent"
          >
            Clear search
          </button>
        </div>
      )}
    </section>
  );
}
