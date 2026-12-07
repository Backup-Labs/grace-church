import Link from "next/link";

type Props = {
  title: string;
  items: { title: string; text: string }[];
  action: { label: string; href: string };
};

export function PageDetails({ title, items, action }: Props) {
  return (
    <section className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-[1fr_1.5fr] lg:gap-20 lg:py-20">
        <div>
          <h2 className="max-w-md text-3xl font-semibold tracking-tight text-navy sm:text-4xl">{title}</h2>
          <Link href={action.href} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline decoration-accent underline-offset-4">
            {action.label}
          </Link>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {items.map((item) => (
            <article key={item.title} className="py-6">
              <h3 className="text-xl font-semibold tracking-tight text-navy">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
