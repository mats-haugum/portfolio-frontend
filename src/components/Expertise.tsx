import { expertise } from "@/lib/data";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function Expertise() {
  return (
    <section id="expertise" className="mx-auto max-w-6xl px-6 pb-32 pt-40 sm:px-10">
      <SectionHeading path="/expertise" title="What I do" />

      <div className="grid gap-6 sm:grid-cols-2">
        {expertise.map((item, i) => (
          <Reveal
            key={item.title}
            // Stagger by column, not list position: with i * 0.1 the last cards
            // in a long grid waited most of a second after scrolling into view.
            delay={(i % 2) * 0.1}
            // if you want to use hover effect: add hover:border-accent/50 to className
            className="rounded-2xl border border-border bg-surface p-6 transition-colors"
          >
            <h3 className="text-lg font-semibold text-foreground">
              {item.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {item.description}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-transparent bg-accent/13 px-[0.8rem] py-[0.3rem] font-mono text-[13px] text-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
