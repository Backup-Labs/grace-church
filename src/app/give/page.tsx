import { PageDetails } from "@/components/PageDetails";
import { PageIntro } from "@/components/PageIntro";
import Link from "next/link";
import { church, connect } from "@/lib/content";

export const metadata = { title: "Give | Grace Harvest Church" };

export default function GivePage() {
  return (
    <>
      <PageIntro title="Give and connect" description="Stay connected with the church family through the week." photo="scripture" />
      <section id="give" className="bg-wash">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="grid gap-5 md:grid-cols-3">
            {connect.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col rounded-xl border border-line bg-white p-6 transition-colors hover:border-navy/30 sm:p-7"
              >
                <h2 className="text-2xl font-semibold tracking-tight text-navy">{item.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {item.text}
                </p>
                <span className="mt-6 w-fit rounded-full bg-wash px-4 py-2 text-sm font-semibold text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                  {item.cta}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <PageDetails
        title="Support the work of the church"
        action={{ label: "Ask about giving", href: `mailto:${church.email}?subject=Giving` }}
        items={[
          { title: "Offerings and project contributions", text: "Reach out to the church for current giving instructions or if you would like to contribute to a particular project." },
          { title: "Give your time", text: "You can also serve through a ministry. Explore opportunities in mission, children and youth, media, and other groups." },
        ]}
      />
    </>
  );
}
