import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Edit3,
  Landmark,
  MapPin,
  ScrollText,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { HERITAGE_ASSETS } from '../data/assets';
import { HeritageImage } from '../components/HeritageImage';
import { PageHeader } from '../components/PageHeader';

export function AboutPage() {
  const { t, heritageContent, isAdmin } = useArchive();
  const data = heritageContent.about;

  return (
    <div>
      <PageHeader
        kickerEn="Archive Charter · About"
        kickerHi="अभिलेख परिचय"
        titleEn={data.title}
        titleHi={data.titleHi}
        subtitleEn={data.subtitle}
        subtitleHi={data.subtitleHi}
        isVerified={data.isVerified}
        actions={
          isAdmin ? (
            <Link to="/admin" className="btn-royal btn-royal-sm">
              <Edit3 className="w-4 h-4" />
              <span>{t('Edit Section', 'संपादन करें')}</span>
            </Link>
          ) : undefined
        }
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-base md:text-lg text-[#1A1030] leading-relaxed">
              {t(data.summary || '', data.summaryHi || '')}
            </p>
            <div className="border-t border-[#DDD5EE] pt-6 space-y-5">
              {(data.entries || []).map((entry) => (
                <div key={entry.id} className="space-y-1.5">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#8A6D00] font-semibold">
                    {entry.era}
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#1A1030]">
                    {t(entry.title, entry.titleHi)}
                  </h2>
                  <p className="text-sm md:text-base text-[#52466B] leading-relaxed">
                    {t(entry.body, entry.bodyHi)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#CFC3E6]">
              <HeritageImage
                src={HERITAGE_ASSETS.ARCHIVE_PORTRAIT}
                alt={t('Kerapa Family Heritage Ledger', 'केरापा परिवार विरासत बही')}
                fallbackTitle={t('Archival Ledger', 'पारिवारिक बही')}
              />
            </div>
            <p className="text-xs italic font-serif text-[#52466B]">
              {t(
                'Fig. 1 — Representative heritage ledger preserving intergenerational lineage and Parbatsar records.',
                'चित्र 1 — पीढ़ियों की वंशावली और परबतसर अभिलेखों का प्रतीक पारिवारिक दस्तावेज़।',
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const HANDLOOM_PRODUCTS = [
  {
    en: 'Cotton Bedsheets',
    hi: 'सूती चादरें',
    noteEn: 'Durable hand-loomed household cotton sheets',
    noteHi: 'टिकाऊ एवं पारंपरिक हाथकरघा सूती चादरें',
  },
  {
    en: 'Cotton Towels',
    hi: 'सूती तौलिये',
    noteEn: 'Everyday absorbent woven cotton towels',
    noteHi: 'दैनिक उपयोग के सूती हाथकरघा तौलिये',
  },
  {
    en: 'Men’s Dhotis',
    hi: 'पुरुषों की धोतियाँ',
    noteEn: 'Fine traditional Rajasthani cotton dhotis',
    noteHi: 'पारंपरिक राजस्थानी सूती धोतियाँ',
  },
  {
    en: 'Traditional Women’s Lehengas',
    hi: 'महिलाओं के पारंपरिक लहंगे',
    noteEn: 'Regional woven cotton lehenga fabrics',
    noteHi: 'स्थानीय परंपरा के अनुरूप बुने हुए लहंगे',
  },
  {
    en: 'Blankets',
    hi: 'कंबल',
    noteEn: 'Warm handwoven winter blankets',
    noteHi: 'सर्दियों के लिए उपयोगी हाथ से बुने कंबल',
  },
  {
    en: 'Other Cotton Textiles & Household Goods',
    hi: 'अन्य सूती वस्त्र एवं घरेलू उपयोग की सामग्री',
    noteEn: 'Varied rural utility fabrics and cotton cloth',
    noteHi: 'अन्य विभिन्न प्रकार के सूती वस्त्र एवं घरेलू सामग्री',
  },
];

const HOSTEL_LEDGER = [
  { labelEn: 'Establishment Year', labelHi: 'स्थापना वर्ष', valueEn: '1951', valueHi: '1951' },
  {
    labelEn: 'Founder & Operator',
    labelHi: 'संस्थापक एवं संचालक',
    valueEn: 'Late Shri Nunda Ram ji Kerapa',
    valueHi: 'स्वर्गीय श्री नुन्दा राम जी केरापा',
  },
  {
    labelEn: 'Location',
    labelHi: 'स्थान',
    valueEn: 'Parbatsar, Rajasthan',
    valueHi: 'परबतसर, राजस्थान',
  },
  {
    labelEn: 'Beneficiaries',
    labelHi: 'लाभार्थी वर्ग',
    valueEn: 'Scheduled Caste (SC) Students',
    valueHi: 'अनुसूचित जाति के विद्यार्थी',
  },
  {
    labelEn: 'Student Capacity',
    labelHi: 'क्षमता',
    valueEn: 'Approx. 60 Students',
    valueHi: 'लगभग 60 विद्यार्थी',
  },
  {
    labelEn: 'Facilities Provided',
    labelHi: 'सुविधाएँ',
    valueEn: 'Residence, meals, and structured hostel care for students',
    valueHi: 'विद्यार्थियों के लिए आवास, भोजन एवं छात्रावास व्यवस्था',
  },
  {
    labelEn: 'Financial Support',
    labelHi: 'आर्थिक सहयोग',
    valueEn: 'Grant from the Government of Rajasthan',
    valueHi: 'राजस्थान सरकार से अनुदान',
  },
  {
    labelEn: 'Building & Continuity',
    labelHi: 'भवन एवं निरंतरता',
    valueEn: 'Family records note continued operation in the original building built at its founding',
    valueHi: 'स्थापना के समय निर्मित मूल भवन में ही संचालन जारी होने की पारिवारिक जानकारी',
  },
];

const HISTORICAL_SUMMARY_ROWS = [
  { keyEn: 'Family', keyHi: 'परिवार', valEn: 'Kerapa Family, Parbatsar', valHi: 'केरापा परिवार, परबतसर' },
  {
    keyEn: 'Prominent Ancestor (Elder)',
    keyHi: 'प्रमुख पूर्वज (बड़े भाई)',
    valEn: 'Late Shri Moda Ram ji Kerapa',
    valHi: 'स्वर्गीय श्री मोडा राम जी केरापा',
  },
  {
    keyEn: 'Prominent Ancestor (Younger)',
    keyHi: 'प्रमुख पूर्वज (छोटे भाई)',
    valEn: 'Late Shri Nunda Ram ji Kerapa',
    valHi: 'स्वर्गीय श्री नुन्दा राम जी केरापा',
  },
  {
    keyEn: 'Relationship',
    keyHi: 'आपसी संबंध',
    valEn: 'Real Brothers',
    valHi: 'सगे भाई',
  },
  {
    keyEn: 'Elder Brother’s Role',
    keyHi: 'बड़े भाई का दायित्व',
    valEn: 'Late Shri Moda Ram ji Kerapa — Rohindi handloom production, unit supervision & agriculture',
    valHi: 'स्वर्गीय श्री मोडा राम जी केरापा — रोहिण्डी वस्त्र उद्योग उत्पादन, संचालन एवं कृषि कार्य',
  },
  {
    keyEn: 'Younger Brother’s Role',
    keyHi: 'छोटे भाई का दायित्व',
    valEn: 'Late Shri Nunda Ram ji Kerapa — Ajmer–Nagaur marketing & Mahatma Gandhi Hostel',
    valHi: 'स्वर्गीय श्री नुन्दा राम जी केरापा — अजमेर–नागौर विपणन एवं महात्मा गांधी छात्रावास',
  },
  {
    keyEn: 'Historic Beginning',
    keyHi: 'ऐतिहासिक प्रारंभ',
    valEn: '1951',
    valHi: '1951',
  },
  {
    keyEn: 'First Enterprise',
    keyHi: 'प्रथम उद्योग',
    valEn: 'Private Family Handloom Cotton Textile Manufacturing Industry',
    valHi: 'निजी पारिवारिक हाथकरघा सूती वस्त्र निर्माण उद्योग',
  },
  {
    keyEn: 'Industry Location',
    keyHi: 'उद्योग स्थान',
    valEn: 'Rohindi Village, near Parbatsar (Rajasthan)',
    valHi: 'रोहिण्डी गाँव, परबतसर के निकट (राजस्थान)',
  },
  {
    keyEn: 'Workforce',
    keyHi: 'कर्मचारी संख्या',
    valEn: 'Approx. 10–15 workers',
    valHi: 'लगभग 10–15 कर्मचारी',
  },
  {
    keyEn: 'Industry Closure',
    keyHi: 'उद्योग समापन',
    valEn: 'Circa 1970',
    valHi: 'लगभग 1970',
  },
  {
    keyEn: 'Educational Initiative',
    keyHi: 'शैक्षणिक पहल',
    valEn: 'Mahatma Gandhi Hostel, Parbatsar',
    valHi: 'महात्मा गांधी छात्रावास, परबतसर',
  },
  {
    keyEn: 'Hostel Establishment',
    keyHi: 'छात्रावास स्थापना',
    valEn: '1951',
    valHi: '1951',
  },
  {
    keyEn: 'Hostel Capacity',
    keyHi: 'छात्रावास क्षमता',
    valEn: 'Approx. 60 students',
    valHi: 'लगभग 60 विद्यार्थी',
  },
  {
    keyEn: 'Beneficiaries',
    keyHi: 'लाभार्थी',
    valEn: 'Scheduled Caste (SC) students',
    valHi: 'अनुसूचित जाति (SC) के विद्यार्थी',
  },
  {
    keyEn: 'Government Support',
    keyHi: 'सरकारी सहयोग',
    valEn: 'Grant from the Government of Rajasthan',
    valHi: 'राजस्थान सरकार से अनुदान',
  },
];

const CHAPTER_ANCHORS = [
  { id: 'sec-intro', num: '01', en: 'Introduction', hi: 'परिचय' },
  { id: 'sec-handloom', num: '02', en: '1951 Handloom Unit', hi: '1951 वस्त्र उद्योग' },
  { id: 'sec-brothers', num: '03', en: 'Brothers’ Roles', hi: 'दोनों भाइयों की भूमिका' },
  { id: 'sec-hostel', num: '04', en: 'Mahatma Gandhi Hostel', hi: 'महात्मा गांधी छात्रावास' },
  { id: 'sec-1970', num: '05', en: 'c. 1970 Transition', hi: '1970 का मोड़' },
  { id: 'sec-legacy', num: '06', en: 'Enterprise & Education', hi: 'विरासत' },
  { id: 'sec-timeline', num: '07', en: 'Timeline', hi: 'समयरेखा' },
  { id: 'sec-future', num: '08', en: 'Future Generations', hi: 'भावी पीढ़ियों के नाम' },
  { id: 'sec-ledger', num: '09', en: 'Summary Ledger', hi: 'ऐतिहासिक अभिलेख' },
];

export function HistoryPage() {
  const { t, heritageContent, isAdmin } = useArchive();
  const data = heritageContent.history;

  return (
    <div className="bg-[#F7F5FB]">
      <PageHeader
        kickerEn="Historical Chronicle · Parbatsar, Rajasthan"
        kickerHi="पारिवारिक इतिहास एवं विरासत · परबतसर"
        titleEn={data.title}
        titleHi={data.titleHi}
        subtitleEn={data.subtitle}
        subtitleHi={data.subtitleHi}
        isDemo={data.isDemoData}
        isVerified={data.isVerified}
        actions={
          isAdmin ? (
            <Link to="/admin" className="btn-royal btn-royal-sm">
              <Edit3 className="w-4 h-4" />
              <span>{t('Edit Timeline', 'समयरेखा संपादित करें')}</span>
            </Link>
          ) : undefined
        }
      />

      {/* Chapter Contents Strip */}
      <nav
        aria-label={t('History chapters', 'इतिहास के अध्याय')}
        className="bg-white border-b border-[#DDD5EE]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 overflow-x-auto">
          <div className="flex items-center gap-x-6 gap-y-2 whitespace-nowrap text-xs">
            <span className="uppercase tracking-[0.14em] text-[#8A6D00] font-semibold">
              {t('Chapters', 'अध्याय')}
            </span>
            {CHAPTER_ANCHORS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="inline-flex items-baseline gap-1.5 text-[#52466B] hover:text-[#240E4E] font-medium transition-colors"
              >
                <span className="tabular-nums text-[11px] text-[#8A6D00] font-semibold">
                  {ch.num}
                </span>
                <span>{t(ch.en, ch.hi)}</span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16 md:space-y-20">
        {!data.isVerified && (
          <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-5 flex items-start gap-3 text-sm text-[#78350F]">
            <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-[#8A6D00]" />
            <p className="leading-relaxed">
              {t(
                'Historical Integrity Notice: Entries marked as placeholders have not been fabricated. Administrators can update records once elders verify dates and documents.',
                'ऐतिहासिक सत्यनिष्ठा सूचना: नीचे दिए गए प्रारूप काल्पनिक नहीं हैं। परिवार के वरिष्ठजनों द्वारा तिथियां और दस्तावेज़ सत्यापित करने के बाद एडमिन पैनल से इन्हें अद्यतन किया जा सकता है।',
              )}
            </p>
          </div>
        )}

        {/* Archival Benchmark Ledger Strip */}
        <section
          aria-label={t('Key historical benchmarks', 'प्रमुख ऐतिहासिक तथ्य')}
          className="grid grid-cols-1 sm:grid-cols-3 border-y border-[#CFC3E6] divide-y sm:divide-y-0 sm:divide-x divide-[#CFC3E6] bg-white"
        >
          <div className="px-6 py-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A6D00] font-semibold">
              {t('Landmark Year', 'ऐतिहासिक वर्ष')}
            </p>
            <p className="font-serif text-3xl md:text-4xl font-semibold text-[#240E4E] tabular-nums mt-1">
              1951
            </p>
            <p className="text-xs text-[#52466B] mt-1 leading-relaxed">
              {t(
                'Dual launch of Rohindi Handloom Unit & Mahatma Gandhi Hostel',
                'रोहिण्डी वस्त्र उद्योग एवं महात्मा गांधी छात्रावास की शुरुआत',
              )}
            </p>
          </div>
          <div className="px-6 py-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A6D00] font-semibold">
              {t('Handloom Workforce · 1951–1970', 'वस्त्र उद्योग कर्मचारी · 1951–1970')}
            </p>
            <p className="font-serif text-3xl md:text-4xl font-semibold text-[#240E4E] tabular-nums mt-1">
              10–15
            </p>
            <p className="text-xs text-[#52466B] mt-1 leading-relaxed">
              {t(
                'Artisans & workers weaving cotton textiles in Rohindi village',
                'रोहिण्डी गाँव में पारंपरिक हाथकरघा वस्त्र निर्माण में संलग्न कर्मचारी',
              )}
            </p>
          </div>
          <div className="px-6 py-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A6D00] font-semibold">
              {t('Hostel Capacity · Parbatsar', 'छात्रावास क्षमता · परबतसर')}
            </p>
            <p className="font-serif text-3xl md:text-4xl font-semibold text-[#240E4E] tabular-nums mt-1">
              ~60
            </p>
            <p className="text-xs text-[#52466B] mt-1 leading-relaxed">
              {t(
                'Scheduled Caste students supported with Rajasthan Govt. grant',
                'राजस्थान सरकार के अनुदान से अनुसूचित जाति के विद्यार्थियों हेतु आवास',
              )}
            </p>
          </div>
        </section>

        {/* SECTION 1: Introduction */}
        <section id="sec-intro" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs uppercase tracking-[0.16em] text-[#8A6D00] font-semibold tabular-nums">
              {t('Chapter 01 · Introduction', 'अध्याय 01 · परिचय')}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1A1030] leading-tight">
              {t(
                '1. Introduction: The Historical Heritage of Kerapa Family',
                '1. परिचय : केरापा परिवार की ऐतिहासिक विरासत',
              )}
            </h2>
            <div className="space-y-4 text-base text-[#362C4D] leading-relaxed max-w-2xl">
              <p>
                {t(
                  'Rooted in the Parbatsar region of Rajasthan (District Didwana-Kuchaman, historically Nagaur), the Kerapa family carries a distinct historical record defined by ancestral enterprise, hard work, community participation, and dedication to education.',
                  'राजस्थान के परबतसर क्षेत्र से जुड़ा केरापा परिवार अपने पूर्वजों की उद्यमशीलता, परिश्रम, सामाजिक सहभागिता और शिक्षा के प्रति योगदान के लिए एक विशिष्ट पारिवारिक इतिहास रखता है।',
                )}
              </p>
              <p>
                {t(
                  'In the modern documented journey of the family, Late Shri Moda Ram ji Kerapa and his younger brother Late Shri Nunda Ram ji Kerapa hold a foundational place.',
                  'केरापा परिवार की आधुनिक रूप से अभिलेखित पारिवारिक एवं सामाजिक यात्रा में स्वर्गीय श्री मोडा राम जी केरापा और उनके छोटे सगे भाई स्वर्गीय श्री नुन्दा राम जी केरापा का महत्वपूर्ण स्थान है।',
                )}
              </p>
              <p>
                {t(
                  'Through their own initiative in the year 1951, the two brothers began two landmark undertakings: on one hand, they established a private family handloom cotton textile manufacturing industry in Rohindi village; on the other hand, they established the Mahatma Gandhi Hostel in Parbatsar to provide residential educational facilities for Scheduled Caste students.',
                  'इन दोनों भाइयों ने वर्ष 1951 में अपने प्रयासों से दो महत्वपूर्ण गतिविधियों की शुरुआत की—एक ओर रोहिण्डी गाँव में पारंपरिक हाथकरघा वस्त्र निर्माण का निजी पारिवारिक उद्योग स्थापित किया, वहीं दूसरी ओर परबतसर में महात्मा गांधी छात्रावास की स्थापना के माध्यम से अनुसूचित जाति के विद्यार्थियों के लिए शिक्षा संबंधी आवासीय सुविधाओं की व्यवस्था की।',
                )}
              </p>
              <p>
                {t(
                  'Together, these twin endeavors added two defining chapters of entrepreneurship and social contribution to the chronicle of the Kerapa family.',
                  'इन दोनों पहलों ने केरापा परिवार के इतिहास में उद्यमिता और सामाजिक योगदान के दो महत्वपूर्ण अध्याय जोड़े।',
                )}
              </p>
            </div>
          </div>

          <figure className="lg:col-span-5 space-y-3">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#CFC3E6] bg-[#EFEBF8]">
              <HeritageImage
                src={HERITAGE_ASSETS.PARBATSAR_VISTA}
                alt={t(
                  'Heritage vista of Parbatsar region in Rajasthan',
                  'परबतसर, राजस्थान का ऐतिहासिक ग्रामीण परिवेश',
                )}
                fallbackTitle={t('Parbatsar, Rajasthan', 'परबतसर, राजस्थान')}
              />
            </div>
            <figcaption className="text-xs italic font-serif text-[#52466B] leading-relaxed">
              {t(
                'Fig. 1 — Heritage landscape of the Parbatsar region, District Didwana-Kuchaman (Nagaur), Rajasthan, where the Kerapa family’s modern chronicle began.',
                'चित्र 1 — परबतसर, जिला डीडवाना-कुचामन (नागौर), राजस्थान का ऐतिहासिक परिवेश, जहाँ से केरापा परिवार की अभिलेखित विरासत जुड़ी है।',
              )}
            </figcaption>
          </figure>
        </section>

        {/* SECTION 2: 1951 Family Handloom Industry */}
        <section id="sec-handloom" className="scroll-mt-24 border-t border-[#DDD5EE] pt-14 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#8A6D00] font-semibold tabular-nums">
              {t('Chapter 02 · Enterprise & Craftsmanship · 1951', 'अध्याय 02 · उद्यमिता एवं शिल्प · 1951')}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1A1030] leading-tight">
              {t(
                '2. Year 1951: Establishment of the Family Handloom Textile Industry',
                '2. वर्ष 1951 : पारिवारिक वस्त्र उद्योग की स्थापना',
              )}
            </h2>
          </div>

          <figure className="space-y-3">
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-[#CFC3E6] bg-[#EFEBF8]">
              <HeritageImage
                src={HERITAGE_ASSETS.HISTORY_HANDLOOM}
                alt={t(
                  'Traditional 1950s rural Rajasthan wooden handloom weaving workshop',
                  '1950 के दशक का पारंपरिक राजस्थानी हाथकरघा वस्त्र निर्माण कक्ष',
                )}
                fallbackTitle={t('Rohindi Handloom Heritage', 'रोहिण्डी हाथकरघा विरासत')}
              />
            </div>
            <figcaption className="text-xs italic font-serif text-[#52466B]">
              {t(
                'Fig. 2 — Representative archival illustration of a traditional 1950s rural Rajasthan wooden handloom weaving unit, evoking the Rohindi village enterprise established in 1951.',
                'चित्र 2 — 1950 के दशक के ग्रामीण राजस्थान में पारंपरिक हाथकरघा वस्त्र निर्माण का प्रतीकात्मक दृश्य (रोहिण्डी गाँव, परबतसर के निकट, स्थापना 1951)।',
              )}
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4 text-base text-[#362C4D] leading-relaxed">
              <p>
                {t(
                  'In 1951, Late Shri Moda Ram ji Kerapa and Late Shri Nunda Ram ji Kerapa established a private family textile manufacturing industry in Rohindi village, located near Parbatsar in Rajasthan.',
                  'वर्ष 1951 में स्वर्गीय श्री मोडा राम जी केरापा और स्वर्गीय श्री नुन्दा राम जी केरापा ने राजस्थान के परबतसर के निकट स्थित रोहिण्डी गाँव में एक निजी पारिवारिक वस्त्र निर्माण उद्योग की स्थापना की।',
                )}
              </p>
              <p>
                {t(
                  'At that time, the handloom sector in rural Rajasthan stood as a vital pillar of traditional craftsmanship, self-reliance, and local livelihood. Approximately 10 to 15 workers were employed at the unit, providing meaningful local employment while supplying everyday cotton textiles across nearby towns and villages.',
                  'उस समय ग्रामीण राजस्थान में हाथकरघा उद्योग पारंपरिक कौशल, स्वावलंबन और स्थानीय आजीविका का एक महत्वपूर्ण आधार था। इस उद्योग में लगभग 10 से 15 कर्मचारी कार्यरत थे, जिससे स्थानीय स्तर पर रोजगार के अवसर सृजित हुए और आसपास के क्षेत्रों में उपयोगी सूती वस्त्रों की आपूर्ति सुनिश्चित हुई।',
                )}
              </p>

              <div className="pt-4 space-y-4">
                <h3 className="font-serif text-xl font-semibold text-[#1A1030]">
                  {t(
                    'Primary Handwoven Products Manufactured at Rohindi',
                    'रोहिण्डी इकाई में निर्मित प्रमुख सूती वस्त्र उत्पाद',
                  )}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {HANDLOOM_PRODUCTS.map((item, idx) => (
                    <div
                      key={item.en}
                      className="bg-white border border-[#DDD5EE] rounded-lg px-4 py-3.5 flex items-start gap-3"
                    >
                      <span className="tabular-nums text-xs font-semibold text-[#8A6D00] mt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#1A1030]">
                          {t(item.en, item.hi)}
                        </p>
                        <p className="text-xs text-[#52466B] mt-0.5 leading-relaxed">
                          {t(item.noteEn, item.noteHi)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <figure className="lg:col-span-5 space-y-3">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#CFC3E6] bg-[#EFEBF8]">
                <HeritageImage
                  src={HERITAGE_ASSETS.HISTORY_TEXTILES}
                  alt={t(
                    'Handwoven Rajasthani cotton bedsheets, towels, dhotis, lehenga cloth, and blankets',
                    'हाथकरघा से बुनी राजस्थानी सूती चादरें, तौलिये, धोतियाँ, लहंगे व कंबल',
                  )}
                  fallbackTitle={t('Handwoven Cotton Textiles', 'हाथकरघा सूती वस्त्र')}
                />
              </div>
              <figcaption className="text-xs italic font-serif text-[#52466B] leading-relaxed">
                {t(
                  'Fig. 3 — Traditional handwoven cotton textiles of central Rajasthan: bedsheets, towels, men’s dhotis, regional lehenga cloth, and wool-cotton blankets.',
                  'चित्र 3 — मध्य राजस्थान के पारंपरिक हाथकरघा उत्पाद: सूती चादरें, तौलिये, धोतियाँ, पारंपरिक लहंगा वस्त्र और कंबल।',
                )}
              </figcaption>
            </figure>
          </div>
        </section>

        {/* SECTION 3: Roles of Both Brothers */}
        <section id="sec-brothers" className="scroll-mt-24 border-t border-[#DDD5EE] pt-14 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#8A6D00] font-semibold tabular-nums">
              {t('Chapter 03 · Partnership & Management', 'अध्याय 03 · दायित्व एवं प्रबंधन')}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1A1030] leading-tight">
              {t(
                '3. Roles of Both Brothers & Business Management',
                '3. दोनों भाइयों की भूमिका एवं व्यावसायिक प्रबंधन',
              )}
            </h2>
            <p className="text-base text-[#52466B] leading-relaxed">
              {t(
                'The success of the Rohindi handloom unit rested on a clear and harmonious division of responsibilities between the two real brothers—combining disciplined village production with wider regional trade.',
                'रोहिण्डी पारिवारिक वस्त्र उद्योग का सफल संचालन दोनों सगे भाइयों के बीच स्पष्ट कार्य-विभाजन, आपसी विश्वास और सुदृढ़ व्यावसायिक प्रबंधन का परिणाम था।',
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Elder Brother Card */}
            <article className="bg-white border border-[#DDD5EE] rounded-xl p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-[#EFEBF8] pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#8A6D00] font-semibold">
                      {t('Elder Brother · Production, Operations & Agriculture', 'बड़े भाई · उत्पादन, संचालन एवं कृषि कार्य')}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#1A1030] mt-1">
                      {t('Late Shri Moda Ram ji Kerapa', 'स्वर्गीय श्री मोडा राम जी केरापा')}
                    </h3>
                  </div>
                  <div className="w-14 h-14 rounded-lg bg-[#EFEBF8] border border-[#DDD5EE] flex items-center justify-center shrink-0">
                    <Landmark className="w-6 h-6 text-[#240E4E]" />
                  </div>
                </div>
                <p className="text-sm md:text-base text-[#362C4D] leading-relaxed">
                  {t(
                    'As the elder brother, Late Shri Moda Ram ji Kerapa shouldered direct responsibility for the Rohindi village manufacturing unit—supervising handloom weaving operations, yarn and fabric quality, coordination of the 10–15 workers, and daily workshop management—while also looking after the family’s agriculture in the village.',
                    'बड़े भाई स्वर्गीय श्री मोडा राम जी केरापा ने रोहिण्डी गाँव स्थित पारिवारिक वस्त्र निर्माण इकाई का प्रत्यक्ष संचालन संभाला। उत्पादन प्रक्रिया, हाथकरघा कार्य की निगरानी, 10–15 कर्मचारियों के समन्वय और कारखाने की दैनिक व्यवस्था के साथ ही वे गाँव में परिवार के कृषि कार्य (खेती-बाड़ी) की जिम्मेदारी भी संभालते थे।',
                  )}
                </p>
              </div>
              <div className="pt-4 border-t border-[#EFEBF8] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#52466B]">
                  <strong className="text-[#240E4E]">{t('Base:', 'कार्यक्षेत्र:')}</strong>{' '}
                  {t('Rohindi Village · Production & Agriculture', 'रोहिण्डी गाँव · उत्पादन एवं कृषि')}
                </span>
                <Link
                  to="/members/kerapa_moda_ram"
                  className="inline-flex items-center gap-1 font-semibold text-[#240E4E] hover:underline"
                >
                  <span>{t('View Lineage Profile', 'वंशावली प्रोफ़ाइल देखें')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>

            {/* Younger Brother Card */}
            <article className="bg-white border border-[#DDD5EE] rounded-xl p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-[#EFEBF8] pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#8A6D00] font-semibold">
                      {t('Younger Brother · Marketing & Hostel', 'छोटे भाई · विपणन एवं छात्रावास')}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#1A1030] mt-1">
                      {t('Late Shri Nunda Ram ji Kerapa', 'स्वर्गीय श्री नुन्दा राम जी केरापा')}
                    </h3>
                  </div>
                  <div className="w-16 h-16 rounded-lg overflow-hidden border border-[#CFC3E6] bg-[#EFEBF8] shrink-0">
                    <HeritageImage
                      src={HERITAGE_ASSETS.NUNDA_RAM_PORTRAIT}
                      alt={t('Late Shri Nunda Ram ji Kerapa', 'स्वर्गीय श्री नुन्दा राम जी केरापा')}
                      fallbackTitle={t('Shri Nunda Ram ji', 'श्री नुन्दा राम जी')}
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <p className="text-sm md:text-base text-[#362C4D] leading-relaxed">
                  {t(
                    'Younger brother Late Shri Nunda Ram ji Kerapa led the marketing, sales, and trade outreach of the family textile industry. Traveling across the markets of Ajmer and Nagaur districts, he built commercial relationships and expanded the reach of Rohindi’s cotton goods—while simultaneously founding and stewarding the Mahatma Gandhi Hostel in Parbatsar.',
                    'छोटे भाई स्वर्गीय श्री नुन्दा राम जी केरापा ने उद्योग के उत्पादों के विपणन (मार्केटिंग), बिक्री और व्यापारिक संपर्कों का दायित्व निभाया। वे अजमेर और नागौर जिलों के विभिन्न बाजारों में वस्त्रों की बिक्री और व्यावसायिक संबंध स्थापित करते थे, साथ ही परबतसर में महात्मा गांधी छात्रावास की स्थापना एवं संचालन में भी सक्रिय रहे।',
                  )}
                </p>
              </div>
              <div className="pt-4 border-t border-[#EFEBF8] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#52466B]">
                  <strong className="text-[#240E4E]">{t('Markets:', 'विपणन क्षेत्र:')}</strong>{' '}
                  {t('Ajmer & Nagaur Districts', 'अजमेर एवं नागौर जिले')}
                </span>
                <Link
                  to="/members/kerapa_nunda_ram"
                  className="inline-flex items-center gap-1 font-semibold text-[#240E4E] hover:underline"
                >
                  <span>{t('View Lineage Profile', 'वंशावली प्रोफ़ाइल देखें')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* SECTION 4: Mahatma Gandhi Hostel – 1951 */}
        <section id="sec-hostel" className="scroll-mt-24 border-t border-[#DDD5EE] pt-14 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#8A6D00] font-semibold tabular-nums">
              {t('Chapter 04 · Social & Educational Contribution · 1951', 'अध्याय 04 · शैक्षणिक एवं सामाजिक योगदान · 1951')}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1A1030] leading-tight">
              {t(
                '4. Establishment of Mahatma Gandhi Hostel – Year 1951',
                '4. महात्मा गांधी छात्रावास की स्थापना – वर्ष 1951',
              )}
            </h2>
          </div>

          <figure className="space-y-3">
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-[#CFC3E6] bg-[#EFEBF8]">
              <HeritageImage
                src={HERITAGE_ASSETS.HISTORY_HOSTEL}
                alt={t(
                  'Historic Rajasthani sandstone courtyard hostel veranda inspired by 1950s Parbatsar',
                  'परबतसर में 1951 में स्थापित महात्मा गांधी छात्रावास का प्रतीकात्मक प्रांगण दृश्य',
                )}
                fallbackTitle={t('Mahatma Gandhi Hostel, Parbatsar', 'महात्मा गांधी छात्रावास, परबतसर')}
              />
            </div>
            <figcaption className="text-xs italic font-serif text-[#52466B]">
              {t(
                'Fig. 4 — Representative architectural view evoking the historic sandstone courtyard tradition of residential hostels in Rajasthan, honoring Mahatma Gandhi Hostel founded in Parbatsar in 1951.',
                'चित्र 4 — राजस्थान के पारंपरिक शैक्षणिक छात्रावास भवन का प्रतीकात्मक दृश्य (महात्मा गांधी छात्रावास, परबतसर — स्थापना वर्ष 1951)।',
              )}
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4 text-base text-[#362C4D] leading-relaxed">
              <p>
                {t(
                  'Alongside entrepreneurship, the Kerapa family made a lasting mark in education and social upliftment. In 1951, Late Shri Nunda Ram ji Kerapa founded and operated the Mahatma Gandhi Hostel in Parbatsar specifically to support students from Scheduled Caste (SC) communities.',
                  'उद्यमिता के साथ-साथ केरापा परिवार ने शिक्षा और सामाजिक उत्थान के क्षेत्र में भी अत्यंत महत्वपूर्ण योगदान दिया। वर्ष 1951 में स्वर्गीय श्री नुन्दा राम जी केरापा ने परबतसर में अनुसूचित जाति (SC) के विद्यार्थियों के लिए महात्मा गांधी छात्रावास की स्थापना एवं संचालन किया।',
                )}
              </p>
              <p>
                {t(
                  'In post-independence rural Rajasthan, arranging safe lodging, regular meals, and a disciplined study environment for marginalized rural students required deep personal conviction. Supported by grants from the Government of Rajasthan, the hostel opened the doors of formal education to generations of students from Parbatsar and surrounding villages.',
                  'स्वतंत्रता के प्रारंभिक वर्षों में ग्रामीण विद्यार्थियों के लिए सुरक्षित आवास, नियमित भोजन और अध्ययन के अनुकूल वातावरण की व्यवस्था करना अत्यंत दूरदर्शी और सेवाभावी प्रयास था। राजस्थान सरकार के अनुदान के सहयोग से संचालित इस छात्रावास ने परबतसर और आसपास के ग्रामीण अंचलों के अनेक विद्यार्थियों को शिक्षा से जोड़ा।',
                )}
              </p>
              <p>
                {t(
                  'According to family records, the Mahatma Gandhi Hostel remains operational to this day in the original building constructed at the time of its establishment—standing as a living testament to Late Shri Nunda Ram ji Kerapa’s social vision.',
                  'पारिवारिक जानकारी के अनुसार महात्मा गांधी छात्रावास आज भी अपनी स्थापना के समय निर्मित मूल भवन में ही निरंतर संचालित है—जो स्वर्गीय श्री नुन्दा राम जी केरापा की सामाजिक दृष्टि का जीवंत प्रमाण है।',
                )}
              </p>
            </div>

            <div className="lg:col-span-6 bg-white border border-[#CFC3E6] rounded-xl overflow-hidden">
              <div className="bg-[#240E4E] text-[#FDFBF7] px-6 py-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#FFE956] font-semibold">
                    {t('Institutional Fact Ledger', 'प्रमुख अभिलेख विवरण')}
                  </p>
                  <h3 className="font-serif text-lg font-semibold mt-0.5">
                    {t('Mahatma Gandhi Hostel, Parbatsar', 'महात्मा गांधी छात्रावास, परबतसर')}
                  </h3>
                </div>
                <Building2 className="w-5 h-5 text-[#FFE956] shrink-0" />
              </div>
              <dl className="divide-y divide-[#EFEBF8]">
                {HOSTEL_LEDGER.map((row) => (
                  <div
                    key={row.labelEn}
                    className="px-6 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                  >
                    <dt className="sm:col-span-5 text-xs uppercase tracking-[0.08em] font-semibold text-[#52466B]">
                      {t(row.labelEn, row.labelHi)}
                    </dt>
                    <dd className="sm:col-span-7 text-sm text-[#1A1030] font-medium tabular-nums leading-relaxed">
                      {t(row.valueEn, row.valueHi)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* SECTION 5: Circa 1970 Transition */}
        <section id="sec-1970" className="scroll-mt-24 border-t border-[#DDD5EE] pt-14 space-y-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#8A6D00] font-semibold tabular-nums">
              {t('Chapter 05 · Historical Turning Point · c. 1970', 'अध्याय 05 · ऐतिहासिक मोड़ · लगभग 1970')}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1A1030] leading-tight">
              {t(
                '5. Circa 1970: Closure of the Family Industry & New Circumstances',
                '5. लगभग 1970 : पारिवारिक उद्योग का समापन और नई परिस्थितियाँ',
              )}
            </h2>
          </div>

          <div className="bg-white border border-[#DDD5EE] rounded-xl p-6 md:p-9 space-y-6">
            <p className="text-base text-[#362C4D] leading-relaxed max-w-3xl">
              {t(
                'The family handloom textile industry in Rohindi village operated steadily for nearly two decades from 1951 until around 1970. Following its closure amid changing economic conditions, the two brothers entered distinct chapters of life while preserving strong family ties:',
                'रोहिण्डी गाँव में स्थापित पारिवारिक हाथकरघा वस्त्र निर्माण उद्योग वर्ष 1951 से लगभग 1970 तक करीब दो दशकों तक संचालित रहा। इसके पश्चात बदलती परिस्थितियों में उद्योग का संचालन समाप्त हुआ और दोनों भाइयों के जीवन में नए चरण प्रारंभ हुए:',
              )}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="bg-[#F7F5FB] border border-[#DDD5EE] rounded-lg p-5 space-y-2">
                <p className="text-xs uppercase tracking-[0.12em] text-[#8A6D00] font-semibold">
                  {t('Rohindi Village · Post-1970', 'रोहिण्डी गाँव · 1970 के बाद')}
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#1A1030]">
                  {t('Late Shri Moda Ram ji Kerapa', 'स्वर्गीय श्री मोडा राम जी केरापा')}
                </h3>
                <p className="text-sm text-[#52466B] leading-relaxed">
                  {t(
                    'After the closure of the handloom mill, elder brother Late Shri Moda Ram ji Kerapa continued to reside in Rohindi village, looking after agriculture and maintaining the family’s ancestral presence in the village.',
                    'उद्योग के समापन के बाद बड़े भाई स्वर्गीय श्री मोडा राम जी केरापा रोहिण्डी गाँव में ही निवास करते रहे तथा कृषि कार्य (खेती-बाड़ी) संभालते हुए गाँव में परिवार की पारंपरिक जड़ों से जुड़े रहे।',
                  )}
                </p>
              </div>

              <div className="bg-[#F7F5FB] border border-[#DDD5EE] rounded-lg p-5 space-y-2">
                <p className="text-xs uppercase tracking-[0.12em] text-[#8A6D00] font-semibold">
                  {t('Parbatsar Town · Post-1970', 'परबतसर नगर · 1970 के बाद')}
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#1A1030]">
                  {t('Late Shri Nunda Ram ji Kerapa', 'स्वर्गीय श्री नुन्दा राम जी केरापा')}
                </h3>
                <p className="text-sm text-[#52466B] leading-relaxed">
                  {t(
                    'Younger brother Late Shri Nunda Ram ji Kerapa moved to Parbatsar and continued his dedicated stewardship of the Mahatma Gandhi Hostel, guiding students and anchoring the Parbatsar branch of the family.',
                    'छोटे भाई स्वर्गीय श्री नुन्दा राम जी केरापा परबतसर आ गए और महात्मा गांधी छात्रावास के संचालन व सामाजिक-शैक्षणिक सेवा कार्यों से निरंतर जुड़े रहे।',
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: Enduring Legacy */}
        <section id="sec-legacy" className="scroll-mt-24 border-t border-[#DDD5EE] pt-14 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#8A6D00] font-semibold tabular-nums">
              {t('Chapter 06 · Twin Pillars of Heritage', 'अध्याय 06 · विरासत के दो स्तंभ')}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1A1030] leading-tight">
              {t(
                '6. Legacy of the Kerapa Family: Entrepreneurship & Education',
                '6. केरापा परिवार की विरासत : उद्यमिता और शिक्षा',
              )}
            </h2>
            <p className="text-base text-[#362C4D] leading-relaxed">
              {t(
                'The year 1951 stands as a defining milestone in Kerapa family history. At a time when rural India was just beginning its post-independence journey, two real brothers simultaneously championed economic self-reliance and educational opportunity—creating a heritage that continues to inspire every generation.',
                'वर्ष 1951 केरापा परिवार के इतिहास में एक स्वर्णिम मील का पत्थर है। उस दौर में जब ग्रामीण भारत स्वतंत्रता के बाद अपने नए निर्माण की ओर बढ़ रहा था, दो सगे भाइयों ने एक साथ आर्थिक स्वावलंबन और शिक्षा के प्रसार की नींव रखी।',
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#EFEBF8] border border-[#CFC3E6] rounded-xl p-6 md:p-7 space-y-2.5">
              <p className="text-xs uppercase tracking-[0.14em] text-[#240E4E] font-semibold">
                {t('Pillar I · Economic Self-Reliance', 'स्तंभ 01 · आर्थिक उद्यमिता')}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1A1030]">
                {t('Rural Handloom Industry (Rohindi)', 'ग्रामीण हाथकरघा वस्त्र उद्योग (रोहिण्डी)')}
              </h3>
              <p className="text-sm md:text-base text-[#463B5E] leading-relaxed">
                {t(
                  'Demonstrated courage, craft organization, and regional trade leadership—generating employment for 10–15 workers and connecting village production to Ajmer and Nagaur markets.',
                  'पारंपरिक कौशल को संगठित उद्योग का रूप देकर 10–15 लोगों को रोजगार दिया और रोहिण्डी के उत्पादों को अजमेर व नागौर के प्रमुख बाजारों तक पहुँचाया।',
                )}
              </p>
            </div>

            <div className="bg-[#EFEBF8] border border-[#CFC3E6] rounded-xl p-6 md:p-7 space-y-2.5">
              <p className="text-xs uppercase tracking-[0.14em] text-[#240E4E] font-semibold">
                {t('Pillar II · Educational Upliftment', 'स्तंभ 02 · शिक्षा एवं सामाजिक सेवा')}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1A1030]">
                {t('Mahatma Gandhi Hostel (Parbatsar)', 'महात्मा गांधी छात्रावास (परबतसर)')}
              </h3>
              <p className="text-sm md:text-base text-[#463B5E] leading-relaxed">
                {t(
                  'Provided residential care, meals, and educational continuity for Scheduled Caste students from 1951 onward—an enduring institution that still serves around 60 students today.',
                  'वर्ष 1951 से अनुसूचित जाति के विद्यार्थियों को आवास, भोजन और शिक्षा की सुविधा उपलब्ध कराकर समाज के शैक्षणिक उत्थान में स्थायी योगदान दिया, जो आज भी निरंतर जारी है।',
                )}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 7: Historical Timeline */}
        <section id="sec-timeline" className="scroll-mt-24 border-t border-[#DDD5EE] pt-14 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#8A6D00] font-semibold tabular-nums">
              {t('Chapter 07 · Chronology · 1951 – Present', 'अध्याय 07 · कालक्रम · 1951 – वर्तमान')}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1A1030] leading-tight">
              {t(
                '7. Historical Timeline of the Kerapa Family',
                '7. केरापा परिवार की ऐतिहासिक समयरेखा',
              )}
            </h2>
          </div>

          <div className="bg-white border border-[#DDD5EE] rounded-xl divide-y divide-[#EFEBF8]">
            {(data.entries || []).map((entry, idx) => (
              <article
                key={entry.id}
                className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-3 space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#52466B] font-semibold tabular-nums">
                    {t(`Milestone ${String(idx + 1).padStart(2, '0')}`, `पड़ाव ${String(idx + 1).padStart(2, '0')}`)}
                  </p>
                  <p className="font-serif text-xl md:text-2xl font-semibold text-[#240E4E] tabular-nums">
                    {entry.era}
                  </p>
                </div>
                <div className="md:col-span-9 space-y-2">
                  <h3 className="font-serif text-xl md:text-2xl font-semibold text-[#1A1030]">
                    {t(entry.title, entry.titleHi)}
                  </h3>
                  <p className="text-sm md:text-base text-[#463B5E] leading-relaxed">
                    {t(entry.body, entry.bodyHi)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 8: Message to Future Generations */}
        <section id="sec-future" className="scroll-mt-24">
          <div className="bg-[#240E4E] text-[#FDFBF7] rounded-2xl border border-[#35176E] px-6 py-10 sm:px-10 sm:py-14 md:px-14 space-y-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.18em] text-[#FFE956] font-semibold tabular-nums">
                {t('Chapter 08 · Message to Future Generations', 'अध्याय 08 · परिवार की भावी पीढ़ियों के नाम')}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white leading-tight">
                {t('8. To the Future Generations of the Kerapa Family', '8. परिवार की भावी पीढ़ियों के नाम')}
              </h2>
            </div>

            <p className="text-sm md:text-base text-[#E9E2F8] leading-relaxed max-w-3xl">
              {t(
                'This chronicle is preserved not merely as a remembrance of the past, but as a guiding lamp for every son, daughter, grandchild, and future member of the Kerapa family. Remembering the perseverance of Late Shri Moda Ram ji Kerapa and Late Shri Nunda Ram ji Kerapa reminds us that true progress unites honest work with service to society.',
                'यह इतिहास केवल अतीत की स्मृति नहीं है, बल्कि केरापा परिवार की वर्तमान और आने वाली हर पीढ़ी के लिए एक मार्गदर्शक प्रकाश-स्तंभ है। स्वर्गीय श्री मोडा राम जी केरापा और स्वर्गीय श्री नुन्दा राम जी केरापा के परिश्रम, साहस और सेवाभाव को स्मरण रखना हमें सिखाता है कि सच्ची उन्नति परिश्रम और सामाजिक दायित्व के संतुलन से ही संभव होती है।',
              )}
            </p>

            <blockquote className="border-y border-[#FFE956]/40 py-6 my-2">
              <p className="font-serif text-xl sm:text-2xl md:text-[1.7rem] text-[#FFE956] leading-snug text-center max-w-3xl mx-auto">
                {t(
                  '“Respect for ancestors, unity of the family, expansion of education, and preservation of heritage—this is the enduring core message of the Kerapa family’s history.”',
                  '“पूर्वजों का सम्मान, परिवार की एकता, शिक्षा का प्रसार और विरासत का संरक्षण—यही केरापा परिवार के इतिहास का मूल संदेश है।”',
                )}
              </p>
            </blockquote>
          </div>
        </section>

        {/* SECTION 9: Concise Historical Record Ledger (16 Rows) */}
        <section id="sec-ledger" className="scroll-mt-24 border-t border-[#DDD5EE] pt-14 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.16em] text-[#8A6D00] font-semibold">
                {t('Archival Reference Table', 'संक्षिप्त अभिलेख तालिका')}
              </p>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#1A1030]">
                {t('Historical Record – Concise Summary', 'ऐतिहासिक अभिलेख – संक्षिप्त विवरण')}
              </h2>
            </div>
            <p className="text-xs text-[#52466B] tabular-nums">
              {t('16 Verified Historical Data Points', '16 प्रमुख ऐतिहासिक बिंदु')}
            </p>
          </div>

          <div className="bg-white border border-[#CFC3E6] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#EFEBF8] border-b border-[#CFC3E6] text-xs uppercase tracking-[0.12em] text-[#240E4E]">
                    <th className="py-3.5 px-5 font-semibold w-14 tabular-nums">#</th>
                    <th className="py-3.5 px-5 font-semibold sm:w-2/5">
                      {t('Archival Field', 'विषय / विवरण')}
                    </th>
                    <th className="py-3.5 px-5 font-semibold">
                      {t('Documented Record', 'अभिलेखित तथ्य')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEBF8] text-sm">
                  {HISTORICAL_SUMMARY_ROWS.map((row, idx) => (
                    <tr
                      key={row.keyEn}
                      className={idx % 2 === 1 ? 'bg-[#F7F5FB]/60' : 'bg-white'}
                    >
                      <td className="py-3.5 px-5 text-xs font-semibold text-[#8A6D00] tabular-nums align-top">
                        {String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="py-3.5 px-5 font-semibold text-[#1A1030] align-top">
                        {t(row.keyEn, row.keyHi)}
                      </td>
                      <td className="py-3.5 px-5 text-[#463B5E] tabular-nums leading-relaxed align-top">
                        {t(row.valEn, row.valHi)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Authenticity & Editorial Documentation Note */}
        <section className="border-t border-[#DDD5EE] pt-12">
          <div className="bg-white border border-[#CFC3E6] rounded-xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#240E4E] font-semibold">
                <ScrollText className="w-4 h-4 text-[#8A6D00]" />
                <span>
                  {t(
                    'Historical Authenticity & Editorial Note',
                    'ऐतिहासिक प्रामाणिकता एवं संपादन संबंधी टिप्पणी',
                  )}
                </span>
              </div>
              <p className="text-sm md:text-base text-[#362C4D] leading-relaxed">
                {t(
                  'This historical chapter has been thoughtfully documented as a single unified chronicle of the Kerapa family based on oral family heritage and remembered accounts from elders. To preserve complete accuracy, illustrative photographs are labeled as representative until original archival prints are digitized.',
                  'यह ऐतिहासिक अध्याय परिवार के वरिष्ठजनों से प्राप्त पारिवारिक स्मृतियों और प्रामाणिक जानकारी के आधार पर एक समेकित पारिवारिक इतिहास के रूप में संकलित किया गया है। ऐतिहासिक शुद्धता बनाए रखने हेतु मूल छायाचित्र उपलब्ध होने तक प्रतीकात्मक चित्रों को स्पष्ट रूप से अंकित किया गया है।',
                )}
              </p>
              <p className="text-sm text-[#52466B] leading-relaxed">
                {t(
                  'As family members locate original archival materials—such as old family photographs, Government of Rajasthan letters and grant orders, Mahatma Gandhi Hostel registers, original building photographs, or recorded interviews with elders—those verified primary sources can be added directly into this living archive.',
                  'भविष्य में जैसे-जैसे पुराने पारिवारिक छायाचित्र, सरकारी पत्र, राजस्थान सरकार के अनुदान आदेश, छात्रावास के पुराने रजिस्टर, मूल भवन के चित्र अथवा वरिष्ठजनों के साक्षात्कार प्राप्त होंगे, उन्हें इस अभिलेख में प्रामाणिक संदर्भ के रूप में जोड़ा जा सकेगा।',
                )}
              </p>
            </div>

            <div className="lg:col-span-4 bg-[#F7F5FB] border border-[#DDD5EE] rounded-xl p-5 space-y-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[#8A6D00] font-semibold">
                {t('Contribute Primary Sources', 'दस्तावेज़ एवं छायाचित्र साझा करें')}
              </p>
              <p className="text-xs text-[#52466B] leading-relaxed">
                {t(
                  'Have old Rohindi handloom records, hostel grant documents, or photographs of Late Shri Moda Ram ji or Late Shri Nunda Ram ji Kerapa? Share them with the family archive.',
                  'क्या आपके पास रोहिण्डी वस्त्र उद्योग के अभिलेख, छात्रावास अनुदान पत्र या स्व. मोडा राम जी व स्व. नुन्दा राम जी के पुराने छायाचित्र हैं? कृपया उन्हें साझा करें।',
                )}
              </p>
              <div className="flex flex-col gap-2.5 pt-1">
                <Link to="/contact" className="btn-royal btn-royal-sm justify-center">
                  <BookOpen className="w-4 h-4" />
                  <span>{t('Submit Historical Record', 'ऐतिहासिक संदर्भ भेजें')}</span>
                </Link>
                <div className="flex items-center justify-between text-xs pt-1">
                  <Link to="/tree" className="font-medium text-[#240E4E] hover:underline">
                    {t('Explore Family Tree →', 'वंशावली देखें →')}
                  </Link>
                  <Link to="/parbatsar" className="font-medium text-[#240E4E] hover:underline">
                    {t('Parbatsar Heritage →', 'परबतसर परिचय →')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export function GotraPage() {
  const { t, heritageContent, isAdmin } = useArchive();
  const data = heritageContent.gotra;

  return (
    <div>
      <PageHeader
        kickerEn="Sacred Identity · Traditions"
        kickerHi="गोत्र एवं पारिवारिक संस्कार"
        titleEn={data.title}
        titleHi={data.titleHi}
        subtitleEn={data.subtitle}
        subtitleHi={data.subtitleHi}
        isDemo={data.isDemoData}
        isVerified={data.isVerified}
        actions={
          isAdmin ? (
            <Link to="/admin" className="btn-royal btn-royal-sm">
              <Edit3 className="w-4 h-4" />
              <span>{t('Update Gotra & Deities', 'गोत्र व कुलदेवी संपादित करें')}</span>
            </Link>
          ) : undefined
        }
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="archive-card p-6 md:p-8">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#240E4E] font-semibold mb-4">
            <Sparkles className="w-4 h-4 text-[#8A6D00]" />
            <span>{t('Ancestral Identity Ledger', 'पैतृक पहचान विवरण')}</span>
          </div>

          <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#DDD5EE] pt-6">
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-[#52466B]">
                {t('Family Gotra', 'पारिवारिक गोत्र')}
              </dt>
              <dd className="font-serif text-xl font-semibold text-[#1A1030] mt-1">
                {data.gotraName || t('Pending Elder Verification', 'वरिष्ठजनों द्वारा पुष्टि शेष')}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-[#52466B]">
                {t('Kuldevta', 'कुलदेवता')}
              </dt>
              <dd className="font-serif text-xl font-semibold text-[#1A1030] mt-1">
                {data.kuldevtaName || t('Pending Verification', 'सत्यापन शेष')}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-[#52466B]">
                {t('Kuldevi', 'कुलदेवी')}
              </dt>
              <dd className="font-serif text-xl font-semibold text-[#1A1030] mt-1">
                {data.kuldeviName || t('Pending Verification', 'सत्यापन शेष')}
              </dd>
            </div>
          </dl>

          <p className="mt-6 pt-5 border-t border-[#DDD5EE] text-sm text-[#52466B] leading-relaxed">
            {t(data.summary || '', data.summaryHi || '')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(data.entries || []).map((entry) => (
            <div
              key={entry.id}
              className="bg-white border border-[#DDD5EE] rounded-xl p-6 space-y-2.5"
            >
              <p className="text-xs uppercase tracking-[0.14em] text-[#8A6D00] font-semibold">
                {entry.era}
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#1A1030]">
                {t(entry.title, entry.titleHi)}
              </h2>
              <p className="text-sm text-[#52466B] leading-relaxed">
                {t(entry.body, entry.bodyHi)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ParbatsarPage() {
  const { t, heritageContent, members, isAdmin } = useArchive();
  const data = heritageContent.parbatsar;
  const parbatsarMembers = members.filter(
    (m) =>
      m.nativeVillage.toLowerCase().includes('parbatsar') ||
      (m.city || '').toLowerCase().includes('parbatsar'),
  );

  return (
    <div>
      <PageHeader
        kickerEn="Ancestral Place · Rajasthan"
        kickerHi="हमारा पैतृक नगर"
        titleEn={data.title}
        titleHi={data.titleHi}
        subtitleEn={data.subtitle}
        subtitleHi={data.subtitleHi}
        isVerified={data.isVerified}
        actions={
          isAdmin ? (
            <Link to="/admin" className="btn-royal btn-royal-sm">
              <Edit3 className="w-4 h-4" />
              <span>{t('Edit Parbatsar Guide', 'संपादन करें')}</span>
            </Link>
          ) : undefined
        }
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:h-full rounded-xl overflow-hidden border border-[#CFC3E6]">
              <HeritageImage
                src={HERITAGE_ASSETS.PARBATSAR_VISTA}
                alt={t('Parbatsar town sandstone architecture and stepwell', 'परबतसर का ऐतिहासिक स्थापत्य और बावड़ी')}
                fallbackTitle={t('Parbatsar, Rajasthan', 'परबतसर, राजस्थान')}
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#1B4332] font-semibold">
              <Landmark className="w-4 h-4" />
              <span>{t('Origin & Heritage Anchor', 'मूल स्थान एवं सांस्कृतिक केंद्र')}</span>
            </div>
            <p className="text-base md:text-lg text-[#1A1030] leading-relaxed">
              {t(data.summary || '', data.summaryHi || '')}
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#DDD5EE]">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[#52466B]">
                  {t('Rooted Members', 'परबतसर मूल सदस्य')}
                </p>
                <p className="font-serif text-3xl font-bold text-[#240E4E] tabular-nums mt-1">
                  {parbatsarMembers.length}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[#52466B]">
                  {t('Region', 'क्षेत्र')}
                </p>
                <p className="font-serif text-xl font-semibold text-[#1A1030] mt-1">
                  {t('Didwana-Kuchaman / Nagaur Belt', 'डीडवाना-कुचामन / नागौर अंचल')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Parbatsar Family Residence Ledger */}
        <div className="bg-white border border-[#CFC3E6] rounded-xl p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#240E4E] font-semibold mb-4">
            <MapPin className="w-4 h-4" />
            <span>{t('Verified Family Residence · Parbatsar', 'केरापा परिवार का सत्यापित निवास')}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-[#DDD5EE]">
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#52466B]">
                {t('Residence (निवास)', 'निवास')}
              </p>
              <p className="font-serif text-xl font-semibold text-[#1A1030] mt-1">
                {t('Near Petrol Pump, Ward No. 19', 'पेट्रोल पंप के पास, वार्ड नंबर 19')}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#52466B]">
                {t('Tehsil (तहसील)', 'तहसील')}
              </p>
              <p className="font-serif text-xl font-semibold text-[#1A1030] mt-1">
                {t('Parbatsar', 'परबतसर')}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#52466B]">
                {t('District & State (जिला)', 'जिला एवं राज्य')}
              </p>
              <p className="font-serif text-xl font-semibold text-[#1A1030] mt-1">
                {t('Didwana-Kuchaman (Nagaur), Raj.', 'डीडवाना-कुचामन (नागौर), राजस्थान')}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(data.entries || []).map((entry) => (
            <div
              key={entry.id}
              className="bg-white border border-[#DDD5EE] rounded-xl p-6 space-y-2.5"
            >
              <p className="text-xs uppercase tracking-[0.14em] text-[#8A6D00] font-semibold">
                {entry.era}
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#1A1030]">
                {t(entry.title, entry.titleHi)}
              </h2>
              <p className="text-sm text-[#52466B] leading-relaxed">
                {t(entry.body, entry.bodyHi)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
