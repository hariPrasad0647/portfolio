import { StarGlyph } from "@/components/art/shapes";

const ITEMS = [
  "Node.js",
  "REST APIs",
  "Payments",
  "Real-time",
  "Express",
  "MongoDB",
  "Socket.IO",
  "MVPs",
  "Integrations",
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-8 pr-8 font-display text-[2.1rem] tracking-[0.06em] sm:text-[2.6rem]"
    >
      {ITEMS.map((item) => (
        <li key={item} className="flex items-center gap-8 whitespace-nowrap">
          {item}
          <StarGlyph className="h-5 w-5 text-[#D9A42B]" />
        </li>
      ))}
    </ul>
  );
}

/** A tilted pine-green band of tools that scrolls sideways forever. */
export default function Ribbon() {
  return (
    <section aria-label="What I work with" className="relative z-10 py-6">
      <div className="-mx-[5%] -rotate-[1.6deg] border-y-[3px] border-outline bg-[#1F5257] pt-2 text-[#F7E8CF] shadow-retro">
        <div className="group flex w-max animate-marquee hover:[animation-play-state:paused]">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
