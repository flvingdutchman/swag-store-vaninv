import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  category?: string;
  href: string;
  image?: string;
  name: string;
  price: string;
};

export function ProductCard({
  category,
  href,
  image,
  name,
  price,
}: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-[0_16px_40px_rgba(148,163,184,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_50px_rgba(148,163,184,0.14)]">
      <Link
        href={href}
        className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
      >
        <div className="relative aspect-4/3 overflow-hidden border-b border-stone-200 bg-[linear-gradient(180deg,#fafaf9_0%,#f3f4f6_100%)]">
          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className="object-contain p-6 transition duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-sm text-stone-400">
              Product image coming soon
            </div>
          )}
        </div>

        <div className="space-y-3 p-5">
          {category ? (
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
              {category}
            </p>
          ) : null}
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-lg font-semibold tracking-tight text-stone-950">{name}</h3>
            <p className="whitespace-nowrap text-sm font-semibold text-stone-700">{price}</p>
          </div>
          <p className="text-sm text-stone-500 transition group-hover:text-stone-700">
            View product details
          </p>
        </div>
      </Link>
    </article>
  );
}
