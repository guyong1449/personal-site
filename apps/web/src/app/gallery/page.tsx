import { loadIndex } from "@/lib/content";
import { ContentIndex } from "@/components/content/content-index";

export const dynamic = "force-static";

export const metadata = {
  title: "Gallery",
  description: "GUYONG 的小规模画作与图像作品集。",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const gallery = await loadIndex("gallery");

  return (
    <main id="main-content" className="site-shell archive-page font-family-zh">
      <header className="archive-header">
        <h1>
          <span className="font-family-en" lang="en">GALLERY</span>
        </h1>
      </header>
      <section aria-label="作品索引">
        <ContentIndex items={gallery} emptyMessage="暂无作品。" gallery />
      </section>
    </main>
  );
}
