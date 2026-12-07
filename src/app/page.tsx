import Image from "next/image";
import Link from "next/link";
import { church, services } from "@/lib/content";

const features = [
  {
    href: "/about",
    title: "Who we are",
    description: "Meet the church family and learn what we believe.",
    photo: "/images/sanctuary.jpg",
    alt: "Sunlight falling across wooden church pews",
    action: "About our church",
  },
  {
    href: "/sermons",
    title: "Teaching for everyday faith",
    description: "Browse recent messages and their Scripture references.",
    photo: "/images/scripture.jpg",
    alt: "An open Bible resting on a lectern",
    action: "Browse sermons",
  },
];

export default function HomePage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
        <section className="relative isolate grid min-h-[32rem] place-items-center overflow-hidden rounded-2xl bg-navy px-5 py-16 text-center text-white sm:rounded-3xl sm:py-24 lg:min-h-[36rem]">
          <Image src="/images/worship.jpg" alt="" fill preload sizes="(min-width: 1280px) 1216px, 100vw" className="-z-20 object-cover object-center" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-navy/50 via-navy/75 to-navy/90" />
          <div className="max-w-4xl">
            <span aria-hidden="true" className="mx-auto mb-7 block h-px w-12 bg-accent" />
            <h1 className="text-balance text-[clamp(2.5rem,7.5vw,6.5rem)] leading-none font-semibold tracking-[-0.065em]">{church.name}</h1>
            <p className="mx-auto mt-5 max-w-md text-pretty text-base leading-relaxed text-white sm:text-lg">
              Join us for worship, grow in Scripture, and serve our community together.
            </p>
            <Link href="/visit" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-accent px-7 text-sm font-semibold text-navy transition-colors hover:bg-white">
              Plan your visit
            </Link>
          </div>
        </section>

        <section id="visit" aria-labelledby="service-times" className="grid gap-5 border-b border-line px-2 py-7 sm:px-4 md:grid-cols-[1.15fr_2.85fr] md:items-center md:gap-8 lg:px-8">
          <div>
            <h2 id="service-times" className="text-lg font-semibold tracking-tight text-navy">Service times</h2>
            <p className="mt-1 text-sm text-muted">{church.address}</p>
          </div>
          <dl className="grid gap-2 sm:grid-cols-3">
            {services.map(({ label, time }) => (
              <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-3 rounded-xl bg-wash px-4 py-3 sm:flex-col sm:gap-y-1">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="font-semibold tabular-nums text-navy">{time}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section aria-labelledby="explore" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2 id="explore" className="mb-7 text-3xl font-semibold tracking-[-0.045em] text-navy sm:mb-9 sm:text-5xl">
          Explore church life
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {features.map(({ href, title, description, photo, alt, action }) => (
            <Link key={href} href={href} id={href.slice(1)} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-wash transition-colors hover:border-navy/30">
              <div className="relative aspect-[16/9] overflow-hidden bg-navy">
                <Image src={photo} alt={alt} fill sizes="(min-width: 1280px) 598px, (min-width: 768px) 50vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-1 flex-col items-start p-5 sm:p-7">
                <h3 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">{title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-muted">{description}</p>
                <span className="mt-5 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors group-hover:border-navy">{action}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="connect" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid gap-7 rounded-2xl bg-navy px-6 py-9 text-white sm:px-9 md:grid-cols-[1fr_auto] md:items-center lg:px-12 lg:py-12">
          <div>
            <h2 id="connect" className="text-3xl font-semibold tracking-tight sm:text-4xl">Find a place to connect</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-soft">
              Get involved during the week through Bible study, youth gatherings, mission work, or one of our other ministries.
            </p>
          </div>
          <Link href="/ministries" className="inline-flex min-h-12 w-fit items-center rounded-full border border-soft/50 px-5 text-sm font-semibold transition-colors hover:bg-white hover:text-navy">
            Explore ministries
          </Link>
        </div>
      </section>
    </div>
  );
}
