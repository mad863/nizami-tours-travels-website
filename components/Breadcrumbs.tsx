import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export function Breadcrumbs({ items }: { items: { label: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-4 pt-6 text-sm text-slate-600">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link className="focus-ring inline-flex items-center gap-1 rounded-sm hover:text-nizamiGreen" href="/">
            <Home className="h-4 w-4" aria-hidden="true" />
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li className="flex items-center gap-2" key={item.href}>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <Link className="focus-ring rounded-sm hover:text-nizamiGreen" href={item.href}>
              {item.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
