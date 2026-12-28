import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { MoreLink, SectionHead } from "./blocks";

export function PostCard({ slug, title, description, category, readingMinutes }: ReturnType<typeof getAllPosts>[number]) {
  return (
    <Link href={`/blog/${slug}`} className="group block border-t border-line pt-6">
      <p className="text-[14px] text-mute">
        {category}, {readingMinutes} min
      </p>
      <h3 className="mt-2 text-pretty text-[22px] font-semibold leading-snug tracking-[-0.025em] text-ink group-hover:underline group-hover:decoration-black/25 group-hover:underline-offset-4">{title}</h3>
      <p className="mt-2 text-[16px] leading-[1.55] text-mute">{description}</p>
    </Link>
  );
}

export function LatestGuides() {
  const posts = getAllPosts().slice(0, 3);
  if (!posts.length) return null;
  return (
    <section data-section="guides" className="wrap py-24 sm:py-32">
      <SectionHead title="Understand your throw." />
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {posts.map((p) => (
          <PostCard key={p.slug} {...p} />
        ))}
      </div>
      <MoreLink href="/blog" className="mt-12 text-ink">All guides</MoreLink>
    </section>
  );
}
