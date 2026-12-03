import { Link } from "react-router";
import { FaLaptopCode } from "react-icons/fa";
import { useLang, type TranslationKey } from "~/text";
import { externalLinkProps, socials } from "~/socials";

const links: { to: string; key: TranslationKey }[] = [
  { to: "/", key: "nav.home" },
  { to: "/projects", key: "nav.projects" },
  { to: "/about", key: "nav.about" },
  { to: "/contact", key: "nav.contact" },
];

const Footer = () => {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-gray-50 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-3 items-start">
        {/* Brand */}
        <div>
          <Link to="/" className="inline-flex items-center gap-2 text-lg font-bold text-blue-600">
            <FaLaptopCode className="text-xl" aria-hidden="true" />
            <span>{t("nav.brand")}</span>
          </Link>
          <p className="text-sm text-gray-600 mt-3 leading-relaxed">{t("footer.tagline")}</p>
        </div>

        {/* Menu */}
        <nav aria-label={t("footer.menu")}>
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
            {t("footer.menu")}
          </p>
          <ul className="space-y-2 text-sm">
            {links.map(({ to, key }) => (
              <li key={to}>
                <Link to={to} className="text-gray-600 hover:text-blue-600 transition-colors">
                  {t(key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Socials */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
            {t("hero.findMe")}
          </p>
          <div className="flex gap-3">
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                {...externalLinkProps(href)}
                aria-label={label}
                title={label}
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-gray-600 transition hover:-translate-y-0.5 hover:text-blue-600 hover:border-blue-300"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200">
        <p className="max-w-6xl mx-auto px-6 py-4 text-xs text-gray-500 text-center">
          © {year} Khin Theigar Kyaw. {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
