import type { CollectionEntry } from "astro:content";
import { createEffect, createSignal, For, Show } from "solid-js";
import ArrowCard from "@components/ArrowCard";
import PostRow from "@components/PostRow";
import { cn } from "@lib/utils";

type Props = {
  data: CollectionEntry<"notes" | "til">[];
  postsLabel: string;
  noResultsLabel: string;
};

type View = "grid" | "list";

const VIEW_STORAGE_KEY = "posts-view";

const toggleButtonClass = cn(
  "size-8 rounded-full p-1.5 flex items-center justify-center",
  "stroke-current hover:stroke-black hover:dark:stroke-white",
  "border border-black/10 dark:border-white/25",
  "transition-colors duration-300 ease-in-out",
);

export default function Notes(props: Props) {
  const [view, setView] = createSignal<View>(
    localStorage.getItem(VIEW_STORAGE_KEY) === "list" ? "list" : "grid",
  );

  createEffect(() => localStorage.setItem(VIEW_STORAGE_KEY, view()));

  return (
    <div class="flex flex-col">
      <div class="flex items-center justify-between mb-2">
        <div class="text-sm uppercase">
          SHOWING {props.data.length} OF {props.data.length} {props.postsLabel}
        </div>
        <div class="flex gap-1">
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={view() === "grid"}
            onClick={() => setView("grid")}
            class={cn(
              toggleButtonClass,
              view() === "grid" && "bg-black/5 dark:bg-white/20",
            )}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke-width="2"
              class="size-full"
            >
              <rect x="4" y="4" width="6" height="6" rx="1" />
              <rect x="14" y="4" width="6" height="6" rx="1" />
              <rect x="4" y="14" width="6" height="6" rx="1" />
              <rect x="14" y="14" width="6" height="6" rx="1" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="List view"
            aria-pressed={view() === "list"}
            onClick={() => setView("list")}
            class={cn(
              toggleButtonClass,
              view() === "list" && "bg-black/5 dark:bg-white/20",
            )}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke-width="2"
              stroke-linecap="round"
              class="size-full"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
          </button>
        </div>
      </div>
      <ul
        class={cn(
          view() === "grid"
            ? "grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-3"
            : "flex flex-col gap-1 max-w-screen-md",
        )}
      >
        <For each={props.data}>
          {(post) => (
            <li>
              {view() === "grid" ? (
                <ArrowCard entry={post} dense />
              ) : (
                <PostRow entry={post} />
              )}
            </li>
          )}
        </For>
        <Show when={props.data.length === 0}>
          <li class="text-sm text-black/50 dark:text-white/50">
            {props.noResultsLabel}
          </li>
        </Show>
      </ul>
    </div>
  );
}
