import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  ExternalLink,
  FileCode2,
  GitBranch,
  Layers,
  Map as MapIcon,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useArchive } from '../context/ArchiveContext';

const CORE_SECTIONS = [
  {
    headingEn: 'Lineage & Identity',
    headingHi: 'वंशावली एवं पहचान',
    items: [
      { to: '/', en: 'Home', hi: 'मुख्य पृष्ठ', descEn: 'Archive monograph & overview', descHi: 'अभिलेखागार मुख्य परिचय' },
      { to: '/tree', en: 'Family Tree (Vanshavali)', hi: 'वंशावली वृक्ष', descEn: 'Interactive multi-generation tree', descHi: 'पीढ़ी दर पीढ़ी संवादात्मक वृक्ष' },
      { to: '/members', en: 'Family Members Directory', hi: 'परिवार सदस्य निर्देशिका', descEn: 'Searchable verified profiles', descHi: 'सदस्यों की खोज योग्य सूची' },
      { to: '/branches', en: 'Family Branches', hi: 'परिवार शाखाएँ', descEn: 'Parbatsar, Manpura & Makrana lines', descHi: 'प्रमुख पारिवारिक शाखाएँ' },
      { to: '/gotra', en: 'Gotra & Identity', hi: 'गोत्र एवं पहचान', descEn: 'Ancestral gotra & Kuldevi notes', descHi: 'गोत्र व कुलदेवी परंपरा' },
    ],
  },
  {
    headingEn: 'Chronicle & Geography',
    headingHi: 'इतिहास एवं स्थान',
    items: [
      { to: '/about', en: 'About Kerapa Family', hi: 'परिवार परिचय', descEn: 'Mission & archival stewardship', descHi: 'अभिलेखागार का उद्देश्य' },
      { to: '/history', en: 'Family History', hi: 'परिवार का इतिहास', descEn: 'Generational timeline & milestones', descHi: 'ऐतिहासिक समयरेखा व घटनाएं' },
      { to: '/parbatsar', en: 'Ancestral Parbatsar', hi: 'हमारा परबतसर', descEn: 'Didwana-Kuchaman (Nagaur) roots', descHi: 'पैतृक स्थान एवं स्थापत्य' },
      { to: '/map', en: 'Residence Map', hi: 'निवास मानचित्र', descEn: 'Connected cities across Rajasthan', descHi: 'परिवार के जुड़े हुए नगर' },
    ],
  },
  {
    headingEn: 'Memories & Community',
    headingHi: 'स्मृतियां एवं संवाद',
    items: [
      { to: '/photos', en: 'Photo Gallery', hi: 'चित्र संग्रह', descEn: 'Curated heritage photography', descHi: 'ऐतिहासिक एवं पारिवारिक चित्र' },
      { to: '/videos', en: 'Video Gallery', hi: 'चलचित्र संग्रह', descEn: 'Oral histories & ceremonies', descHi: 'पारिवारिक वीडियो अभिलेख' },
      { to: '/events', en: 'Family Events', hi: 'पारिवारिक कार्यक्रम', descEn: 'Gatherings & announcements', descHi: 'उत्सव एवं सूचनाएँ' },
      { to: '/tributes', en: 'Memories & Tributes', hi: 'स्मृतियां एवं श्रद्धांजलि', descEn: 'Honoring beloved elders', descHi: 'पूर्वजों की पावन स्मृतियां' },
      { to: '/contact', en: 'Contact & Contribute', hi: 'संपर्क एवं योगदान', descEn: 'Submit updates & corrections', descHi: 'संशोधन एवं विवरण भेजें' },
    ],
  },
];

