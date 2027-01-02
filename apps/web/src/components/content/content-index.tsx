import { displayHeading } from "@/lib/display-heading";
import Image from "next/image";
import Link from "next/link";
import type { ContentListItem } from "@/lib/content";
import { galleryAssetPath } from "@/lib/gallery";
import { PublicationMonth } from "./publication-month";

type ContentIndexProps = {
  items: ContentListItem[];
  emptyMessage: string;
  limit?: number;
  gallery?: boolean;
};

export function ContentIndex({ items, emptyMessage, limit, gallery = false }: ContentIndexProps) {
  const visibleItems = typeof limit === "number" ? items.slice(0, limit) : items;

  if (visibleItems.length === 0) {
    return (
      <div className="empty-index">
        <span className="empty-index__mark" aria-hidden="true">+</span>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={gallery ? "content-index gallery-index" : "content-index"}>
      {visibleItems.map((item) => {
        const coverSrc = galleryAssetPath(item.cover);

        return (
          <Link
            key={`${item.kind}-${item.slug}`}
            href={`/${item.kind}/${item.slug}`}
            className="index-entry"
          >
            <div className="index-entry__body">
              <h2>
                {item.pinned && <span className="pin-badge">置顶</span>}
                {displayHeading(item.title)}
              </h2>
              {gallery && item.created ? (
                <time className="index-entry__date" dateTime={item.created}>{item.created.replaceAll("-", ".")}</time>
              ) : (
                <PublicationMonth created={item.created} />
              )}
              {item.summary && (!gallery || !coverSrc) && <p>{displayHeading(item.summary)}</p>}
            </div>

            {coverSrc && (
              <div className="index-entry__cover">
                <Image
                  src={`/${coverSrc}`}
                  alt={`${displayHeading(item.title)} 封面`}
                  fill
                  sizes={gallery ? "(max-width: 800px) 50vw, (max-width: 1140px) 33vw, 350px" : "(max-width: 680px) 220px, 88px"}
                />
              </div>
            )}
          </Link>
        );
      })}
    </div>
  );
}
