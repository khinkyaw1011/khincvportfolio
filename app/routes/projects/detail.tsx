import { useLang } from '~/text';
import type { Route } from './+types/detail'
import type { Project } from '~/type'
import { FaArrowLeft, FaCheckCircle, FaGithub } from 'react-icons/fa';
import { Link } from 'react-router';
import { projectDetails, type ProjectDetails } from '~/projectDetails';

const API_URL = import.meta.env.VITE_API_URL;
const STRAPI_URL = import.meta.env.VITE_STRAPI_URL;

// Strapi images can be full URLs (Cloudinary) or paths on the Strapi server
const imageUrl = (item: any) => {
  const url = item.images?.formats?.large?.url ?? item.images?.url;
  if (!url) return '/images/no-image.png';
  return url.startsWith('http') ? url : `${STRAPI_URL}${url}`;
};

// Strapi fields win when they exist; otherwise use the content in app/projectDetails.ts
const toProject = (item: any): Project => {
  const local: ProjectDetails = projectDetails[item.documentId] ?? {};
  const details: ProjectDetails = {
    overviewEn: item.overviewEn ?? local.overviewEn,
    overviewJa: item.overviewJa ?? local.overviewJa,
    techStack: item.techStack ?? local.techStack,
    features: item.features ?? local.features,
    highlights: item.highlights ?? local.highlights,
  };
  return {
    id: item.documentId,
    title: item.title,
    description: item.description,
    image: imageUrl(item),
    url: item.url,
    startDate: item.startdate ?? null,
    endDate: item.enddate ?? null,
    category: item.category,
    featured: item.feature,
    githubUrl: item.githubUrl ?? local.githubUrl ?? null,
    details,
  };
};

export async function clientLoader({ params }: Route.ClientLoaderArgs): Promise<Project> {
  // Project links use the documentId; older links may use the numeric id
  const res = await fetch(`${API_URL}/projects/${params.id}?populate=*`);
  if (res.ok) {
    const json = await res.json();
    return toProject(json.data);
  }
  const listRes = await fetch(`${API_URL}/projects?populate=*&filters[id][$eq]=${params.id}`);
  if (!listRes.ok) throw new Response('Project not found', { status: 404 });
  const listJson = await listRes.json();
  if (!listJson.data?.length) throw new Response('Project not found', { status: 404 });
  return toProject(listJson.data[0]);
}

export function HydrateFallback() {
  const { t } = useLang();
  return <div>{t('common.loading')}</div>
}

const sectionTitle = 'text-2xl font-semibold text-gray-900 mb-5';

const ProjectDetailsPage = ({ loaderData }: Route.ComponentProps) => {
  const project = loaderData;
  const { t, lang, formatDateRange } = useLang();
  const { overviewEn, overviewJa, techStack, features, highlights } = project.details ?? {};

  // Use the overview for the current language when there is one; otherwise the Strapi description
  const overview = (lang === 'ja' ? overviewJa : overviewEn) || project.description;
  const featureList = features?.[lang] ?? [];
  const highlightText = highlights?.[lang];
  const dateRange = formatDateRange(project.startDate, project.endDate);
  const hasCaseStudy = !!(techStack?.length || featureList.length || highlightText);

  return (
    <div className="pb-8">
      <Link
        to="/projects"
        className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-1.5 mb-6 transition-colors"
      >
        <FaArrowLeft aria-hidden="true" />
        {t('projects.back')}
      </Link>

      {/* Hero */}
      <div className="grid gap-8 md:grid-cols-2 items-start">
        <div className="bg-white border border-gray-200 rounded-2xl p-2 shadow-sm">
          <img src={project.image} alt={project.title} className="w-full rounded-xl" />
        </div>

        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{project.title}</h1>
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="bg-blue-50 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full">
              {project.category}
            </span>
            {dateRange && <span className="text-sm text-gray-500">{dateRange}</span>}
          </div>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line mb-8">{overview}</p>

          <div className="flex flex-wrap gap-3">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg shadow-sm transition"
              >
                {t('projects.view')}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-medium px-6 py-2.5 rounded-lg transition"
              >
                <FaGithub aria-hidden="true" />
                {t('projects.github')}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Case study */}
      {hasCaseStudy && (
        <div className="max-w-5xl mx-auto mt-12 pt-10 border-t border-gray-200 space-y-12">
          {techStack && techStack.length > 0 && (
            <section>
              <h2 className={sectionTitle}>{t('projects.techStack')}</h2>
              <ul className="flex flex-wrap gap-3">
                {techStack.map((tech) => (
                  <li
                    key={tech}
                    className="bg-slate-100 text-slate-700 border border-slate-200 px-3.5 py-1.5 rounded-lg text-sm font-medium"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {featureList.length > 0 && (
            <section>
              <h2 className={sectionTitle}>{t('projects.features')}</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {featureList.map(({ title, text }) => (
                  <li
                    key={title}
                    className="flex gap-3 bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
                  >
                    <FaCheckCircle className="text-blue-600 mt-1 shrink-0" aria-hidden="true" />
                    <p className="text-gray-600 leading-relaxed">
                      <strong className="block text-gray-900 font-semibold mb-1">{title}</strong>
                      {text}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {highlightText && (
            <section>
              <h2 className={sectionTitle}>{t('projects.highlights')}</h2>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
                <p className="text-gray-700 leading-relaxed">{highlightText}</p>
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectDetailsPage
