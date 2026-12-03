import { useLang, type TranslationKey } from '~/text';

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
      {/* Intro */}
      <div className="flex flex-col md:flex-row md:items-center gap-10 mb-12">
        <img
          src="/images/khin.jpg"
          alt="Khin Theigar Kyaw"
          className="w-40 h-40 md:w-48 md:h-48 shrink-0 rounded-full object-cover object-top border-4 border-blue-500 shadow-md"
        />
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {t('about.title')}
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            {t('about.intro')}
          </p>
        </div>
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
