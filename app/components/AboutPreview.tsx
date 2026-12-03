import { useLang } from '~/text';
import { Link } from 'react-router';

const AboutPreview = () => {
  const { t } = useLang();
  return (
    <section className='mt-12 p-10 flex flex-col md:flex-row items-center gap-8 bg-white'>
     <div className="w-80">
         <img
        src='/images/khin.jpg'
        alt='profile'
        className='w-32 h-32 rounded-full object-cover border-4 border-blue-500 shadow-md'
      />
     </div>
      <div>
        <h2 className='text-2xl font-bold text-gray-900 mb-2'>{t('aboutPreview.title')}</h2>
        <p className='text-gray-800 mb-4 max-w 4xl'>
          {t('aboutPreview.text')}
        </p>
        <Link
          to='/about'
          className='inline-block text-blue-600 hover:underline text-sm'
        >
          {t('aboutPreview.more')}
        </Link>
      </div>
    </section>
  );
};

export default AboutPreview;
