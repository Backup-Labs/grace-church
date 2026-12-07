import { PageDetails } from "@/components/PageDetails";
import { PageIntro } from "@/components/PageIntro";
import { sermons } from "@/lib/content";

export const metadata = { title: "Sermons | Grace Harvest Church" };

export default function SermonsPage() {
  return (
    <>
      <PageIntro title="Hear the Word" description="Explore recent messages from our pastors and guest speakers." photo="scripture" />
      <section id="sermons" className="bg-wash">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:py-24">
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {sermons.map((sermon) => (
              <li
                key={sermon.title}
                className="flex flex-col overflow-hidden rounded-xl border border-line bg-white"
              >
                <div className="flex-1 p-6 sm:p-7">
                  <p className="text-sm font-medium text-accent-ink">
                    {sermon.date} · {sermon.scripture}
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-navy">
                    {sermon.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted">{sermon.preacher}</p>
                </div>
                <div className="border-t border-line bg-wash px-6 py-4 sm:px-7">
                  <span className="text-sm tabular-nums text-muted">
                    Duration <span className="ml-2 font-semibold text-navy">{sermon.duration}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <PageDetails
        title="Take the message into your week"
        action={{ label: "Find Bible study times", href: "/visit" }}
        items={[
          { title: "Read the passage in context", text: "Start with the Scripture reference listed beside each message. Read the verses before and after it and consider how they shape the meaning of the passage." },
          { title: "Bring a question to Bible study", text: "Write down something you noticed or a question you want to discuss. Midweek Bible study is an opportunity to read and reflect with others." },
        ]}
      />
    </>
  );
}
