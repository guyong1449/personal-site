"use client";

import type { ContentListItem } from "@/lib/content";
import { matchesContentFilters } from "@/lib/content-filters";
import { ContentFilters } from "./content-filters";
import { ContentIndex } from "./content-index";
import { useContentFilterParams } from "./use-content-filter-params";

export function FilterableIndex({
  items,
  emptyMessage,
}: {
  items: ContentListItem[];
  emptyMessage: string;
}) {
  const { params, updateParams } = useContentFilterParams();
  const visible = items.filter((item) => matchesContentFilters(item, params));

  return (
    <div>
      <ContentFilters items={items} params={params} onChange={updateParams} />
      <ContentIndex items={visible} emptyMessage={emptyMessage} />
    </div>
  );
}
