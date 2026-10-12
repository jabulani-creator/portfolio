import Image from "next/image";
import type { CaseStudyWhatBuiltSection as BuiltBlock } from "../../../../types/CaseStudyV2";

type Props = {
  blocks: BuiltBlock[];
};

/** Extra product screens. A single screenshot stays in the hero, so this stays hidden. */
export default function CaseStudyWhatBuiltSection({ blocks }: Props) {
  const shots = blocks.filter((block) => block.imageUrl && block.title?.trim());
  if (!shots.length) return null;

  return (
    <section className="bg-cd-bck2">
      <div className="mx-auto w-11/12 max-w-6xl space-y-16 py-14 md:py-20">
        <div>
          <p className="studio-eyebrow">The product</p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-cd-txt md:text-3xl">
            More of what shipped
          </h2>
        </div>
        {shots.map((block) => (
          <figure key={block.title} className="m-0">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-cd-border bg-white shadow-sm">
              <Image
                src={block.imageUrl!}
                alt={block.imageAlt?.trim() || block.caption?.trim() || block.title || "Product screenshot"}
                fill
                className="object-contain object-top"
                sizes="(max-width: 768px) 100vw, 1152px"
              />
            </div>
            <figcaption className="mt-4 max-w-2xl">
              {block.title && (
                <p className="font-semibold text-cd-txt">{block.title}</p>
              )}
              <p className="mt-1 text-sm leading-relaxed text-cd-shade">
                {block.caption?.trim() || block.body}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
