"use client";
import { Link, usePathname } from "@/i18n/navigation";

const itemClass = "text-[12px] text-[#AAAAAA] block truncate";
const sepClass = `opacity-40 shrink-0 ${itemClass}`;

function normalize(items) {
  const list = items.filter(Boolean).map((item) => ({
    ...item,
    href: item.href && !item.href.startsWith("/") ? "/" + item.href : item.href,
  }));
  if (list[0]?.href !== "/") list.unshift({ href: "/", label: "home" });
  return list;
}

export default function Breadcrumbs({ items, className = "", ...props }) {
  const pName = usePathname();
  const list = normalize(items);
  const last = list.length - 1;
  const top =
    pName.indexOf("[product_cat]") > -1 ? "top-10 max-l:top-8" : "top-10";
  return (
    <nav
      {...props}
      aria-label="breadcrumb"
      className={`absolute ${top} left-4 max-m:left-[5vw] right-4 max-m:right-[5vw] z-10 lowercase ${className}`}
    >
      <ol className="flex items-center gap-[5px] min-w-0 overflow-hidden">
        {list.map((item, i) => (
          <li
            key={`${item.href || item.label}-${i}`}
            className={`flex items-center gap-x-[5px] ${i === 0 ? "shrink-0 min-w-0" : i === last ? "shrink-[0.2] min-w-[4ch]" : "shrink min-w-[2ch]"}`}
          >
            {i > 0 && (
              <span className={sepClass} aria-hidden="true">
                •
              </span>
            )}
            {item.href ? (
              <Link
                href={item.href}
                className={`${itemClass} max-xs:max-w-[10ch]`}
                data-link
                data-next={item.label}
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={`${itemClass} underline max-xs:max-w-[12ch]`}
                aria-current="page"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
