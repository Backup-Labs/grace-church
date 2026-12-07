import { PageDetails } from "@/components/PageDetails";
import { PageIntro } from "@/components/PageIntro";
import { church, events } from "@/lib/content";

export const metadata = { title: "Events | Grace Harvest Church" };

export default function EventsPage() {
  return (
    <>
      <PageIntro title="Church gatherings" description="Worship nights, conferences, and seasonal services." photo="sanctuary" />
      <section id="events" className="bg-wash">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:py-24">
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <li
                key={event.title}
                className="flex flex-col gap-5 rounded-xl border border-line bg-white p-6 sm:p-7"
              >
                <div className="flex w-fit items-baseline gap-2 rounded-xl bg-navy px-4 py-2 text-white">
                  <span className="text-[10px] tracking-[0.14em] text-accent uppercase">
                    {event.mon}
                  </span>
                  <span className="text-2xl font-semibold leading-none">
                    {event.day}
                  </span>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-navy">{event.title}</h2>
                  <p className="mt-1 text-sm text-muted">
                    {event.time} · {event.venue}
                  </p>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                    {event.desc}
                  </p>
                </div>
                <a
                  href={`mailto:${church.email}?subject=${encodeURIComponent(event.title)}`}
                  className="mt-auto inline-flex min-h-11 w-fit items-center rounded-full border border-line px-4 text-sm font-semibold text-navy transition-colors hover:border-navy"
                >
                  Ask about event
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <PageDetails
        title="Before you attend"
        action={{ label: "Find the church address", href: "/visit" }}
        items={[
          { title: "Check the time and venue", text: "Each listing includes a start time and meeting space. Use the event inquiry link for questions about attendance, accessibility, or registration." },
          { title: "Join us on a regular Sunday", text: "If a special event does not fit your schedule, our Sunday services are another opportunity to worship and meet the church family." },
        ]}
      />
    </>
  );
}