export function SitemapPage() {
  const { t, members, branches, customPages } = useArchive();

  const publishedPages = useMemo(
    () => customPages.filter((p) => p.status === 'published'),
    [customPages],
  );

  const membersByGeneration = useMemo(() => {
    const grouped = new Map<number, typeof members>();
    for (const m of members) {
      const list = grouped.get(m.generation) || [];
      list.push(m);
      grouped.set(m.generation, list);
    }
    return Array.from(grouped.entries()).sort((a, b) => a[0] - b[0]);
  }, [members]);

  return (
    <div>
      <PageHeader
        kickerEn="Archive Index · Navigation & SEO"
        kickerHi="अभिलेखागार सूचकांक · संपूर्ण नेविगेशन"
        titleEn="Website Sitemap"
        titleHi="वेबसाइट मानचित्र (साइटमैप)"
        subtitleEn="Complete structural directory of every section, family branch, verified member profile, custom page, and search-engine XML sitemap of Kerapa Family – Parbatsar."
        subtitleHi="केरापा परिवार – परबतसर डिजिटल विरासत अभिलेखागार के सभी विभागों, शाखाओं, सत्यापित सदस्यों, विशेष पृष्ठों एवं XML साइटमैप की संपूर्ण सूची।"
        actions={
          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal-secondary btn-royal-sm"
          >
            <FileCode2 className="w-4 h-4 text-[#240E4E]" />
            <span>{t('Open XML Sitemap', 'XML साइटमैप खोलें')}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        {/* Core Archive Sections */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#8A6D00] font-semibold">
            <Compass className="w-4 h-4" />
            <span>{t('Core Archive Sections', 'प्रमुख अभिलेखागार विभाग')}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_SECTIONS.map((group) => (
              <div key={group.headingEn} className="archive-card p-6 sm:p-7 space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-[#240E4E] pb-3 border-b border-[#DDD5EE]">
                  {t(group.headingEn, group.headingHi)}
                </h2>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="group flex items-start justify-between gap-3 py-1.5 rounded-lg hover:text-[#240E4E] transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#1A1030] group-hover:text-[#240E4E] transition-colors">
                            {t(item.en, item.hi)}
                          </p>
                          <p className="text-xs text-[#52466B] mt-0.5">
                            {t(item.descEn, item.descHi)}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#8A6D00] shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Published Admin Custom Pages */}
        {publishedPages.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#143B2E] font-semibold">
              <Layers className="w-4 h-4" />
              <span>{t('Special Archive Pages', 'विशेष अभिलेख पृष्ठ')}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {publishedPages.map((page) => (
                <Link
                  key={page.id}
                  to={`/page/${page.slug}`}
                  className="archive-card-interactive p-5 flex items-start justify-between gap-4"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A6D00] font-semibold">
                      /page/{page.slug}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#1A1030]">
                      {t(page.title, page.titleHi || page.title)}
                    </h3>
                    {(page.summary || page.summaryHi) && (
                      <p className="text-xs text-[#52466B] line-clamp-2">
                        {t(page.summary || '', page.summaryHi || '')}
                      </p>
                    )}
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#240E4E] shrink-0 mt-1" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Family Branches Index */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#240E4E] font-semibold">
              <GitBranch className="w-4 h-4" />
              <span>{t('Recorded Family Branches', 'अभिलेखित परिवार शाखाएँ')}</span>
            </div>
            <Link to="/branches" className="btn-royal-ghost btn-royal-sm">
              <span>{t('Explore Branches', 'शाखाएँ देखें')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {branches.map((branch) => (
              <Link
                key={branch.id}
                to="/branches"
                className="archive-card-interactive p-5 space-y-1.5"
              >
                <p className="text-xs uppercase tracking-[0.12em] text-[#8A6D00] font-semibold">
                  {branch.originPlace || 'Parbatsar, Rajasthan'}
                </p>
                <h3 className="font-serif text-lg font-semibold text-[#1A1030] leading-snug">
                  {t(branch.name, branch.nameHi || branch.name)}
                </h3>
                {(branch.description || branch.descriptionHi) && (
                  <p className="text-xs text-[#52466B] line-clamp-2">
                    {t(branch.description || '', branch.descriptionHi || '')}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>

        {/* Member Profiles Index by Generation */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#143B2E] font-semibold">
              <Users className="w-4 h-4" />
              <span>{t('Family Member Profiles by Generation', 'पीढ़ी अनुसार परिवार सदस्य विवरण')}</span>
            </div>
            <Link to="/members" className="btn-royal-ghost btn-royal-sm">
              <span>{t('Open Full Directory', 'पूर्ण निर्देशिका देखें')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-5">
            {membersByGeneration.map(([gen, genMembers]) => (
              <div key={gen} className="archive-card p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DDD5EE]">
                  <h3 className="font-serif text-xl font-semibold text-[#240E4E]">
                    {t(`Generation ${gen}`, `पीढ़ी ${gen}`)}
                  </h3>
                  <span className="text-xs font-mono text-[#52466B] tabular-nums">
                    {t(`${genMembers.length} profiles`, `${genMembers.length} सदस्य`)}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
                  {genMembers.map((member) => (
                    <Link
                      key={member.id}
                      to={`/members/${member.id}`}
                      className="group flex items-center justify-between gap-2 py-1.5 text-sm text-[#1A1030] hover:text-[#240E4E] transition-colors"
                    >
                      <span className="truncate font-medium">
                        {t(member.fullName, member.fullNameHi || member.fullName)}
                      </span>
                      <span className="text-xs text-[#52466B] shrink-0 group-hover:text-[#240E4E]">
                        {member.city || t('Parbatsar', 'परबतसर')}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Crawler & Technical SEO Resources */}
        <section className="bg-[#EFEBF8] border border-[#DDD5EE] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#240E4E] font-semibold">
              <MapIcon className="w-4 h-4" />
              <span>{t('Search Engine & Standards Compliance', 'सर्च इंजन एवं तकनीकी मानक')}</span>
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#1A1030]">
              {t('Machine-Readable XML Sitemap & Robots Policy', 'मशीन-पठनीय XML साइटमैप एवं रोबोट्स नीति')}
            </h2>
            <p className="text-sm text-[#52466B] leading-relaxed">
              {t(
                'Public heritage pages are indexed with bilingual OpenGraph cards, Schema.org structured data, and canonical URLs, while private admin routes remain excluded from search crawlers.',
                'सार्वजनिक विरासत पृष्ठ द्विभाषी OpenGraph कार्ड, Schema.org डेटा एवं कैनोनिकल URL से सुसज्जित हैं, जबकि एडमिन पृष्ठ गोपनीय रखे गए हैं।',
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal btn-royal-sm"
            >
              <FileCode2 className="w-4 h-4" />
              <span>sitemap.xml</span>
            </a>
            <a
              href="/robots.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal-secondary btn-royal-sm"
            >
              <ShieldCheck className="w-4 h-4 text-[#143B2E]" />
              <span>robots.txt</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
