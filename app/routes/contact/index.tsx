import { useState } from "react";
import type { FormEvent } from "react";
import type { IconType } from "react-icons";
import {
  FaBriefcase,
  FaCheckCircle,
  FaEnvelope,
  FaGithub,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { useLang, type TranslationKey } from "~/text";

const FORMSPREE_URL = "https://formspree.io/f/xkjwzrno";
const EMAIL = "khintheigar1@gmail.com";
const GITHUB_URL = "https://github.com/khinkyaw1011";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition";

const fields: {
  id: "name" | "email" | "subject" | "message";
  type: string;
  label: TranslationKey;
  placeholder: TranslationKey;
}[] = [
  { id: "name", type: "text", label: "contact.name", placeholder: "contact.namePlaceholder" },
  { id: "email", type: "email", label: "contact.email", placeholder: "contact.emailPlaceholder" },
  { id: "subject", type: "text", label: "contact.subject", placeholder: "contact.subjectPlaceholder" },
  { id: "message", type: "textarea", label: "contact.message", placeholder: "contact.messagePlaceholder" },
];

const InfoItem = ({
  icon: Icon,
  label,
  children,
}: {
  icon: IconType;
  label: string;
  children: React.ReactNode;
}) => (
  <li className="flex gap-4">
    <span className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg bg-blue-50 text-blue-600">
      <Icon aria-hidden="true" />
    </span>
    <div className="min-w-0">
      <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{label}</p>
      <div className="text-gray-800 mt-0.5 break-words">{children}</div>
    </div>
  </li>
);

const linkClass = "text-gray-800 hover:text-blue-600 transition-colors";

const ContactPage = () => {
  const { t } = useLang();
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Failed to send");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] rounded-2xl">
      <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{t("contact.title")}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
          {/* Left: contact info */}
          <aside className="md:col-span-2 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">{t("contact.infoTitle")}</h3>
            <ul className="space-y-5">
              <InfoItem icon={FaMapMarkerAlt} label={t("contact.location")}>
                {t("contact.locationValue")}
              </InfoItem>
              <InfoItem icon={FaBriefcase} label={t("contact.availability")}>
                {t("contact.availabilityValue")}
              </InfoItem>
              <InfoItem icon={FaEnvelope} label={t("contact.email")}>
                <a href={`mailto:${EMAIL}`} className={linkClass}>
                  {EMAIL}
                </a>
              </InfoItem>
              <InfoItem icon={FaGithub} label={t("contact.github")}>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  github.com/khinkyaw1011
                </a>
              </InfoItem>
            </ul>
          </aside>

          {/* Right: form */}
          <div className="md:col-span-3 bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
            {status === "success" ? (
              <div className="text-center py-10" role="status">
                <FaCheckCircle className="mx-auto text-5xl text-green-500 mb-4" aria-hidden="true" />
                <h3 className="text-xl font-semibold text-gray-900">{t("contact.successTitle")}</h3>
                <p className="text-gray-600 mt-2">{t("contact.successText")}</p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-blue-600 hover:text-blue-700 font-medium cursor-pointer"
                >
                  {t("contact.sendAnother")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {fields.map(({ id, type, label, placeholder }) => (
                  <div key={id}>
                    <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1.5">
                      {t(label)}
                    </label>
                    {type === "textarea" ? (
                      <textarea
                        id={id}
                        name={id}
                        rows={5}
                        required
                        placeholder={t(placeholder)}
                        className={`${inputClass} resize-y`}
                      />
                    ) : (
                      <input
                        id={id}
                        name={id}
                        type={type}
                        required
                        placeholder={t(placeholder)}
                        className={inputClass}
                      />
                    )}
                  </div>
                ))}

                {status === "error" && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3" role="alert">
                    {t("contact.error")}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg shadow-sm hover:shadow transition-all cursor-pointer w-full disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? t("contact.sending") : t("contact.send")}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
