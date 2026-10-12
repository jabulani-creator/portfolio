import Link from "next/link";
import type { BreadcrumbItem } from "@/lib/seo/jsonLd";

type Props = {
  items: BreadcrumbItem[];
  tone?: "default" | "onDark";
};

export default function PageBreadcrumbs({ items, tone = "default" }: Props) {
  if (items.length < 2) return null;
  const onDark = tone === "onDark";

  return (
    <nav aria-label="Breadcrumb" className={`mb-6 text-sm ${onDark ? "text-white/60" : "text-cd-shade"}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-2">
              {index > 0 && (
                <span className={onDark ? "text-white/30" : "text-cd-border"} aria-hidden>
                  /
                </span>
              )}
              {isLast ? (
                <span className={`font-medium ${onDark ? "text-white" : "text-cd-txt"}`} aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={
                    onDark
                      ? "hover:text-white hover:underline underline-offset-2"
                      : "hover:text-cd-txt hover:underline underline-offset-2"
                  }
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
