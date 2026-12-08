import React, { useMemo, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Globe, LogIn, LogOut, Menu, ShieldCheck, X } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { HERITAGE_ASSETS } from '../data/assets';

interface NavGroup {
  key: 'lineage' | 'chronicle' | 'memories' | 'custom';
  headingEn: string;
  headingHi: string;
  links: Array<{ to: string; labelEn: string; labelHi: string }>;
}

const BASE_ARCHIVE_GROUPS: NavGroup[] = [
  {
    key: 'lineage',
    headingEn: 'Lineage & Identity',
    headingHi: 'वंशावली एवं पहचान',
    links: [
      { to: '/', labelEn: 'Home', labelHi: 'मुख्य पृष्ठ' },
      { to: '/tree', labelEn: 'Family Tree', labelHi: 'वंशावली' },
      { to: '/members', labelEn: 'Family Members', labelHi: 'परिवार के सदस्य' },
      { to: '/branches', labelEn: 'Family Branches', labelHi: 'परिवार शाखाएँ' },
      { to: '/gotra', labelEn: 'Gotra & Identity', labelHi: 'गोत्र एवं पहचान' },
    ],
  },
  {
    key: 'chronicle',
    headingEn: 'Chronicle & Geography',
    headingHi: 'इतिहास एवं स्थान',
    links: [
      { to: '/about', labelEn: 'About Kerapa Family', labelHi: 'परिवार परिचय' },
      { to: '/history', labelEn: 'Family History', labelHi: 'परिवार का इतिहास' },
      { to: '/parbatsar', labelEn: 'Ancestral Parbatsar', labelHi: 'हमारा परबतसर' },
      { to: '/map', labelEn: 'Residence Map', labelHi: 'निवास मानचित्र' },
      { to: '/sitemap', labelEn: 'Archive Sitemap', labelHi: 'वेबसाइट मानचित्र' },
    ],
  },
  {
    key: 'memories',
    headingEn: 'Memories & Community',
    headingHi: 'स्मृतियां एवं संवाद',
    links: [
      { to: '/photos', labelEn: 'Photo Gallery', labelHi: 'चित्र संग्रह' },
      { to: '/videos', labelEn: 'Video Gallery', labelHi: 'चलचित्र संग्रह' },
      { to: '/events', labelEn: 'Events, Birthdays & Anniversaries', labelHi: 'कार्यक्रम, जन्मदिन एवं वर्षगाँठ' },
      { to: '/tributes', labelEn: 'Memories & Tributes', labelHi: 'स्मृतियां एवं श्रद्धांजलि' },
      { to: '/contact', labelEn: 'Contact', labelHi: 'संपर्क एवं योगदान' },
      { to: '/admin', labelEn: 'Admin Dashboard', labelHi: 'प्रबंधन केंद्र' },
    ],
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { language, setLanguage, t, user, isAdmin, signInWithGoogle, signOutUser, usingDemoFallback, customPages } =
    useArchive();
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const archiveGroups = useMemo<NavGroup[]>(() => {
    const navPages = customPages.filter((p) => p.status === 'published' && p.showInNav);
    const groups: NavGroup[] = BASE_ARCHIVE_GROUPS.map((g) => ({
      ...g,
      links: [
        ...g.links,
        ...navPages
          .filter((p) => p.navGroup === g.key)
          .map((p) => ({
            to: `/page/${p.slug}`,
            labelEn: p.title,
            labelHi: p.titleHi || p.title,
          })),
      ],
    }));

    const standalonePages = navPages.filter((p) => p.navGroup === 'custom');
    if (standalonePages.length > 0) {
      groups.push({
        key: 'custom',
        headingEn: 'Special Pages',
        headingHi: 'विशेष पृष्ठ',
        links: standalonePages.map((p) => ({
          to: `/page/${p.slug}`,
          labelEn: p.title,
          labelHi: p.titleHi || p.title,
        })),
      });
    }
    return groups;
  }, [customPages]);

  const closeMenus = () => {
    setDirectoryOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5FB] text-[#1A1030]">
      {/* Obsidian Purple & Sunburst Yellow Header: Single row, strictly 3 zones separated by gap-8 */}
      <header
        className="sticky top-0 z-40 text-white border-b border-[#FFE956]/35 shadow-md"
        style={{
          background: 'linear-gradient(90deg, #160733 0%, #240E4E 52%, #35176E 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-8">
          {/* Zone 1: Official Crest Logo + Brand Wordmark */}
          <Link
            to="/"
            onClick={closeMenus}
            className="inline-flex items-center gap-3 font-serif text-xl sm:text-2xl font-bold tracking-tight text-white hover:text-[#FFE956] transition-colors whitespace-nowrap shrink-0"
          >
            <img
              src={HERITAGE_ASSETS.FAMILY_CREST}
              alt={t('Kerapa Family – Parbatsar Logo', 'केरापा परिवार – परबतसर लोगो')}
              referrerPolicy="no-referrer"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-[#FFE956] shadow-sm bg-white shrink-0"
            />
            <span>{t('Kerapa Family', 'केरापा परिवार')}</span>
          </Link>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label={t('Primary navigation', 'मुख्य नेविगेशन')}
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/90"
          >
            <NavLink
              to="/tree"
              onClick={closeMenus}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'border-[#FFE956] text-[#FFE956] font-semibold'
                    : 'border-transparent hover:text-[#FFE956]'
                }`
              }
            >
              {t('Family Tree', 'वंशावली')}
            </NavLink>
            <NavLink
              to="/history"
              onClick={closeMenus}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'border-[#FFE956] text-[#FFE956] font-semibold'
                    : 'border-transparent hover:text-[#FFE956]'
                }`
              }
            >
              {t('History', 'इतिहास')}
            </NavLink>
            <NavLink
              to="/members"
              onClick={closeMenus}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'border-[#FFE956] text-[#FFE956] font-semibold'
                    : 'border-transparent hover:text-[#FFE956]'
                }`
              }
            >
              {t('Members', 'सदस्य')}
            </NavLink>
            <NavLink
              to="/parbatsar"
              onClick={closeMenus}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'border-[#FFE956] text-[#FFE956] font-semibold'
                    : 'border-transparent hover:text-[#FFE956]'
                }`
              }
            >
              {t('Parbatsar', 'परबतसर')}
            </NavLink>
            <button
              type="button"
              onClick={() => setDirectoryOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 cursor-pointer ${
                directoryOpen
                  ? 'border-[#FFE956] text-[#FFE956] font-semibold'
                  : 'border-transparent hover:text-[#FFE956]'
              }`}
              aria-expanded={directoryOpen}
            >
              <span>{t('All Sections', 'सभी विभाग')}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  directoryOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                closeMenus();
                if (user) {
                  navigate('/admin');
                } else {
                  signInWithGoogle();
                }
              }}
              className="hidden sm:inline-flex btn-royal-gold btn-royal-sm"
            >
              {user ? (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isAdmin ? t('Admin Panel', 'एडमिन पैनल') : t('Member Portal', 'सदस्य पोर्टल')}</span>
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>{t('Family Sign In', 'परिवार लॉगिन')}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-[#FFE956]/55 bg-[#160733]/75 text-[#FFE956] hover:bg-[#FFE956] hover:text-[#240E4E] transition-colors"
              aria-label={t('Open navigation menu', 'मेनू खोलें')}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Archive Index Mega-Drawer */}
        {directoryOpen && (
          <div className="hidden lg:block border-t border-[#DDD5EE] bg-white text-[#1A1030] shadow-xl">
            <div
              className={`max-w-7xl mx-auto px-8 py-8 grid gap-10 ${
                archiveGroups.length > 3 ? 'grid-cols-4' : 'grid-cols-3'
              }`}
            >
              {archiveGroups.map((group) => (
                <div key={group.headingEn}>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#8A6D00] font-semibold mb-4 pb-2 border-b border-[#DDD5EE]">
                    {t(group.headingEn, group.headingHi)}
                  </p>
                  <ul className="space-y-2">
                    {group.links.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={closeMenus}
                          className={`block py-1 text-sm transition-colors ${
                            location.pathname === item.to
                              ? 'text-[#240E4E] font-bold underline decoration-[#FFE956] decoration-2 underline-offset-4'
                              : 'text-[#463B5E] hover:text-[#240E4E]'
                          }`}
                        >
                          {t(item.labelEn, item.labelHi)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Mobile Full Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#DDD5EE] bg-[#F7F5FB] text-[#1A1030] max-h-[82vh] overflow-y-auto px-4 sm:px-6 py-6 space-y-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#DDD5EE]">
              <button
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                className="btn-royal-secondary btn-royal-sm"
              >
                <Globe className="w-4 h-4 text-[#240E4E]" />
                <span>{language === 'en' ? 'हिन्दी में देखें' : 'Switch to English'}</span>
              </button>
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    closeMenus();
                    navigate('/admin');
                  }}
                  className="btn-royal btn-royal-sm"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isAdmin ? t('Admin Panel', 'एडमिन पैनल') : t('Member Portal', 'सदस्य पोर्टल')}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    closeMenus();
                    signInWithGoogle();
                  }}
                  className="btn-royal btn-royal-sm"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{t('Family Sign In', 'परिवार लॉगिन')}</span>
                </button>
              )}
            </div>

            {archiveGroups.map((group) => (
              <div key={group.headingEn}>
                <p className="text-xs uppercase tracking-[0.16em] text-[#8A6D00] font-semibold mb-2">
                  {t(group.headingEn, group.headingHi)}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {group.links.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeMenus}
                      className={`min-h-[44px] flex items-center px-3.5 rounded-lg text-sm transition-colors ${
                        location.pathname === item.to
                          ? 'bg-[#240E4E] text-[#FFE956] font-semibold'
                          : 'text-[#463B5E] hover:bg-[#EFEBF8]'
                      }`}
                    >
                      {t(item.labelEn, item.labelHi)}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </header>

      {/* Non-sticky Obsidian Purple Utility Strip with Sunburst Yellow Language Tabs */}
      <div
        className="border-b border-[#FFE956]/40 text-white"
        style={{
          background: 'linear-gradient(90deg, #12052B 0%, #1E0B42 50%, #240E4E 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="font-semibold text-[#FFE956]">
              {t(
                'Near Petrol Pump, Ward No. 19 · Tehsil Parbatsar, District: Didwana-Kuchaman (Nagaur), Raj.',
                'पेट्रोल पंप के पास, वार्ड नं. 19 · तहसील परबतसर, जिला: डीडवाना-कुचामन (नागौर), राज.',
              )}
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[#B9A3E3]">·</span>
            <span className="hidden sm:inline truncate text-white/90">
              {usingDemoFallback
                ? t(
                    'Verified Kerapa Lineage Active · Sign in as Admin to sync to Cloud Firestore',
                    'सत्यापित केरापा वंशावली सक्रिय · क्लाउड डेटाबेस में सिंक करने हेतु एडमिन लॉगिन करें',
                  )
                : t(
                    'Live Digital Heritage Record · Cloud Firestore',
                    'लाइव डिजिटल पारिवारिक अभिलेख · क्लाउड डेटाबेस',
                  )}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0 ml-auto">
            <div className="inline-flex items-center p-0.5 bg-[#160733] rounded-lg border border-[#FFE956]/45">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all duration-150 cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#FFE956] text-[#240E4E] shadow-xs'
                    : 'text-white/90 hover:text-[#FFE956]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all duration-150 cursor-pointer ${
                  language === 'hi'
                    ? 'bg-[#FFE956] text-[#240E4E] shadow-xs'
                    : 'text-white/90 hover:text-[#FFE956]'
                }`}
              >
                हिन्दी
              </button>
            </div>

            {user && (
              <button
                type="button"
                onClick={signOutUser}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-white/90 hover:text-[#FFE956] transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t('Sign Out', 'लॉगआउट')}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Heritage Museum Footer */}
      <footer className="border-t border-[#DDD5EE] bg-[#EFEBF8] text-[#1A1030] mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          <div className="md:col-span-4 space-y-5">
            <div className="flex items-center gap-4">
              <img
                src={HERITAGE_ASSETS.FAMILY_CREST}
                alt={t('Kerapa Family Crest', 'केरापा परिवार प्रतीक चिह्न')}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-full object-cover border-2 border-[#D4B516] shadow-sm bg-white shrink-0"
              />
              <div>
                <p className="font-serif text-xl font-bold text-[#240E4E] leading-tight">
                  {t('Kerapa Family – Parbatsar', 'केरापा परिवार – परबतसर')}
                </p>
                <p className="text-xs text-[#52466B] mt-0.5">
                  {t('Our Roots, Our Identity, Our Legacy', 'हमारी जड़ें, हमारी पहचान, हमारी विरासत')}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#52466B] leading-relaxed">
              {t(
                'A permanent digital family archive preserving verified Vanshavali, ancestral history, customs, and memories across generations.',
                'भावी पीढ़ियों के लिए केरापा परिवार की सत्यापित वंशावली, इतिहास, संस्कार और स्मृतियों का स्थायी डिजिटल संग्रह।',
              )}
            </p>
            <div className="pt-3 border-t border-[#DDD5EE] text-xs text-[#463B5E] space-y-1">
              <p className="font-semibold text-[#240E4E] uppercase tracking-[0.12em]">
                {t('Ancestral Residence', 'पारिवारिक निवास')}
              </p>
              <p className="leading-relaxed">
                {t(
                  'Near Petrol Pump, Ward No. 19 · Tehsil Parbatsar, District: Didwana-Kuchaman (Nagaur), Raj.',
                  'पेट्रोल पंप के पास, वार्ड नं. 19 · तहसील परबतसर, जिला: डीडवाना-कुचामन (नागौर), राज.',
                )}
              </p>
            </div>
          </div>

          <div
            className={`md:col-span-8 grid grid-cols-1 gap-8 ${
              archiveGroups.length > 3 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
            }`}
          >
            {archiveGroups.map((group) => (
              <div key={group.headingEn}>
                <p className="text-xs uppercase tracking-[0.15em] text-[#240E4E] font-semibold mb-3.5 pb-2 border-b border-[#DDD5EE]">
                  {t(group.headingEn, group.headingHi)}
                </p>
                <ul className="space-y-2 text-sm text-[#52466B]">
                  {group.links.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="hover:text-[#240E4E] transition-colors inline-block py-0.5"
                      >
                        {t(item.labelEn, item.labelHi)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#FFE956]/30 bg-[#240E4E] text-white/90 py-5 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span>
              © {new Date().getFullYear()}{' '}
              {t(
                'Kerapa Family Digital Heritage Archive · Parbatsar, Rajasthan',
                'केरापा परिवार डिजिटल विरासत अभिलेखागार · परबतसर, राजस्थान',
              )}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/sitemap" className="font-semibold text-[#FFE956] hover:underline">
                {t('Sitemap', 'साइटमैप')}
              </Link>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-[#FFE956] transition-colors"
              >
                XML
              </a>
              <span aria-hidden="true" className="text-[#B9A3E3]">·</span>
              <span className="text-white/80">
                {t(
                  'Privacy-First · Consent-Based Media · Admin Verified',
                  'गोपनीयता सुरक्षित · सहमति आधारित मीडिया · एडमिन सत्यापित',
                )}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
