import { Link } from "react-router"
import { useEffect, useState } from "react"
import { SiReact, SiNextdotjs, SiTailwindcss } from "react-icons/si"
import { useLang } from "~/text"
import { externalLinkProps, socials } from "~/socials"

type HeroProps = {
  name?: string;
  text?: string;
};

const skills = [
  { label: "React", icon: SiReact },
  { label: "Next.js", icon: SiNextdotjs },
  { label: "Tailwind CSS", icon: SiTailwindcss },
];

const iconBox =
  "w-12 h-12 flex items-center justify-center rounded-lg bg-white text-gray-600 shadow-[0_6px_18px_rgba(0,0,0,0.08)] transition hover:-translate-y-1 hover:text-blue-600";

const Hero = ({ text }: HeroProps) => {
  const { t } = useLang();
  const greeting = t("hero.greeting");
  const name = t("hero.name");
  const suffix = t("hero.nameSuffix");
  const fullText = `${greeting} ${name}${suffix}`;

  // Typewriter effect: show one more letter every 90ms
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(fullText.length);
      return;
    }
    setCount(0);
    const timer = setInterval(() => {
      setCount((c) => {
        if (c >= fullText.length) {
          clearInterval(timer);
          return c;
        }
        return c + 1;
      });
    }, 90);
    return () => clearInterval(timer);
  }, [fullText]);

  // Split the typed letters into: greeting (dark), name (blue), suffix (dark)
  const greetingLength = greeting.length + 1; // greeting + space
  const nameEnd = greetingLength + name.length;
  const typedGreeting = fullText.slice(0, Math.min(count, greetingLength));
  const typedName = fullText.slice(greetingLength, Math.min(count, nameEnd));
  const typedSuffix = fullText.slice(nameEnd, count);

  return (
    <header className="bg-gray-50 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid gap-12 md:grid-cols-[1.4fr_1fr] items-center">
        {/* Left: intro */}
        <div className="order-2 md:order-1">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-gray-500 mb-4">
            {t("hero.welcome")}
          </p>
          <h1 className="relative text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            <span className="sr-only">{fullText}</span>
            {/* Full text, invisible: keeps the layout steady while typing */}
            <span className="invisible" aria-hidden="true">
              {fullText}
            </span>
            {/* Typed text drawn on top */}
            <span className="absolute inset-0" aria-hidden="true">
              {typedGreeting}
              {typedName && <span className="text-blue-600">{typedName}</span>}
              {typedSuffix}
              <span className="inline-block w-0.5 h-8 md:h-10 bg-blue-600 ml-1 align-middle animate-pulse" />
            </span>
          </h1>
          <p className="text-gray-600 mt-6 max-w-xl leading-relaxed">
            {text ?? t("hero.text")}
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              to="/projects"
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
            >
              {t("hero.viewProjects")}
            </Link>
            <Link
              to="/contact"
              className="border border-blue-500 text-blue-600 px-6 py-2 rounded hover:bg-blue-600 hover:text-white transition"
            >
              {t("hero.contactMe")}
            </Link>
          </div>

          <div className="flex flex-wrap gap-12 mt-12">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-gray-500 mb-4">
                {t("hero.findMe")}
              </p>
              <div className="flex gap-4">
                {socials.map(({ href, label, icon: Icon }) => (
                  <a key={label} href={href} {...externalLinkProps(href)} aria-label={label} title={label} className={iconBox}>
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-gray-500 mb-4">
                {t("hero.bestSkill")}
              </p>
              <div className="flex gap-4">
                {skills.map(({ label, icon: Icon }) => (
                  <span key={label} title={label} aria-label={label} className={iconBox}>
                    <Icon />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: photo */}
        <div className="order-1 md:order-2 flex justify-center">
          <div className="w-full max-w-sm rounded-2xl bg-white p-3 shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-out hover:scale-105">
            <img
              src="/images/khin.jpg"
              alt={t("hero.name")}
              className="w-full aspect-4/5 object-cover object-top rounded-xl"
            />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Hero
