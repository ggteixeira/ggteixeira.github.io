import { formatDate } from "@lib/utils";
import type { CollectionEntry } from "astro:content";

type Props = {
  entry: CollectionEntry<"notes"> | CollectionEntry<"til">;
};

export default function PostRow(props: Props) {
  return (
    <a
      href={`/${props.entry.collection}/${props.entry.id}`}
      class="group flex items-baseline gap-4 px-4 py-2 rounded-lg hover:bg-black/5 hover:dark:bg-white/10 transition-colors duration-300 ease-in-out"
    >
      <span class="w-28 shrink-0 text-sm uppercase tabular-nums">
        {formatDate(props.entry.data.date)}
      </span>
      <span class="truncate font-semibold text-black dark:text-white">
        {props.entry.data.title ?? formatDate(props.entry.data.date)}
      </span>
    </a>
  );
}
