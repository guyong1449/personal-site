import type { ContentDocument, ContentKind, ContentListItem } from "./types";

type RawMetadata = Record<string, unknown>;
type RawFrontmatter = Record<string, unknown>;

function asString(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

export function normalizeListItem(kind: ContentKind, raw: RawMetadata): ContentListItem {
  return {
    kind,
    slug: asString(raw.slug) ?? "",
    title: asString(raw.title) ?? "",
    summary: asString(raw.summary) ?? "",
    tags: asStringArray(raw.tags),
    topics: asStringArray(raw.topics),
    cover: asString(raw.cover),
    created: asString(raw.created),
    updated: asString(raw.updated),
    pinned: raw.pinned === true,
    artCategory: asString(raw.art_category),
    series: asString(raw.series),
  };
}

export function normalizeDocument(
  metadata: ContentListItem,
  rawFrontmatter: RawFrontmatter,
  body: string,
): ContentDocument {
  return {
    ...metadata,
    body,
    created: metadata.created ?? asString(rawFrontmatter.created),
    contentType: asString(rawFrontmatter.content_type),
  };
}
