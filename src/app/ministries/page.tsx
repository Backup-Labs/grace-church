import { PageDetails } from "@/components/PageDetails";
import { PageIntro } from "@/components/PageIntro";
import { church, ministries } from "@/lib/content";

export const metadata = { title: "Ministries | Grace Harvest Church" };

export default function MinistriesPage() {
  return (
    <>
      <PageIntro title="Find your place" description="Serve, grow, and belong with a ministry that fits your season." photo="worship" />
      <section id="ministries" className="bg-wash">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ministries.map((ministry) => (
              <article key={ministry.name} className="flex flex-col rounded-xl border border-line bg-white p-6 sm:p-7">
                <h2 className="text-2xl font-semibold tracking-tight text-navy">
                  {ministry.name}
                </h2>
                <p className="mt-2 mb-6 flex-1 text-sm leading-relaxed text-muted">
                  {ministry.tagline}
                </p>
                <p className="w-fit rounded-full bg-wash px-3 py-2 text-xs font-medium text-accent-ink">
                  Meets · {ministry.meets}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <PageDetails
        title="Find a group or a way to serve"
        action={{ label: "Ask about a ministry", href: `mailto:${church.email}?subject=Ministry%20inquiry` }}
        items={[
          { title: "Start with your interests", text: "Choose a group based on your season of life or the way you would like to serve. Each ministry listing includes its usual meeting schedule." },
          { title: "Ask before you come", text: "Tell us which group interests you and ask about its next meeting, where to go, or what volunteering involves." },
        ]}
      />
    </>
  );
}
