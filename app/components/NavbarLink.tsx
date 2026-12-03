
import { NavLink } from 'react-router'
import { useState  } from 'react';
import { FaLaptopCode ,FaTimes,FaBars} from 'react-icons/fa'
import { useLang, type Lang, type TranslationKey } from '~/text';

const links: { to: string; key: TranslationKey }[] = [
    { to: '/', key: 'nav.home' },
    { to: '/projects', key: 'nav.projects' },
    { to: '/about', key: 'nav.about' },
    { to: '/contact', key: 'nav.contact' },
];

const LanguageSwitch = () => {
    const { lang, setLang } = useLang();
    // Plain text switch: 日本語 / English. The current language is blue and bold.
    const btn = (value: Lang, label: string) => (
        <button
            type='button'
            onClick={() => setLang(value)}
            aria-pressed={lang === value}
            className={`cursor-pointer transition-colors ${lang === value ? 'text-blue-600 font-semibold' : 'text-gray-500 hover:text-blue-600'}`}
        >
            {label}
        </button>
    );
    return (
        <div className='flex items-center gap-1.5 text-sm'>
            {btn('ja', '日本語')}
            <span className='text-gray-300' aria-hidden='true'>/</span>
            {btn('en', 'English')}
        </div>
    );
};

const Navbar = () => {
    const [menuOpen,setMenuOpen,]=useState(false);
    const { t } = useLang();
    const base = 'transation hover:text-blue-600';
    const active='text-blue-600 font-semibold '
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <NavLink to='/' className='flex items-center gap-2 text-lg font-bold text-blue-600'>
        <FaLaptopCode className='text-blue-600 text-xl '>

        </FaLaptopCode><span>{t('nav.brand')}</span>
    </NavLink>
            {/* Desktop Nav  */}
            <div className="hidden md:flex items-center gap-6 ">
                <div className="space-x-4 text-sm text-gray-600 ">
                    {links.map(({ to, key }) => (
                        <NavLink key={to} className={({isActive})=>isActive ? active: base } to={to} end={to === '/'}>{t(key)}</NavLink>
                    ))}
                </div>
                <LanguageSwitch />
            </div>
            <div className="md:hidden flex items-center gap-4 ">
                <LanguageSwitch />
                <button onClick={()=>setMenuOpen(!menuOpen)} className='text-blue-600 text-xl cursor-pointer' title={t('nav.menu')}>
                    {menuOpen ? <FaTimes/> :<FaBars/>}

                </button>
            </div>

        </div>
            {/* Mobile view*/}
            {
                menuOpen && (
                    <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-2 space-x-4 text-center">
                        {links.map(({ to, key }) => (
                            <NavLink key={to} className={({isActive})=>isActive ? active: base } to={to} end={to === '/'} onClick={()=>setMenuOpen(false)}>{t(key)}</NavLink>
                        ))}
                    </div>
                )
            }
    </nav>
  )
}
export default Navbar;
