import React from 'react';
import {ExternalLink, WifiOff, ShieldAlert} from 'lucide-react';
import {useSafari} from '../context/SafariContext';
import {UI_COPY, t} from '../i18n/translations';
import {PWAInstallButton} from '../components/PWAInstallButton';

export const AboutPage: React.FC = () => {
  const {lang, reopenOnboarding} = useSafari();

  const pendingItems = [
    {
      en: 'Current exact animal counts, individual names, ages, sexes, and origins per enclosure (official CZA annual inventory required).',
      hi: 'प्रत्येक ज़ोन में वर्तमान पशु संख्या, नाम, आयु, लिंग व मूल स्थान (आधिकारिक CZA वार्षिक सूची अपेक्षित)।',
    },
    {
      en: 'Exact official area (in hectares) for the Bear, Leopard, and Tiger safari enclosures, plus the Exotic Aviary.',
      hi: 'भालू, तेंदुआ व बाघ सफ़ारी तथा एग्ज़ोटिक एवियरी का सटीक आधिकारिक क्षेत्रफल।',
    },
    {
      en: 'Daily operational bus entry order and exact geo-referenced internal enclosure route map.',
      hi: 'दैनिक सफ़ारी बस प्रवेश क्रम और सटीक आधिकारिक आंतरिक मार्ग मानचित्र।',
    },
    {
      en: 'Post-2022 Wild Life (Protection) Amendment Act Gazette Schedule numbers for chital, sambar, hog deer, barking deer, nilgai, and wild boar.',
      hi: 'चीतल, सांभर, पाड़ा, काकड़, नीलगाय और जंगली सुअर के लिए 2022 संशोधन अधिनियम के बाद की सटीक राजपत्र अनुसूची संख्याएँ।',
    },
    {
      en: 'Complete current inventory of bird species in the Exotic Aviary and native species in the digital butterfly zone.',
      hi: 'एग्ज़ोटिक एवियरी की संपूर्ण वर्तमान पक्षी सूची और बटरफ्लाई ज़ोन की देशी प्रजातियाँ।',
    },
    {
      en: 'Official reptile inventory (if any reptile exhibits are added or confirmed by Bihar Forest Department).',
      hi: 'सरीसृप प्रजातियों की आधिकारिक सूची (यदि भविष्य में कोई प्रदर्शनी जोड़ी या पुष्ट की जाए)।',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <header className="max-w-2xl">
        <p className="text-xs sm:text-sm font-medium tracking-wide text-[#173D32]">
          {t(UI_COPY.aboutPage.eyebrow, lang)}
        </p>
        <h1 className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#102B25]">
          {t(UI_COPY.aboutPage.title, lang)}
        </h1>
      </header>

      {/* Independent Project Disclaimer */}
      <section className="rounded-2xl bg-[#EFEBE0] border border-[#E0D6C0] p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2.5 text-[#102B25] font-semibold">
          <ShieldAlert className="w-5 h-5 text-[#9A3412] shrink-0" aria-hidden="true" />
          <h2 className="font-editorial text-2xl">{t(UI_COPY.aboutPage.disclaimerTitle, lang)}</h2>
        </div>
        <p className="text-sm sm:text-base leading-relaxed text-[#252B27]/85">
          {t(UI_COPY.aboutPage.disclaimerBody, lang)}
        </p>
      </section>

      {/* Offline & PWA Section */}
      <section className="space-y-4 pb-8 border-b border-[#E7DFCE]">
        <div className="flex items-center gap-2.5 text-[#102B25]">
          <WifiOff className="w-5 h-5 text-[#173D32]" aria-hidden="true" />
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
            {lang === 'en' ? 'Offline-First Design' : 'ऑफ़लाइन-प्रथम डिज़ाइन'}
          </h2>
        </div>
        <p className="text-sm sm:text-base leading-relaxed text-[#252B27]/85 max-w-prose">
          {lang === 'en'
            ? 'Mobile reception inside the wooded Rajgir valley can fluctuate. After your first successful load while connected, the service worker caches the app shell, bilingual wildlife text, zone guides, conservation chapters, quiz questions, and wildlife images on your device. Your Digital Safari Passport is saved locally via IndexedDB without creating any account.'
            : 'राजगीर की पहाड़ियों व जंगल में मोबाइल नेटवर्क कमजोर हो सकता है। पहली बार इंटरनेट से खुलने के बाद यह ऐप सभी मुख्य विवरण, हिंदी व अंग्रेज़ी पाठ, प्रश्नोत्तरी और छवियों को आपके डिवाइस में सहेज लेता है। आपका डिजिटल पासपोर्ट बिना किसी खाते के IndexedDB में सुरक्षित रहता है।'}
        </p>
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <PWAInstallButton variant="solid" />
          <button
            type="button"
            onClick={reopenOnboarding}
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#102B25]/25 text-sm font-medium text-[#102B25] hover:bg-[#E7DFCE]/70 transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'View Welcome Guide' : 'स्वागत परिचय देखें'}
          </button>
        </div>
      </section>

      {/* Rajgir Zoo Safari vs Nature Safari */}
      <section className="space-y-3 pb-8 border-b border-[#E7DFCE]">
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#102B25]">
          {lang === 'en'
            ? 'Zoo Safari vs. Nature Safari'
            : 'ज़ू सफ़ारी बनाम नेचर सफ़ारी'}
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-[#252B27]/85 max-w-prose">
          {lang === 'en'
            ? 'Visitors often confuse the two separate Rajgir attractions managed on the same portal. Rajgir Zoo Safari houses the five enclosed vehicle wildlife safaris (Herbivore, Bear, Leopard, Tiger, Lion) and the Exotic Aviary. Rajgir Nature Safari is a distinct nearby adventure park featuring the Glass Bridge, zip-line, and sky biking. This guide focuses strictly on Rajgir Zoo Safari.'
            : 'पर्यटक अक्सर दो अलग स्थानों में भ्रमित हो जाते हैं। राजगीर ज़ू सफ़ारी में पाँच वाहन वन्यजीव ज़ोन (शाकाहारी, भालू, तेंदुआ, बाघ, सिंह) और एग्ज़ोटिक एवियरी शामिल हैं। वहीं राजगीर नेचर सफ़ारी एक अलग एडवेंचर स्थल है जहाँ ग्लास ब्रिज, ज़िप-लाइन और स्काई बाइकिंग स्थित हैं।'}
        </p>
      </section>

      {/* Verification Ledger */}
      <section className="space-y-4">
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#102B25]">
          {lang === 'en'
            ? 'Data Requiring Official Verification'
            : 'आधिकारिक सत्यापन हेतु लंबित जानकारी'}
        </h2>
        <p className="text-sm text-[#252B27]/75 max-w-prose">
          {lang === 'en'
            ? 'To maintain scientific integrity, this guide avoids inventing unverified animal records or institutional claims. The following areas should be confirmed against official Bihar Forest Department and Central Zoo Authority documents:'
            : 'वैज्ञानिक ईमानदारी बनाए रखने के लिए इस गाइड में कोई काल्पनिक डेटा नहीं जोड़ा गया है। निम्न जानकारी की पुष्टि बिहार वन विभाग व केंद्रीय चिड़ियाघर प्राधिकरण के आधिकारिक दस्तावेज़ों से की जानी चाहिए:'}
        </p>
        <ul className="divide-y divide-[#E7DFCE] border-y border-[#E7DFCE]">
          {pendingItems.map((item, idx) => (
            <li key={idx} className="py-3.5 text-sm leading-relaxed text-[#252B27]/85 flex gap-3">
              <span className="font-editorial font-semibold text-[#7A5B25] tabular-nums shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{t(item, lang)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Primary References */}
      <section className="space-y-3 pt-4">
        <h2 className="font-editorial text-xl font-semibold text-[#102B25]">
          {lang === 'en' ? 'Primary Public References' : 'प्रमुख सार्वजनिक संदर्भ'}
        </h2>
        <ul className="space-y-2 text-sm text-[#173D32]">
          <li>
            <a
              href="https://rajgirsafari.bihar.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <span>rajgirsafari.bihar.gov.in — Dept. of Environment, Forest & Climate Change, Bihar</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href="https://www.iucnredlist.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <span>iucnredlist.org — IUCN Red List of Threatened Species</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href="https://cites.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <span>cites.org — Convention on International Trade in Endangered Species</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </section>

      {/* Small Credits Section */}
      <section className="pt-6 border-t border-[#E7DFCE]">
        <h2 className="font-editorial text-lg font-semibold text-[#102B25]">
          {lang === 'en' ? 'Credits' : 'श्रेय (Credits)'}
        </h2>
        <p className="mt-1.5 text-sm text-[#252B27]/85">
          {lang === 'en'
            ? 'Developed by Priyajeet Raj'
            : 'Developed by Priyajeet Raj (प्रियाजीत राज द्वारा विकसित)'}
        </p>
      </section>
    </div>
  );
};
