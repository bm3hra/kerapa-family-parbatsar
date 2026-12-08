import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cake, Calendar, Heart, MapPin, ShieldCheck, Sparkles, TreePine, Users } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { HERITAGE_ASSETS } from '../data/assets';
import { HeritageImage } from '../components/HeritageImage';
import {
  buildCelebrationsList,
  formatCelebrationDate,
  formatCountdownLabel,
} from '../lib/celebrations';

export function HomePage() {
  const { language, t, members, branches, events, heritageContent } = useArchive();

  const verifiedCount = members.filter((m) => m.isVerified).length;
  const maxGeneration = members.reduce((acc, m) => Math.max(acc, m.generation), 0);
  const uniqueCities = new Set(members.map((m) => m.city).filter(Boolean)).size;
  const upcomingCelebrations = useMemo(
    () => buildCelebrationsList(members, events).slice(0, 6),
    [members, events],
  );

  const quickNavCards = [
    {
      to: '/tree',
      image: HERITAGE_ASSETS.FAMILY_CREST,
      kickerEn: 'Lineage · वंशावली',
      kickerHi: 'वंशावली',
      titleEn: 'Family Tree (Vanshavali)',
      titleHi: 'वंशावली – पीढ़ी दर पीढ़ी',
      descEn: 'Explore multi-generation roots, spouses, siblings, and branches interactively.',
      descHi: 'पीढ़ी दर पीढ़ी पूर्वजों, परिवार शाखाओं और पारिवारिक संबंधों का संवादात्मक वृक्ष।',
    },
    {
      to: '/history',
      image: HERITAGE_ASSETS.ARCHIVE_PORTRAIT,
      kickerEn: 'Chronicle · इतिहास',
      kickerHi: 'परिवार का इतिहास',
      titleEn: 'Family History & Documents',
      titleHi: 'पूर्वजों की स्मृतियां एवं इतिहास',
      descEn: 'Origins in Parbatsar, ancestral contributions, and historical family timelines.',
      descHi: 'केरापा परिवार का उद्भव, परबतसर से जुड़ाव और ऐतिहासिक समयरेखा।',
    },
    {
      to: '/members',
      image: HERITAGE_ASSETS.CELEBRATION_COURTYARD,
      kickerEn: 'Directory · सदस्य',
      kickerHi: 'परिवार के सदस्य',
      titleEn: 'Family Members & Branches',
      titleHi: 'सभी परिवार शाखाओं का परिचय',
      descEn: 'Searchable directory across generations and cities with privacy controls.',
      descHi: 'सभी पीढ़ियों और नगरों में बसे परिवार के सदस्यों का सुरक्षित परिचय संग्रह।',
    },
    {
      to: '/parbatsar',
      image: HERITAGE_ASSETS.PARBATSAR_VISTA,
      kickerEn: 'Ancestral Home · परबतसर',
      kickerHi: 'हमारा परबतसर',
      titleEn: 'Parbatsar – Our Ancestral Roots',
      titleHi: 'पैतृक स्थान – परबतसर',
      descEn: 'Didwana-Kuchaman (Nagaur) heritage, sandstone temples, stepwells, and family anchorage.',
      descHi: 'परबतसर की पावन भूमि, ऐतिहासिक स्थापत्य और हमारी पैतृक जड़ें।',
    },
  ];

  return (
    <div>
      {/* 1. International Editorial Hero */}
      <section className="border-b border-[#DDD5EE] bg-[#F7F5FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-4">
              <img
                src={HERITAGE_ASSETS.FAMILY_CREST}
                alt={t('Kerapa Family Heritage Crest Logo', 'केरापा परिवार विरासत प्रतीक चिह्न')}
                referrerPolicy="no-referrer"
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-contain bg-white p-0.5 border-2 border-[#D4B516] shadow-md shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-[0.2em] text-[#8A6D00] font-semibold">
                  {t('Digital Family Heritage Archive', 'डिजिटल पारिवारिक विरासत अभिलेखागार')}
                </p>
                <p className="text-sm text-[#52466B] mt-1 leading-snug">
                  {t(
                    'Near Petrol Pump, Ward No. 19 · Tehsil Parbatsar, District: Didwana-Kuchaman (Nagaur), Raj.',
                    'पेट्रोल पंप के पास, वार्ड नं. 19 · तहसील परबतसर, जिला: डीडवाना-कुचामन (नागौर), राज.',
                  )}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h1 className="font-serif text-4xl sm:text-5xl xl:text-[3.65rem] font-bold text-[#240E4E] tracking-tight leading-[1.04]">
                {t('KERAPA FAMILY – PARBATSAR', 'केरापा परिवार – परबतसर')}
              </h1>
              <p className="font-serif italic text-xl sm:text-2xl text-[#8A6D00] font-medium">
                {t(
                  '“Our Roots, Our Identity, Our Legacy”',
                  '“हमारी जड़ें, हमारी पहचान, हमारी विरासत”',
                )}
              </p>
            </div>

            <p className="text-base sm:text-[17px] text-[#463B5E] leading-[1.75] max-w-xl">
              {t(heritageContent.about.summary || '', heritageContent.about.summaryHi || '')}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
              <Link to="/tree" className="btn-royal w-full sm:w-auto">
                <TreePine className="w-4 h-4" />
                <span>{t('Explore Family Tree', 'वंशावली देखें')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/gotra" className="btn-royal-secondary w-full sm:w-auto">
                <span>{t('Gotra & Identity', 'गोत्र एवं पहचान')}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#CFC3E6] shadow-md bg-[#240E4E]">
              <HeritageImage
                src={HERITAGE_ASSETS.HERO_HAVELI}
                alt={t(
                  'Traditional carved Marwar sandstone haveli courtyard representing Parbatsar, Rajasthan',
                  'परबतसर की पारंपरिक राजस्थानी बलुआ पत्थर हवेली',
                )}
                fallbackTitle={t('Parbatsar Ancestral Haveli', 'परबतसर पैतृक हवेली')}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#160733]/92 via-[#240E4E]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                <div className="w-10 h-0.5 bg-[#FFE956] mb-3" aria-hidden="true" />
                <p className="text-xs uppercase tracking-[0.2em] text-[#FFE956] font-semibold mb-1.5">
                  {t('Ancestral Heritage · Parbatsar, Rajasthan', 'पैतृक विरासत · परबतसर, राजस्थान')}
                </p>
                <p className="font-serif text-xl sm:text-2xl font-medium leading-snug max-w-lg text-white">
                  {t(
                    'Preserving generational memory in sandstone, script, and living kinship.',
                    'पीढ़ियों की स्मृतियों, परंपरा और आत्मीय संबंधों का जीवंत संरक्षण।',
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Architectural Hairline KPI Ledger */}
      <section className="border-b border-[#DDD5EE] bg-[#EFEBF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#CFC3E6]">
            <div className="py-6 sm:py-7 pr-4 lg:px-7 lg:first:pl-0">
              <p className="text-xs uppercase tracking-[0.15em] text-[#52466B] font-medium">
                {t('Generations Recorded', 'अभिलेखित पीढ़ियां')}
              </p>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-[#240E4E] tabular-nums mt-1.5">
                {maxGeneration}
              </p>
              <p className="text-xs text-[#52466B] mt-1">
                {verifiedCount > 0
                  ? t('Verified family lineage', 'सत्यापित पारिवारिक वंशावली')
                  : t('Sample layout data', 'नमूना डेटा')}
              </p>
            </div>
            <div className="py-6 sm:py-7 pl-4 lg:px-7">
              <p className="text-xs uppercase tracking-[0.15em] text-[#52466B] font-medium">
                {t('Directory Profiles', 'सदस्य विवरण')}
              </p>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-[#160733] tabular-nums mt-1.5">
                {members.length}
              </p>
              <p className="text-xs text-[#52466B] mt-1 tabular-nums">
                {t(`${verifiedCount} verified`, `${verifiedCount} सत्यापित`)}
              </p>
            </div>
            <div className="py-6 sm:py-7 pr-4 lg:px-7">
              <p className="text-xs uppercase tracking-[0.15em] text-[#52466B] font-medium">
                {t('Family Branches', 'परिवार शाखाएँ')}
              </p>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-[#35176E] tabular-nums mt-1.5">
                {branches.length}
              </p>
              <p className="text-xs text-[#52466B] mt-1">
                {t('Rooted in Parbatsar', 'परबतसर से जुड़ी शाखाएँ')}
              </p>
            </div>
            <div className="py-6 sm:py-7 pl-4 lg:px-7 lg:last:pr-0">
              <p className="text-xs uppercase tracking-[0.15em] text-[#52466B] font-medium">
                {t('Cities Connected', 'जुड़े हुए नगर')}
              </p>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-[#8A6D00] tabular-nums mt-1.5">
                {uniqueCities}
              </p>
              <p className="text-xs text-[#52466B] mt-1">
                {t('Parbatsar · Manpura · Makrana', 'परबतसर · मानपुरा · मकराना')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Obsidian Purple & Sunburst Yellow Monograph Centerpiece */}
      <section
        className="relative text-white border-b border-[#FFE956]/35 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #160733 0%, #240E4E 55%, #35176E 100%)',
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            background:
              'radial-gradient(circle at 18% 22%, rgba(255, 233, 86, 0.24), transparent 52%), radial-gradient(circle at 86% 78%, rgba(185, 163, 227, 0.28), transparent 58%)',
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-stretch max-w-lg mx-auto lg:mx-0 w-full">
            {/* Upper Portrait: Generation I Patriarch & Matriarch */}
            <div className="bg-[#180838]/90 border border-[#FFE956]/55 rounded-2xl overflow-hidden hover:border-[#FFE956] transition-colors p-3.5 sm:p-4 shadow-lg space-y-3">
              <Link
                to="/members/kerapa_nunda_ram"
                className="group flex items-center gap-4 sm:gap-5"
              >
                <div className="w-24 sm:w-28 aspect-[3/4] rounded-xl overflow-hidden bg-[#12052B] border border-[#FFE956]/55 shrink-0">
                  <HeritageImage
                    src={HERITAGE_ASSETS.NUNDA_RAM_PORTRAIT}
                    alt={t('Shri Nunda Ram ji Kerapa (Neta Ji)', 'श्री नुन्दा राम जी केरापा (नेता जी)')}
                    fallbackTitle="Shri Nunda Ram ji Kerapa"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="min-w-0 space-y-1 pr-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#FFE956] font-semibold">
                    {t('Generation I · Patriarch (In Remembrance)', 'प्रथम पीढ़ी · परिवार जनक (स्मृतिशेष)')}
                  </p>
                  <p className="font-serif text-xl sm:text-2xl font-semibold text-white leading-snug">
                    {t('Late Shri Nunda Ram ji Kerapa', 'स्व. श्री नुन्दा राम जी केरापा')}
                  </p>
                  <p className="text-xs text-[#E8E0F7] leading-relaxed">
                    {t('Neta Ji · Father of Kerapa Family, Parbatsar', 'नेता जी · केरापा परिवार जनक, परबतसर')}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFE956] pt-1 group-hover:underline">
                    <span>{t('View Profile', 'विवरण देखें')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
              <Link
                to="/members/kerapa_birji_devi"
                className="flex items-center justify-between gap-2 pt-3 border-t border-[#FFE956]/30 text-xs hover:text-[#FFE956] transition-colors"
              >
                <div className="min-w-0">
                  <span className="text-[#FFE956] uppercase tracking-[0.12em] font-semibold mr-2">
                    {t('Spouse · धर्मपत्नी:', 'धर्मपत्नी:')}
                  </span>
                  <span className="font-serif text-sm sm:text-base text-white font-semibold">
                    {t(
                      'Late Mrs. Birji Devi (w/o Late Shri Nunda Ram ji Kerapa)',
                      'स्व. श्रीमती बिरजी देवी (पत्नी स्व. श्री नुन्दा राम जी केरापा)',
                    )}
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#FFE956] shrink-0" />
              </Link>
            </div>

            {/* Vertical Lineage Connector */}
            <div className="flex items-center justify-center gap-3 py-2" aria-hidden="true">
              <div className="h-px flex-1 bg-[#FFE956]/40" />
              <div className="flex items-center gap-2">
                <div className="w-px h-4 bg-[#FFE956]/80" />
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#FFE956] font-semibold">
                  {t('Sons · सुपुत्र', 'सुपुत्र')}
                </span>
              </div>
              <div className="h-px flex-1 bg-[#FFE956]/40" />
            </div>

            {/* Lower Row: Elder Son (Left) & Second Son (Right) */}
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              <Link
                to="/members/kerapa_jai_narayan"
                className="group bg-[#180838]/85 border border-[#FFE956]/45 rounded-2xl overflow-hidden hover:border-[#FFE956] transition-all duration-200 hover:-translate-y-0.5 flex flex-col shadow-md"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#12052B]">
                  <HeritageImage
                    src={HERITAGE_ASSETS.JAI_NARAYAN_PORTRAIT}
                    alt={t('Shri Jai Narayan ji Kerapa', 'श्री जय नारायण जी केरापा')}
                    fallbackTitle="Shri Jai Narayan ji Kerapa"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 space-y-1">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#FFE956] font-semibold">
                    {t('Elder Son', 'ज्येष्ठ सुपुत्र')}
                  </p>
                  <p className="font-serif text-base sm:text-lg font-semibold text-white leading-snug">
                    {t('Shri Jai Narayan ji Kerapa', 'श्री जय नारायण जी केरापा')}
                  </p>
                  <p className="text-[11px] text-[#E8E0F7]">
                    {t('SBI Retired Manager', 'सेवानिवृत्त SBI प्रबंधक')}
                  </p>
                </div>
              </Link>

              <Link
                to="/members/kerapa_dharam_narayan"
                className="group bg-[#180838]/85 border border-[#FFE956]/45 rounded-2xl overflow-hidden hover:border-[#FFE956] transition-all duration-200 hover:-translate-y-0.5 flex flex-col shadow-md"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#12052B]">
                  <HeritageImage
                    src={HERITAGE_ASSETS.DHARAM_NARAYAN_PORTRAIT}
                    alt={t('Shri Dharam Narayan Kerapa', 'श्री धर्म नारायण केरापा')}
                    fallbackTitle="Shri Dharam Narayan Kerapa"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 space-y-1">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#FFE956] font-semibold">
                    {t('Second Son', 'द्वितीय सुपुत्र')}
                  </p>
                  <p className="font-serif text-base sm:text-lg font-semibold text-white leading-snug">
                    {t('Shri Dharam Narayan Kerapa', 'श्री धर्म नारायण केरापा')}
                  </p>
                  <p className="text-[11px] text-[#E8E0F7]">
                    {t('Patrakar · Dainik Bhaskar', 'पत्रकार · दैनिक भास्कर')}
                  </p>
                </div>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-[#FFE956] font-semibold">
                {t(
                  'Verified Foundational Lineage · Parbatsar, Didwana-Kuchaman (Nagaur)',
                  'सत्यापित मूल वंशावली · परबतसर, जिला: डीडवाना-कुचामन (नागौर)',
                )}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-white leading-[1.12]">
                {t(
                  'Late Shri Nunda Ram ji Kerapa (Neta Ji) & Late Mrs. Birji Devi',
                  'स्व. श्री नुन्दा राम जी केरापा (नेता जी) एवं स्व. श्रीमती बिरजी देवी',
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#ECE6F8] leading-[1.75] max-w-2xl">
                {t(
                  'Foundational Patriarch Late Shri Nunda Ram ji Kerapa (Neta Ji) and his wife Late Mrs. Birji Devi of Parbatsar, District: Didwana-Kuchaman (Nagaur), Rajasthan, guiding two sons and two daughters across Parbatsar, Manpura (Ajmer), and Makrana.',
                  'परबतसर, जिला: डीडवाना-कुचामन (नागौर), राजस्थान के केरापा परिवार के जनक स्व. श्री नुन्दा राम जी केरापा (नेता जी) एवं आपकी धर्मपत्नी स्व. श्रीमती बिरजी देवी (पत्नी स्व. श्री नुन्दा राम जी केरापा), जिनके दो सुपुत्र एवं दो सुपुत्रियाँ परबतसर, मानपुरा (अजमेर) तथा मकराना परिवारों से जुड़े हैं।',
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                to="/members/kerapa_jai_narayan"
                className="flex items-center gap-3.5 p-4 sm:p-5 rounded-xl bg-white/[0.08] border border-[#FFE956]/30 hover:border-[#FFE956] hover:bg-white/[0.14] transition-all duration-150"
              >
                <div className="w-14 h-[4.5rem] rounded-lg overflow-hidden bg-[#12052B] border border-[#FFE956]/50 shrink-0">
                  <HeritageImage
                    src={HERITAGE_ASSETS.JAI_NARAYAN_PORTRAIT}
                    alt={t('Shri Jai Narayan ji Kerapa', 'श्री जय नारायण जी केरापा')}
                    fallbackTitle="Shri Jai Narayan ji Kerapa"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.12em] text-[#FFE956] font-medium">
                    {t('Elder Son · S/O Shri Nunda Ram ji', 'ज्येष्ठ सुपुत्र · श्री नुन्दा राम जी केरापा')}
                  </p>
                  <p className="font-serif text-xl font-semibold text-white mt-0.5 leading-snug">
                    {t('Shri Jai Narayan ji Kerapa', 'श्री जय नारायण जी केरापा')}
                  </p>
                  <p className="text-xs text-[#E8E0F7] mt-1">
                    {t('SBI Bank Retired Manager · Parbatsar', 'सेवानिवृत्त SBI प्रबंधक · परबतसर')}
                  </p>
                </div>
              </Link>

              <Link
                to="/members/kerapa_dharam_narayan"
                className="flex items-center gap-3.5 p-4 sm:p-5 rounded-xl bg-white/[0.08] border border-[#FFE956]/30 hover:border-[#FFE956] hover:bg-white/[0.14] transition-all duration-150"
              >
                <div className="w-14 h-[4.5rem] rounded-lg overflow-hidden bg-[#12052B] border border-[#FFE956]/50 shrink-0">
                  <HeritageImage
                    src={HERITAGE_ASSETS.DHARAM_NARAYAN_PORTRAIT}
                    alt={t('Shri Dharam Narayan Kerapa', 'श्री धर्म नारायण केरापा')}
                    fallbackTitle="Shri Dharam Narayan Kerapa"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.12em] text-[#FFE956] font-medium">
                    {t('Second Son · S/O Shri Nunda Ram ji', 'द्वितीय सुपुत्र · श्री नुन्दा राम जी केरापा')}
                  </p>
                  <p className="font-serif text-xl font-semibold text-white mt-0.5 leading-snug">
                    {t('Shri Dharam Narayan Kerapa', 'श्री धर्म नारायण केरापा')}
                  </p>
                  <p className="text-xs text-[#E8E0F7] mt-1">
                    {t('Patrakar, Dainik Bhaskar · Parbatsar', 'पत्रकार, दैनिक भास्कर · परबतसर')}
                  </p>
                </div>
              </Link>

              <Link
                to="/members/kerapa_mangi_devi"
                className="flex items-center gap-3.5 p-4 sm:p-5 rounded-xl bg-white/[0.08] border border-[#FFE956]/30 hover:border-[#FFE956] hover:bg-white/[0.14] transition-all duration-150"
              >
                <div className="w-14 h-[4.5rem] rounded-lg overflow-hidden bg-[#12052B] border border-[#FFE956]/50 shrink-0">
                  <HeritageImage
                    src={HERITAGE_ASSETS.MANGI_DEVI_PORTRAIT}
                    alt={t('Mrs. Mangi Devi (Mehra)', 'श्रीमती मांगी देवी (मेहरा)')}
                    fallbackTitle="Mrs. Mangi Devi"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.12em] text-[#FFE956] font-medium">
                    {t('Daughter', 'सुपुत्री')}
                  </p>
                  <p className="font-serif text-xl font-semibold text-white mt-0.5 leading-snug">
                    {t('Mrs. Mangi Devi', 'श्रीमती मांगी देवी')}
                  </p>
                  <p className="text-xs text-[#E8E0F7] mt-1">
                    {t(
                      'Married to Late Mr. Sunder Lal Ji Mehra · Manpura, Ajmer',
                      'विवाह: स्व. श्री सुंदर लाल जी मेहरा · मानपुरा, अजमेर',
                    )}
                  </p>
                </div>
              </Link>

              <Link
                to="/members/kerapa_meera_devi"
                className="p-4 sm:p-5 rounded-xl bg-white/[0.08] border border-[#FFE956]/30 hover:border-[#FFE956] hover:bg-white/[0.14] transition-all duration-150 flex flex-col justify-center"
              >
                <p className="text-xs uppercase tracking-[0.12em] text-[#FFE956] font-medium">
                  {t('Daughter (In Remembrance)', 'सुपुत्री (स्मृतिशेष)')}
                </p>
                <p className="font-serif text-xl font-semibold text-white mt-1">
                  {t('Late Mrs. Meera Devi', 'स्व. श्रीमती मीरा देवी')}
                </p>
                <p className="text-xs text-[#E8E0F7] mt-1">
                  {t(
                    'Married to Late Mr. Bhanwar Lal ji Tanan · Makrana, Nagaur',
                    'विवाह: स्व. श्री भंवर लाल जी तानान · मकराना, नागौर',
                  )}
                </p>
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link to="/tree" className="btn-royal-gold">
                <TreePine className="w-4 h-4" />
                <span>{t('Open Interactive Vanshavali', 'संवादात्मक वंशावली खोलें')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/members"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-semibold text-[#FFE956] border border-[#FFE956]/55 hover:bg-[#FFE956] hover:text-[#240E4E] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t('Browse All Members', 'सभी सदस्य देखें')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Curatorial 4-Pillar Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8A6D00] font-semibold mb-2">
              {t('Archive Pillars', 'प्रमुख विभाग')}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1A1030]">
              {t('Explore the Kerapa Heritage Record', 'केरापा परिवार की विरासत देखें')}
            </h2>
          </div>
          <Link to="/map" className="btn-royal-secondary btn-royal-sm self-start md:self-auto">
            <MapPin className="w-4 h-4 text-[#240E4E]" />
            <span>{t('View Residence Map', 'निवास मानचित्र देखें')}</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {quickNavCards.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className="group archive-card-interactive overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] sm:aspect-[4/3] relative overflow-hidden bg-[#EFEBF8]">
                <HeritageImage
                  src={card.image}
                  alt={t(card.titleEn, card.titleHi)}
                  fallbackTitle={t(card.titleEn, card.titleHi)}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#160733]/92 via-[#240E4E]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-white">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#FFE956] font-semibold mb-1.5">
                    {t(card.kickerEn, card.kickerHi)}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold leading-snug">
                    {t(card.titleEn, card.titleHi)}
                  </h3>
                </div>
              </div>
              <div className="p-5 sm:p-6 flex items-center justify-between gap-4 bg-white">
                <p className="text-sm text-[#52466B] leading-relaxed">
                  {t(card.descEn, card.descHi)}
                </p>
                <span className="w-9 h-9 rounded-lg bg-[#EFEBF8] text-[#240E4E] flex items-center justify-center shrink-0 group-hover:bg-[#240E4E] group-hover:text-[#FFE956] transition-colors duration-150">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4.5. Birthdays & Marriage Anniversaries Highlight */}
      <section className="border-t border-[#DDD5EE] bg-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#8A6D00] font-semibold mb-1.5">
                {t('Family Milestones · शुभ अवसर', 'पारिवारिक शुभ अवसर')}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1A1030]">
                {t('Birthdays & Marriage Anniversaries', 'जन्मदिन एवं विवाह वर्षगाँठ')}
              </h2>
            </div>
            <Link to="/events#celebrations" className="btn-royal btn-royal-sm self-start sm:self-auto">
              <Cake className="w-4 h-4" />
              <span>{t('View & Add Dates', 'सभी तिथियाँ देखें / जोड़ें')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {upcomingCelebrations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {upcomingCelebrations.map((c) => {
                const isBirthday = c.kind === 'birthday';
                const cardInner = (
                  <div className="archive-card-interactive p-5 h-full flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl overflow-hidden shrink-0 flex items-center justify-center border ${
                        isBirthday
                          ? 'bg-[#EFEBF8] border-[#CFC3E6] text-[#240E4E]'
                          : 'bg-[#FFF9D6] border-[#D4B516] text-[#8A6D00]'
                      }`}
                    >
                      {c.photoUrl ? (
                        <HeritageImage
                          src={c.photoUrl}
                          alt={t(c.titleEn, c.titleHi)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : isBirthday ? (
                        <Cake className="w-5 h-5" />
                      ) : (
                        <Heart className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className={`font-semibold uppercase tracking-[0.12em] ${
                            isBirthday ? 'text-[#240E4E]' : 'text-[#8A6D00]'
                          }`}
                        >
                          {isBirthday ? t('Birthday', 'जन्मदिन') : t('Marriage Anniversary', 'विवाह वर्षगाँठ')}
                        </span>
                        {c.daysUntil !== null && (
                          <span
                            className={`px-2 py-0.5 rounded font-semibold tabular-nums ${
                              c.daysUntil === 0
                                ? 'bg-[#FFE956] text-[#240E4E]'
                                : 'bg-[#EFEBF8] text-[#240E4E]'
                            }`}
                          >
                            {formatCountdownLabel(c.daysUntil, language)}
                          </span>
                        )}
                      </div>
                      <p className="font-serif text-lg font-semibold text-[#1A1030] truncate">
                        {t(c.titleEn, c.titleHi)}
                      </p>
                      <p className="text-xs text-[#52466B] tabular-nums">
                        {formatCelebrationDate(c.dateRaw, language)}
                      </p>
                    </div>
                  </div>
                );
                return c.memberId ? (
                  <Link key={c.id} to={`/members/${c.memberId}`} className="block">
                    {cardInner}
                  </Link>
                ) : (
                  <Link key={c.id} to="/events#celebrations" className="block">
                    {cardInner}
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="archive-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F7F5FB]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#240E4E] text-[#FFE956] flex items-center justify-center shrink-0">
                  <Cake className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-semibold text-[#1A1030]">
                    {t(
                      'Keep Every Family Birthday & Marriage Anniversary in One Place',
                      'परिवार के सभी जन्मदिन और विवाह वर्षगाँठ एक ही स्थान पर संजोएँ',
                    )}
                  </h3>
                  <p className="text-sm text-[#52466B]">
                    {t(
                      'Add dates to any member profile or from the Events page to see upcoming family celebrations here automatically.',
                      'किसी भी सदस्य के प्रोफ़ाइल या कार्यक्रम पृष्ठ से तिथियाँ जोड़ें और आगामी शुभ अवसर यहाँ स्वतः देखें।',
                    )}
                  </p>
                </div>
              </div>
              <Link to="/events#celebrations" className="btn-royal-gold btn-royal-sm shrink-0 self-start sm:self-center">
                <span>{t('Add Dates Now', 'अभी तिथियाँ जोड़ें')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 5. Family Bulletin & Heritage Timeline */}
      <section className="border-t border-[#DDD5EE] bg-[#EFEBF8]/75 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#240E4E] font-semibold mb-1.5">
                  {t('Family Bulletin', 'पारिवारिक सूचनाएँ')}
                </p>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#1A1030]">
                  {t('Latest Updates & Events', 'नवीनतम कार्यक्रम एवं घोषणाएं')}
                </h2>
              </div>
              <Link to="/events" className="btn-royal-ghost btn-royal-sm">
                <span>{t('All Events', 'सभी कार्यक्रम')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-[#DDD5EE] archive-card overflow-hidden">
              {events.slice(0, 4).map((ev) => (
                <div key={ev.id} className="p-5 sm:p-6 space-y-2 hover:bg-[#F7F5FB] transition-colors">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#52466B]">
                    <Calendar className="w-3.5 h-3.5 text-[#8A6D00]" />
                    <span className="tabular-nums font-semibold text-[#1A1030]">{ev.eventDate}</span>
                    <span aria-hidden="true" className="text-[#B9A3E3]">·</span>
                    <span className="capitalize">{ev.category}</span>
                    {ev.location && (
                      <>
                        <span aria-hidden="true" className="text-[#B9A3E3]">·</span>
                        <span>{ev.location}</span>
                      </>
                    )}
                    {ev.isDemoData && (
                      <>
                        <span aria-hidden="true" className="text-[#B9A3E3]">·</span>
                        <span className="text-[#8A6D00]">{t('DEMO DATA', 'नमूना डेटा')}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1A1030]">
                    {t(ev.title, ev.titleHi)}
                  </h3>
                  {(ev.description || ev.descriptionHi) && (
                    <p className="text-sm text-[#52466B] leading-relaxed">
                      {t(ev.description || '', ev.descriptionHi || '')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#8A6D00] font-semibold mb-1.5">
                  {t('Generational Chronicle', 'ऐतिहासिक समयरेखा')}
                </p>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#1A1030]">
                  {t('Family Heritage Timeline', 'परिवार की ऐतिहासिक यात्रा')}
                </h2>
              </div>
              <Link to="/history" className="btn-royal-ghost btn-royal-sm">
                <span>{t('Full History', 'पूर्ण इतिहास')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="archive-card divide-y divide-[#DDD5EE] overflow-hidden">
              {(heritageContent.history.entries || []).map((entry) => (
                <div key={entry.id} className="p-5 sm:p-6 space-y-1.5 hover:bg-[#F7F5FB] transition-colors">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#52466B]">
                    <span className="uppercase tracking-[0.14em] font-semibold text-[#8A6D00]">
                      {entry.era}
                    </span>
                    <span className={entry.verified ? 'text-[#240E4E] font-semibold' : 'text-[#8A6D00]'}>
                      {entry.verified
                        ? t('Verified', 'सत्यापित')
                        : t('Editable Placeholder', 'संपादन योग्य प्रारूप')}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1A1030]">
                    {t(entry.title, entry.titleHi)}
                  </h3>
                  <p className="text-sm text-[#52466B] leading-relaxed">
                    {t(entry.body, entry.bodyHi)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Archival Stewardship Charter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#240E4E] font-semibold mb-2">
            {t('Archival Stewardship', 'अभिलेख संरक्षण के नियम')}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1A1030]">
            {t(
              'Three Commitments Guiding the Kerapa Record',
              'वेबसाइट संधारण के तीन महत्वपूर्ण सिद्धांत',
            )}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          <div className="archive-card p-6 sm:p-8 space-y-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#240E4E] text-[#FFE956] flex items-center justify-center shadow-xs">
              <Users className="w-5 h-5" strokeWidth={1.7} />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[#1A1030]">
              {t('01. Verify Lineage First', '01. वंशावली पहले सत्यापित करें')}
            </h3>
            <p className="text-sm text-[#52466B] leading-relaxed">
              {t(
                'Confirm names and parent-child connections from the earliest remembered ancestor before marking records verified.',
                'सबसे पुराने ज्ञात पूर्वज से वर्तमान पीढ़ी तक नाम और रिश्ते वरिष्ठजनों से सत्यापित करें।',
              )}
            </p>
          </div>
          <div className="archive-card p-6 sm:p-8 space-y-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#FFE956] text-[#240E4E] flex items-center justify-center shadow-xs">
              <Sparkles className="w-5 h-5" strokeWidth={1.7} />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[#1A1030]">
              {t('02. Confirm Gotra & Kuldevi', '02. गोत्र व कुलदेवी की पुष्टि करें')}
            </h3>
            <p className="text-sm text-[#52466B] leading-relaxed">
              {t(
                'Never publish assumed gotra or deity records. Use editable placeholders until elders formally confirm.',
                'अनुमान से गोत्र या कुलदेवी का नाम न डालें; पुष्टि होने तक प्रारूप में रखें।',
              )}
            </p>
          </div>
          <div className="archive-card p-6 sm:p-8 space-y-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#35176E] text-[#FFE956] flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-5 h-5" strokeWidth={1.7} />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[#1A1030]">
              {t('03. Protect Privacy & Consent', '03. गोपनीयता एवं सहमति बनाए रखें')}
            </h3>
            <p className="text-sm text-[#52466B] leading-relaxed">
              {t(
                'Phone numbers, exact addresses, and children details remain private behind authenticated family access and admin approval.',
                'निजी फोन नंबर, घर का पता और बच्चों की जानकारी केवल अनुमति व लॉगिन के बाद सुरक्षित रहती है।',
              )}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
