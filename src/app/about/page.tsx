import { PageDetails } from "@/components/PageDetails";
import { PageIntro } from "@/components/PageIntro";
import { about, testimonials } from "@/lib/content";

export const metadata = { title: "About | Grace Harvest Church" };

export default function AboutPage() {
  return (
    <>
      <PageIntro title="Who we are" description="Our story, what we believe, and the people who serve this family." photo="worship" />
      <section id="about" className="bg-wash">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:py-24">
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {about.map((item) => (
              <article key={item.n} className="rounded-xl border border-line bg-white p-6 sm:p-7">
                <h2 className="mb-2 text-xl font-semibold text-navy">
                  {item.title}
                </h2>
                <p className="leading-relaxed text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-accent uppercase">
              Testimonials
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              What God is doing
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.cat} className="flex flex-col gap-4 rounded-xl border border-navy-line bg-navy-mid p-6">
                <span className="w-fit rounded-full bg-navy px-3 py-1 text-xs font-semibold tracking-wide text-accent uppercase">
                  {item.cat}
                </span>
                <blockquote className="text-lg leading-relaxed text-soft">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-auto text-sm text-soft/80">
                  <span className="font-medium text-white">{item.who}</span>
                  <span className="mx-2 text-navy-line">·</span>
                  {item.ministry}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <PageDetails
        title="How we live out our faith"
        action={{ label: "Explore our ministries", href: "/ministries" }}
        items={[
          { title: "Worship and Scripture", text: "We gather for worship on Sundays and make room during the week to read Scripture together, ask questions, and encourage one another." },
          { title: "Service and community", text: "Our ministries give people practical ways to care for one another, mentor younger generations, and serve beyond the church walls." },
        ]}
      />
    </>
  );
}
