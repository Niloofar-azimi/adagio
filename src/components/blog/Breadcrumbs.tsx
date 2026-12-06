import Link from "next/link";
import { Fragment } from "react";

export interface Crumb {
  label: string;
  /** Omitted for the current (last) page. */
  href?: string;
}

/** Breadcrumb trail with "/" separators, as rendered by the reference site. */
export default function Breadcrumbs({
  items,
  className = "",
}: {
  items: Crumb[];
  className?: string;
}) {
  return (
    <nav aria-label="مسیر صفحه" className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        {items.map((item, index) => (
          <Fragment key={`${item.label}-${index}`}>
            {index > 0 && <li aria-hidden="true">/</li>}
            <li className={item.href ? undefined : "text-foreground"}>
              {item.href ? (
                <Link href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              ) : (
                item.label
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
