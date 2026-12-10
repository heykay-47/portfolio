"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { paginate, normalizePage } from "@/lib/pagination";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export type BlogListPost = { slug: string; title: string; publishedAt: string };

const PAGE_SIZE = 5;
const BLUR_FADE_DELAY = 0.04;

// The blog index is a static page, so the ?page= query is read in the browser.
export function BlogListFromQuery({ posts }: { posts: BlogListPost[] }) {
  const pageParam = useSearchParams().get("page") ?? undefined;
  return <BlogList posts={posts} pageParam={pageParam} />;
}

export function BlogList({
  posts,
  pageParam,
}: {
  posts: BlogListPost[];
  pageParam?: string;
}) {
  const totalPages = Math.ceil(posts.length / PAGE_SIZE);
  const currentPage = normalizePage(pageParam, totalPages);
  const { items: paginatedPosts, pagination } = paginate(posts, {
    page: currentPage,
    pageSize: PAGE_SIZE,
  });

  return paginatedPosts.length > 0 ? (
    <>
      <BlurFade delay={BLUR_FADE_DELAY * 2}>
        <div className="flex flex-col gap-5">
          {paginatedPosts.map((post, id) => {
            const indexNumber = (pagination.page - 1) * PAGE_SIZE + id + 1;
            return (
              <BlurFade delay={BLUR_FADE_DELAY * 3 + id * 0.05} key={post.slug}>
                <Link
                  className="flex items-start gap-x-2 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  href={`/blog/${post.slug}`}
                >
                  <span className="text-xs font-mono tabular-nums font-medium mt-[5px]">
                    {String(indexNumber).padStart(2, "0")}.
                  </span>
                  <div className="flex flex-col gap-y-2 flex-1">
                    <p className="tracking-tight text-lg font-medium">
                      <span className="group-hover:text-foreground transition-colors">
                        {post.title}
                        <ChevronRight
                          className="ml-1 inline-block size-4 stroke-3 text-muted-foreground opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                          aria-hidden
                        />
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {post.publishedAt}
                    </p>
                  </div>
                </Link>
              </BlurFade>
            );
          })}
        </div>
      </BlurFade>

      {/* Pagination Controls */}
      {pagination.totalPages > 1 && (
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <div className="flex gap-3 flex-row items-center justify-between mt-8">
            <div className="text-sm text-muted-foreground">
              Page {pagination.page} of {pagination.totalPages}
            </div>
            <div className="flex gap-2 sm:justify-end">
              {pagination.hasPreviousPage ? (
                <Link
                  href={`/blog?page=${pagination.page - 1}`}
                  className="h-8 w-fit px-2 flex items-center justify-center text-sm border border-border rounded-lg hover:bg-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Previous
                </Link>
              ) : (
                <span
                  aria-disabled="true"
                  className="flex h-8 w-fit cursor-not-allowed select-none items-center justify-center rounded-lg border border-border bg-muted px-2 text-sm text-foreground"
                >
                  Previous
                </span>
              )}
              {pagination.hasNextPage ? (
                <Link
                  href={`/blog?page=${pagination.page + 1}`}
                  className="h-8 w-fit px-2 flex items-center justify-center text-sm border border-border rounded-lg hover:bg-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Next
                </Link>
              ) : (
                <span
                  aria-disabled="true"
                  className="flex h-8 w-fit cursor-not-allowed select-none items-center justify-center rounded-lg border border-border bg-muted px-2 text-sm text-foreground"
                >
                  Next
                </span>
              )}
            </div>
          </div>
        </BlurFade>
      )}
    </>
  ) : (
    <BlurFade delay={BLUR_FADE_DELAY * 2}>
      <div className="flex flex-col items-center justify-center py-12 px-4 border border-border rounded-xl">
        <p className="text-muted-foreground text-center">
          No blog posts yet. Check back soon!
        </p>
      </div>
    </BlurFade>
  );
}
