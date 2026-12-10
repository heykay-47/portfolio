import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import SectionHeader from "@/components/section/section-header";
import { ArrowUpRight, Star } from "lucide-react";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export default function OpenSourceSection() {
  return (
    <section id="open-source">
      <div className="flex min-h-0 flex-col gap-y-8">
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <SectionHeader label="Open Source">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center">
              Merged into projects people use
            </h2>
          </SectionHeader>
        </BlurFade>
        <ul className="flex flex-col gap-6">
          {DATA.openSource.map((contribution, index) => (
            <li key={contribution.pr.url}>
              <BlurFade
                delay={BLUR_FADE_DELAY * 6 + index * 0.05}
                className="flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-x-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <Link
                      href={contribution.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold leading-none hover:underline underline-offset-4"
                    >
                      {contribution.project}
                    </Link>
                    {"stars" in contribution && (
                      <span className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground">
                        <Star className="size-3 fill-amber-400 text-amber-400" aria-hidden />
                        {contribution.stars}
                        <span className="sr-only">stars</span>
                      </span>
                    )}
                  </div>
                  <Link
                    href={contribution.pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-none items-center gap-0.5 text-xs tabular-nums text-muted-foreground hover:text-foreground transition-colors"
                  >
                    PR #{contribution.pr.number}
                    <ArrowUpRight className="size-3" aria-hidden />
                  </Link>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {contribution.summary}
                </p>
              </BlurFade>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
