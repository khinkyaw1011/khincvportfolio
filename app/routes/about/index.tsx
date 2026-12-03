import { Link } from 'react-router';
import { useLang, type TranslationKey } from '~/text';

// Timeline entries, oldest first
const journey: { period: TranslationKey; place: TranslationKey; text: TranslationKey }[] = [
  { period: 'about.journey.uni.period', place: 'about.journey.uni.place', text: 'about.journey.uni.text' },
  { period: 'about.journey.lang.period', place: 'about.journey.lang.place', text: 'about.journey.lang.text' },
  { period: 'about.journey.college.period', place: 'about.journey.college.place', text: 'about.journey.college.text' },
];

const profileRows: { label: TranslationKey; value: TranslationKey }[] = [
  { label: 'about.profile.name', value: 'about.profile.nameValue' },
  { label: 'about.profile.nationality', value: 'about.profile.nationalityValue' },
  { label: 'about.profile.school', value: 'about.profile.schoolValue' },
  { label: 'about.profile.major', value: 'about.profile.majorValue' },
  { label: 'about.profile.languages', value: 'about.profile.languagesValue' },
  { label: 'about.profile.goal', value: 'about.profile.goalValue' },
];

const AboutPage = () => {
  const { t } = useLang();
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 bg-white">
      {/* Intro: photo on the left, greeting, pitch and buttons on the right */}
      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14 mb-16">
        {/* Soft gradient ring around the photo */}
        <div className="shrink-0 rounded-full p-1.5 bg-linear-to-br from-blue-400 via-sky-300 to-indigo-400 shadow-[0_12px_40px_rgba(37,99,235,0.18)]">
          <img
            src="/images/khin.jpg"
            alt="Khin Theigar Kyaw"
            className="w-44 h-44 md:w-56 md:h-56 rounded-full object-cover object-top border-4 border-white"
          />
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('about.title')}
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed max-w-2xl">
            {t('about.pitch')}
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
            <Link
              to="/projects"
              className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition"
            >
              {t('hero.viewProjects')}
            </Link>
            <Link
              to="/contact"
              className="border border-blue-500 text-blue-600 px-6 py-2.5 rounded-lg hover:bg-blue-600 hover:text-white transition"
            >
              {t('hero.contactMe')}
            </Link>
          </div>
        </div>
      </div>

      {/* Journey timeline */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold text-gray-900 mb-8">{t('about.journey.title')}</h2>
        <ol className="relative border-l-2 border-blue-100 ml-3 space-y-10">
          {journey.map(({ period, place, text }) => (
            <li key={place} className="relative pl-8 group">
              <span
                aria-hidden="true"
                className="absolute -left-2.25 top-1.5 w-4 h-4 rounded-full bg-white border-4 border-blue-500 transition-transform group-hover:scale-125"
              />
              <p className="text-sm font-semibold text-blue-600 tracking-wide">{t(period)}</p>
              <h3 className="text-lg font-semibold text-gray-900 mt-1">{t(place)}</h3>
              <p className="text-gray-600 leading-relaxed mt-2">{t(text)}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Profile Details */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">{t('about.profile.title')}</h2>
        <dl className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm divide-y divide-stone-200">
          {profileRows.map(({ label, value }) => (
            <div key={label} className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] group">
              <dt className="bg-stone-100 px-5 py-4 sm:px-8 sm:py-5 font-semibold text-gray-800 flex items-center">
                {t(label)}
              </dt>
              <dd className="px-5 py-4 sm:px-8 sm:py-5 text-gray-600 leading-relaxed flex items-center transition-colors group-hover:bg-slate-50">
                {t(value)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default AboutPage;
