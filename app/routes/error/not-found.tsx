import { useLang } from '~/text';
import { Link } from 'react-router';

const NotFoundPage = () => {
  const { t } = useLang();
  return (
    <div className='flex flex-col items-center justify-center text-center px-6 min-h-[70vh]'>
      <h1 className='text-6xl font-extrabold text-blue-600 mb-2'>404</h1>
      <h2 className='text-2xl font-semibold text-gray-800 mb-2'>
        {t('notFound.title')}
      </h2>
      <p className='text-gray-500 mb-6 max-w-md'>
        {t('notFound.text')}
      </p>
      <Link
        to='/'
        className='inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition'
      >
        {t('notFound.home')}
      </Link>
    </div>
  );
};

export default NotFoundPage;
