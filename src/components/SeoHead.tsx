import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useArchive } from '../context/ArchiveContext';
import { HERITAGE_ASSETS } from '../data/assets';

interface RouteMeta {
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
}

const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    titleEn: 'Kerapa Family – Parbatsar | Digital Heritage & Vanshavali',
    titleHi: 'केरापा परिवार – परबतसर | डिजिटल विरासत एवं वंशावली',
    descEn:
      'Explore the verified multi-generation Vanshavali, family history, gotra traditions, and ancestral Parbatsar heritage archive of the Kerapa Family, Rajasthan.',
    descHi:
      'परबतसर (डीडवाना-कुचामन / नागौर), राजस्थान के केरापा परिवार की सत्यापित वंशावली, इतिहास, गोत्र परंपरा और पारिवारिक अभिलेख देखें।',
  },
  '/tree': {
    titleEn: 'Interactive Family Tree (Vanshavali) | Kerapa Family – Parbatsar',
    titleHi: 'संवादात्मक वंशावली वृक्ष | केरापा परिवार – परबतसर',
    descEn:
      'Interactive multi-generation Vanshavali of the Kerapa Family from Shri Nunda Ram ji Kerapa (Neta Ji) and Mrs. Birji Devi across Parbatsar, Manpura, and Makrana.',
    descHi:
      'श्री नुन्दा राम जी केरापा (नेता जी) एवं श्रीमती बिरजी देवी से प्रारंभ केरापा परिवार की पीढ़ी दर पीढ़ी संवादात्मक वंशावली।',
  },
  '/members': {
    titleEn: 'Family Members Directory | Kerapa Family – Parbatsar',
    titleHi: 'परिवार के सदस्य निर्देशिका | केरापा परिवार – परबतसर',
    descEn:
      'Searchable directory of verified Kerapa Family members across generations, branches, and cities in Rajasthan and India.',
    descHi:
      'राजस्थान एवं देश भर में बसे केरापा परिवार के सभी पीढ़ियों व शाखाओं के सत्यापित सदस्यों का विवरण संग्रह।',
  },
  '/branches': {
    titleEn: 'Family Branches | Kerapa Family – Parbatsar',
    titleHi: 'परिवार शाखाएँ | केरापा परिवार – परबतसर',
    descEn:
      'Discover the regional and ancestral family branches of the Kerapa lineage across Parbatsar, Manpura (Ajmer), and Makrana.',
    descHi:
      'परबतसर, मानपुरा (अजमेर) एवं मकराना में विस्तृत केरापा परिवार की प्रमुख शाखाओं का परिचय।',
  },
  '/gotra': {
    titleEn: 'Gotra, Kuldevi & Heritage Identity | Kerapa Family – Parbatsar',
    titleHi: 'गोत्र, कुलदेवी एवं पारिवारिक पहचान | केरापा परिवार – परबतसर',
    descEn:
      'Documenting verified gotra lineage, Kuldevi devotion, and cherished Marwar cultural customs of the Kerapa Family.',
    descHi:
      'केरापा परिवार की गोत्र परंपरा, कुलदेवी आस्था एवं मारवाड़ के पारंपरिक संस्कारों का अभिलेख।',
  },
  '/about': {
    titleEn: 'About Kerapa Family | Parbatsar Heritage Archive',
    titleHi: 'केरापा परिवार का परिचय | परबतसर विरासत अभिलेखागार',
    descEn:
      'Learn about the mission, stewardship principles, and privacy-first heritage curation of the Kerapa Family Digital Archive.',
    descHi:
      'केरापा परिवार डिजिटल विरासत अभिलेखागार का उद्देश्य, संरक्षण सिद्धांत एवं गोपनीयता नीति।',
  },
  '/history': {
    titleEn: 'Family History & Timeline | Kerapa Family – Parbatsar',
    titleHi: 'परिवार का इतिहास एवं समयरेखा | केरापा परिवार – परबतसर',
    descEn:
      'Read the historical chronicle and generational timeline of the Kerapa Family rooted in Ward No. 19, Parbatsar, Rajasthan.',
    descHi:
      'वार्ड नं. 19, परबतसर, राजस्थान में स्थापित केरापा परिवार की ऐतिहासिक यात्रा एवं समयरेखा।',
  },
  '/parbatsar': {
    titleEn: 'Ancestral Parbatsar | Kerapa Family Roots in Rajasthan',
    titleHi: 'हमारा पैतृक परबतसर | केरापा परिवार की जड़ें',
    descEn:
      'Explore Parbatsar in Didwana-Kuchaman (Nagaur), Rajasthan — the ancestral homeland, sandstone heritage, and living anchor of the Kerapa Family.',
    descHi:
      'डीडवाना-कुचामन (नागौर), राजस्थान स्थित हमारे पैतृक स्थान परबतसर का इतिहास, स्थापत्य और पारिवारिक जुड़ाव।',
  },
  '/map': {
    titleEn: 'Family Residence Map | Kerapa Family – Parbatsar',
    titleHi: 'परिवार निवास मानचित्र | केरापा परिवार – परबतसर',
    descEn:
      'Geographic overview of Kerapa Family cities and regional connections spanning Parbatsar, Ajmer, Manpura, Makrana, and Nagaur.',
    descHi:
      'परबतसर, अजमेर, मानपुरा, मकराना एवं नागौर में बसे केरापा परिवार के नगरों का भौगोलिक मानचित्र।',
  },
  '/photos': {
    titleEn: 'Heritage Photo Gallery | Kerapa Family – Parbatsar',
    titleHi: 'पारिवारिक चित्र संग्रह | केरापा परिवार – परबतसर',
    descEn:
      'Curated archival photographs, elder portraits, and cherished family celebrations of the Kerapa Family of Parbatsar.',
    descHi:
      'केरापा परिवार के वरिष्ठजनों के चित्र, ऐतिहासिक धरोहर एवं पारिवारिक उत्सवों का फोटो संग्रह।',
  },
  '/videos': {
    titleEn: 'Family Video Gallery | Kerapa Family – Parbatsar',
    titleHi: 'पारिवारिक चलचित्र संग्रह | केरापा परिवार – परबतसर',
    descEn:
      'Watch oral histories, elder blessings, and documented family gatherings from the Kerapa Family video archive.',
    descHi:
      'केरापा परिवार के वरिष्ठजनों के संदेश, ऐतिहासिक संस्मरण एवं पारिवारिक समारोहों के वीडियो।',
  },
  '/events': {
    titleEn: 'Family Events & Bulletin | Kerapa Family – Parbatsar',
    titleHi: 'पारिवारिक कार्यक्रम एवं सूचनाएँ | केरापा परिवार – परबतसर',
    descEn:
      'Upcoming family gatherings, auspicious ceremonies, and verified announcements for Kerapa Family members.',
    descHi:
      'केरापा परिवार के आगामी समारोह, पारिवारिक मिलन एवं महत्वपूर्ण सूचनाएँ।',
  },
  '/tributes': {
    titleEn: 'Memories & Tributes | Kerapa Family – Parbatsar',
    titleHi: 'स्मृतियां एवं श्रद्धांजलि | केरापा परिवार – परबतसर',
    descEn:
      'Heartfelt remembrances, elder blessings, and tributes honoring beloved ancestors of the Kerapa Family.',
    descHi:
      'केरापा परिवार के दिवंगत पूर्वजों की पावन स्मृतियां, आशीर्वाद एवं भावपूर्ण श्रद्धांजलि।',
  },
  '/contact': {
    titleEn: 'Contact & Contribute | Kerapa Family – Parbatsar',
    titleHi: 'संपर्क एवं योगदान | केरापा परिवार – परबतसर',
    descEn:
      'Submit family lineage updates, historical photographs, or archive corrections to the Kerapa Family curators.',
    descHi:
      'केरापा परिवार वंशावली में नए विवरण, फोटो या संशोधन हेतु अभिलेख व्यवस्थापकों से संपर्क करें।',
  },
  '/sitemap': {
    titleEn: 'Archive Sitemap | Kerapa Family – Parbatsar',
    titleHi: 'वेबसाइट मानचित्र (साइटमैप) | केरापा परिवार – परबतसर',
    descEn:
      'Complete navigable index of all sections, family branches, verified member profiles, custom heritage pages, and XML sitemap of Kerapa Family – Parbatsar.',
    descHi:
      'केरापा परिवार – परबतसर वेबसाइट के सभी विभागों, शाखाओं, सत्यापित सदस्यों एवं विशेष पृष्ठों की संपूर्ण सूची।',
  },
  '/admin': {
    titleEn: 'Admin Stewardship Panel | Kerapa Family – Parbatsar',
    titleHi: 'एडमिन प्रबंधन पैनल | केरापा परिवार – परबतसर',
    descEn:
      'Authorized stewardship dashboard for managing Kerapa Family lineage records, custom pages, photos, videos, and events.',
    descHi:
      'केरापा परिवार अभिलेख, नए पृष्ठ, फोटो, वीडियो एवं कार्यक्रमों के प्रबंधन हेतु अधिकृत पैनल।',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoHead() {
  const { pathname } = useLocation();
  const { language, members, customPages } = useArchive();

  useEffect(() => {
    document.documentElement.lang = language === 'hi' ? 'hi' : 'en';

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${pathname}`;
    const defaultImage = `${origin}${HERITAGE_ASSETS.HERO_HAVELI}`;

    let title = '';
    let description = '';
    let imageUrl = defaultImage;

    if (pathname.startsWith('/members/')) {
      const id = pathname.replace('/members/', '');
      const member = members.find((m) => m.id === id);
      if (member) {
        const displayName = language === 'hi' && member.fullNameHi ? member.fullNameHi : member.fullName;
        title =
          language === 'hi'
            ? `${displayName} | केरापा परिवार – परबतसर`
            : `${displayName} | Kerapa Family – Parbatsar`;
        description =
          language === 'hi'
            ? `${displayName} (पीढ़ी ${member.generation}) — ${member.profession || 'केरापा परिवार सदस्य'}, ${member.city || 'परबतसर'}।`
            : `${displayName} (Generation ${member.generation}) — ${member.profession || 'Kerapa Family member'}, ${member.city || 'Parbatsar'}, Rajasthan.`;
        if (member.photoUrl && member.photoUrl.startsWith('/')) {
          imageUrl = `${origin}${member.photoUrl}`;
        }
      }
    } else if (pathname.startsWith('/page/')) {
      const slug = pathname.replace('/page/', '');
      const page = customPages.find((p) => p.slug === slug);
      if (page) {
        const pageTitle = language === 'hi' && page.titleHi ? page.titleHi : page.title;
        title =
          language === 'hi'
            ? `${pageTitle} | केरापा परिवार – परबतसर`
            : `${pageTitle} | Kerapa Family – Parbatsar`;
        description =
          (language === 'hi' ? page.summaryHi || page.summary : page.summary || page.summaryHi) ||
          ROUTE_META['/'].descEn;
        if (page.heroImageUrl && page.heroImageUrl.startsWith('/')) {
          imageUrl = `${origin}${page.heroImageUrl}`;
        }
      }
    }

    if (!title) {
      const meta = ROUTE_META[pathname] || ROUTE_META['/'];
      title = language === 'hi' ? meta.titleHi : meta.titleEn;
      description = language === 'hi' ? meta.descHi : meta.descEn;
    }

    document.title = title;
    upsertCanonical(canonicalUrl);
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', imageUrl);
  }, [pathname, language, members, customPages]);

  return null;
}
