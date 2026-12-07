import { PageDetails } from "@/components/PageDetails";
import { PageIntro } from "@/components/PageIntro";
import { church, services } from "@/lib/content";

export const metadata = { title: "Visit | Grace Harvest Church" };

export default function VisitPage() {
  return (
    <>
      <PageIntro title="Plan your visit" description="Worship with us at Grace Harvest Church." photo="sanctuary" />
      <section id="visit" className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1fr_1.1fr] md:items-start">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-accent-ink uppercase">
              Join us
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
              Service times
            </h2>
            <p className="mt-3 max-w-md text-muted">
              Come as you are. Parking and accessibility details available at
              the door.
            </p>
          </div>
          <dl className="divide-y divide-line rounded-2xl border border-line bg-wash px-6">
            {services.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-6 py-4"
              >
                <dt className="text-muted">{item.label}</dt>
                <dd className="text-right font-semibold text-navy">{item.time}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-6 py-4">
              <dt className="text-muted">Location</dt>
              <dd className="text-right font-semibold text-navy">{church.address}</dd>
            </div>
          </dl>
        </div>
      </section>
      <PageDetails
        title="What to expect on your first visit"
        action={{ label: "Contact the church", href: `mailto:${church.email}?subject=Planning%20a%20visit` }}
        items={[
          { title: "During the service", text: "Expect a time of worship and teaching from Scripture. You are welcome to come as you are and take part at your own pace." },
          { title: "Coming with children", text: "The Children ministry meets during Sunday services. Contact us before your visit if you have questions about where to go or how to get your children settled." },
          { title: "Parking and accessibility", text: "Ask about parking or accessibility before you arrive, or check with someone at the door when you get here." },
        ]}
      />
    </>
  );
}
