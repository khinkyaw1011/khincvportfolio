import type { IconType } from "react-icons";
import {
  SiStrapi,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { useLang, type TranslationKey } from "~/text";
import SectionTitle from "./SectionTitle";

type Skill = {
  name: string;
  icon: IconType;
  color: string; // brand color for the icon
  category: TranslationKey;
};

const skills: Skill[] = [
  { name: "React", icon: SiReact, color: "#149ECA", category: "about.tech.frontend" },
  { name: "Next.js", icon: SiNextdotjs, color: "#111827", category: "about.tech.frontend" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", category: "about.tech.frontend" },
  { name: "JavaScript", icon: SiJavascript, color: "#D4B300", category: "about.tech.frontend" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", category: "about.tech.frontend" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E", category: "about.tech.backend" },
  { name: "Strapi CMS", icon: SiStrapi, color: "#4945FF", category: "about.tech.backend" },
  { name: "Prisma", icon: SiPrisma, color: "#2D3748", category: "about.tech.backend" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", category: "about.tech.backend" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248", category: "about.tech.backend" },
  { name: "Python", icon: SiPython, color: "#3776AB", category: "about.tech.tools" },
  { name: "Git / GitHub", icon: SiGithub, color: "#181717", category: "about.tech.tools" },
];

const SkillCards = () => {
  const { t } = useLang();
  return (
    <section className="py-12 border-t border-gray-200">
      <SectionTitle label={t("home.skillsLabel")} title={t("home.skills")} />
      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        {skills.map(({ name, icon: Icon, color, category }) => (
          <div
            key={name}
            className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
          >
            <div className="w-12 h-12 shrink-0 flex items-center justify-center rounded-lg bg-gray-50">
              <Icon className="text-2xl" style={{ color }} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-gray-800 truncate">{name}</p>
              <p className="text-xs text-gray-500">{t(category)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillCards;
