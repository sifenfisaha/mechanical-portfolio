import raceCar from "@/public/images/sunex/cad-aero-race-car.webp";
import roboticJoint from "@/public/images/sunex/robotic-joint-exploded.webp";
import weldingRobot from "@/public/images/sunex/robotic-arm-welding.webp";
import { hero, site } from "../_data/site";
import { Button } from "./button";
import { HeroSlides } from "./hero-slides";

const slides = [
  {
    src: weldingRobot,
    alt: "SUNEX LAB robotic arm welding a fixture, with CAD and stress analysis screens behind it",
  },
  {
    src: roboticJoint,
    alt: "Exploded view of a yellow and black robotic arm joint showing its gears, servo motors, bearings and fasteners",
  },
  {
    src: raceCar,
    alt: "Aero race car concept assembly in SOLIDWORKS, with chassis, sidepods, front wing and suspension links",
  },
];

export function Hero() {
  const [primary, secondary] = hero.ctas;

  return (
    <section
      id="top"
      className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 pb-14 pt-[clamp(16px,4vh,48px)] md:min-h-[calc(100svh-72px)] md:grid-cols-[1.1fr_1fr] md:px-10 md:py-[clamp(16px,4vh,48px)]"
    >
      <div className="relative z-10">
        <p className="text-[12px] font-semibold uppercase leading-relaxed tracking-[0.14em] text-accent-text">
          {site.disciplines}
        </p>

        <h1 className="mt-[clamp(12px,2.6vh,24px)] text-[length:clamp(28px,min(9vw,5.4vh),52px)] font-extrabold uppercase leading-[1.02] tracking-[-0.02em] md:text-[length:clamp(30px,min(5.4vw,6.2vh),60px)]">
          {hero.title.map((line, i) => (
            <span
              key={line}
              className={`block ${i === hero.title.length - 1 ? "text-accent-text" : ""}`}
            >
              {line}
            </span>
          ))}
        </h1>

        <p className="mt-[clamp(14px,3vh,28px)] max-w-[480px] text-[15px] leading-relaxed text-muted">
          {hero.body}
        </p>

        <div className="mt-[clamp(16px,3.2vh,32px)] flex flex-wrap gap-3">
          <Button href={primary.href}>{primary.label}</Button>
          <Button href={secondary.href} variant="secondary">
            {secondary.label}
          </Button>
        </div>
      </div>

      <figure className="relative">
        <div className="blueprint-grid pointer-events-none absolute -inset-10" />
        <div className="relative">
          <HeroSlides slides={slides} />
        </div>
        <figcaption className="relative mt-4 flex items-center gap-3 text-[13px] font-semibold tracking-tight text-ink/80">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {hero.caption}
        </figcaption>
      </figure>
    </section>
  );
}
