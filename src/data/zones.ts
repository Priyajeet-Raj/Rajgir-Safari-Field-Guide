import {SafariZoneRecord} from '../types/safari';

const OFFICIAL_PORTAL = {
  title: 'Rajgir Zoo Safari — Official Overview',
  organization: 'Department of Environment, Forest and Climate Change, Govt. of Bihar',
  url: 'https://rajgirsafari.bihar.gov.in',
  date: 'Referenced 2025–2026',
};

export const SAFARI_ZONES: SafariZoneRecord[] = [
  {
    id: 'herbivore-safari',
    orderIndex: 1,
    zoneType: 'vehicle_safari',
    officialName: 'Herbivore Safari',
    displayNameEn: 'Herbivore Safari Zone',
    displayNameHi: 'शाकाहारी सफ़ारी ज़ोन',
    subtitleEn: 'Open grassland & mixed dry-deciduous clearing',
    subtitleHi: 'खुले घास के मैदान और मिश्रित शुष्क-पर्णपाती वन',
    descriptionEn:
      'A broad grassland and woodland landscape designed for hoofed grazers and browsers to roam in herds. Healthy herbivore populations form the ecological foundation supporting large forest predators.',
    descriptionHi:
      'खुले घास के मैदानों और जंगलों से बना यह क्षेत्र खुर वाले शाकाहारी जीवों के झुंडों के लिए तैयार किया गया है। स्वस्थ शाकाहारी आबादी जंगल के बड़े मांसाहारी जीवों के लिए पारिस्थितिक आधार बनाती है।',
    areaNote: {
      en: 'Reported as ~30 hectares on the Bihar Forest Department portal',
      hi: 'बिहार वन विभाग पोर्टल पर लगभग 30 हेक्टेयर उल्लिखित',
    },
    habitatHighlights: [
      {
        en: 'Sunlit meadow patches bordered by native Sal (Shorea robusta), bamboo, and shade trees.',
        hi: 'साल, बाँस और छायादार वृक्षों से घिरे धूप वाले घास के मैदान।',
      },
      {
        en: 'Mixed grazing niches allowing grass-eaters and leaf-browsers to share space calmly.',
        hi: 'घास चरने और पत्तियाँ खाने वाले जीवों के लिए संतुलित साझा आवास।',
      },
    ],
    observationTips: [
      {
        en: 'Scan the shaded edges of tree lines during warm hours where deer often rest.',
        hi: 'गर्म समय में पेड़ों की छाया वाले किनारों की ओर देखें, जहाँ हिरण अक्सर विश्राम करते हैं।',
      },
      {
        en: 'Watch ears and posture — raised tails or sharp alarm calls signal heightened alertness.',
        hi: 'उनके कानों और मुद्रा पर ध्यान दें — उठी हुई पूँछ या तीखी पुकार सतर्कता का संकेत होती है।',
      },
    ],
    speciesIds: [
      'chital',
      'sambar',
      'blackbuck',
      'hog-deer',
      'barking-deer',
      'wild-boar',
      'nilgai',
    ],
    image: '/src/assets/images/species_herbivore_chital_1798543499782.jpg',
    imageAlt: {
      en: 'Herd of spotted deer (chital) grazing in sunlit open Indian grassland surrounded by forest hills',
      hi: 'जंगल और पहाड़ियों से घिरे धूप वाले घास के मैदान में चरता चीतल (चित्तीदार हिरण) का झुंड',
    },
    source: OFFICIAL_PORTAL,
    verificationStatus: 'verified_official',
  },
  {
    id: 'bear-safari',
    orderIndex: 2,
    zoneType: 'vehicle_safari',
    officialName: 'Bear Safari',
    displayNameEn: 'Bear Safari Zone',
    displayNameHi: 'भालू सफ़ारी ज़ोन',
    subtitleEn: 'Shaded woodland terrain built for foraging',
    subtitleHi: 'भोजन खोजने के लिए उपयुक्त छायादार वन क्षेत्र',
    descriptionEn:
      'A densely vegetated, natural hillside enclosure tailored for Indian sloth bears. Fallen timber, earthy banks, and forest undergrowth reflect the species’ nocturnal and insect-foraging instincts.',
    descriptionHi:
      'भारतीय स्लॉथ बियर (भालू) के लिए घनी वनस्पतियों से युक्त पहाड़ी क्षेत्र। गिरे हुए पेड़, मिट्टी के टीले और झाड़ियाँ भालू की भोजन खोजने की प्राकृतिक आदतों के अनुरूप हैं।',
    areaNote: {
      en: 'Exact verified area not published here — pending official map confirmation',
      hi: 'सटीक सत्यापित क्षेत्रफल उपलब्ध नहीं — आधिकारिक मानचित्र पुष्टि लंबित',
    },
    habitatHighlights: [
      {
        en: 'Leaf-littered forest floor supporting digging and scent-based foraging.',
        hi: 'सूखी पत्तियों और मिट्टी से भरी ज़मीन जो सूँघकर व खोदकर भोजन खोजने में सहायक है।',
      },
      {
        en: 'Cool rocky alcoves and dense canopy offering refuge from midday heat.',
        hi: 'दोपहर की गर्मी से बचने के लिए ठंडी चट्टानी छाया और घनी वृक्ष-छतरी।',
      },
    ],
    observationTips: [
      {
        en: 'Keep voices soft inside the bus; sloth bears rely heavily on hearing and smell.',
        hi: 'बस के भीतर आवाज़ धीमी रखें; भालू सुनने और सूँघने की शक्ति पर बहुत निर्भर करते हैं।',
      },
      {
        en: 'Look near rotting logs and soil mounds where bears search for termites and ants.',
        hi: 'पुराने लट्ठों और मिट्टी के ढेरों के पास देखें जहाँ भालू दीमक व चींटियाँ खोजते हैं।',
      },
    ],
    speciesIds: ['sloth-bear'],
    image: '/src/assets/images/species_sloth_bear_1798543499561.jpg',
    imageAlt: {
      en: 'Indian sloth bear foraging along a mossy wooded forest clearing',
      hi: 'काई लगे जंगल के मार्ग पर भोजन खोजता भारतीय स्लॉथ बियर',
    },
    source: OFFICIAL_PORTAL,
    verificationStatus: 'verified_official',
  },
  {
    id: 'leopard-safari',
    orderIndex: 3,
    zoneType: 'vehicle_safari',
    officialName: 'Leopard Safari',
    displayNameEn: 'Leopard Safari Zone',
    displayNameHi: 'तेंदुआ सफ़ारी ज़ोन',
    subtitleEn: 'Rocky ridges, slopes & elevated tree cover',
    subtitleHi: 'चट्टानी ढलान, टीले और ऊँचे पेड़ों की छाया',
    descriptionEn:
      'Featuring rugged rocky outcrops and elevated branches, this zone reflects the terrain favored by Indian leopards — masters of stealth, climbing, and camouflage across Indian hill forests.',
    descriptionHi:
      'ऊबड़-खाबड़ चट्टानों और ऊँची शाखाओं वाला यह क्षेत्र भारतीय तेंदुए के प्राकृतिक आवास की झलक देता है, जो पहाड़ी जंगलों में छलावरण और पेड़ चढ़ने में निपुण होता है।',
    areaNote: {
      en: 'Exact verified area not published here — pending official map confirmation',
      hi: 'सटीक सत्यापित क्षेत्रफल उपलब्ध नहीं — आधिकारिक मानचित्र पुष्टि लंबित',
    },
    habitatHighlights: [
      {
        en: 'Mossy boulders and angled slopes suited to resting vantage points.',
        hi: 'आसपास पर नज़र रखने के लिए काई लगी चट्टानें और ढलानदार टीले।',
      },
      {
        en: 'Dappled canopy shadows matching the leopard’s rosette coat pattern.',
        hi: 'तेंदुए की चित्तीदार त्वचा (रोसेट) से मेल खाती छनकर आती धूप और छाया।',
      },
    ],
    observationTips: [
      {
        en: 'Look up into sturdy horizontal tree forks as well as atop rock ledges.',
        hi: 'ज़मीन के साथ-साथ मज़बूत पेड़ों की आड़ी डालियों और चट्टानों के ऊपर भी देखें।',
      },
      {
        en: 'Their rosette coats break up body outlines amazingly well — scan slowly and patiently.',
        hi: 'उनकी त्वचा जंगल की छाया में आसानी से घुल जाती है, इसलिए धैर्यपूर्वक धीरे-धीरे देखें।',
      },
    ],
    speciesIds: ['indian-leopard'],
    image: '/src/assets/images/species_indian_leopard_1798543499225.jpg',
    imageAlt: {
      en: 'Indian leopard resting alertly atop a mossy rocky outcrop in hillside forest',
      hi: 'पहाड़ी जंगल में काई लगी चट्टान पर सतर्क विश्राम करता भारतीय तेंदुआ',
    },
    source: OFFICIAL_PORTAL,
    verificationStatus: 'verified_official',
  },
  {
    id: 'tiger-safari',
    orderIndex: 4,
    zoneType: 'vehicle_safari',
    officialName: 'Tiger Safari',
    displayNameEn: 'Tiger Safari Zone',
    displayNameHi: 'बाघ सफ़ारी ज़ोन',
    subtitleEn: 'Sal forest trails, tall grass & quiet shade',
    subtitleHi: 'साल वन पगडंडियाँ, ऊँची घास और शांत छाया',
    descriptionEn:
      'Designed around dense brushwood, dappled Sal forest cover, and open trails reminiscent of the Royal Bengal tiger’s natural habitats across central and eastern India.',
    descriptionHi:
      'घनी झाड़ियों, साल के पेड़ों और खुली पगडंडियों से बना यह ज़ोन मध्य और पूर्वी भारत में रॉयल बंगाल टाइगर के प्राकृतिक आवास का स्वरूप प्रस्तुत करता है।',
    areaNote: {
      en: 'Exact verified area not published here — pending official map confirmation',
      hi: 'सटीक सत्यापित क्षेत्रफल उपलब्ध नहीं — आधिकारिक मानचित्र पुष्टि लंबित',
    },
    habitatHighlights: [
      {
        en: 'Alternating woodland corridors and tall grass patches for natural movement and cover.',
        hi: 'प्राकृतिक विचरण और आड़ के लिए जंगलों की पगडंडियों और ऊँची घास का संतुलन।',
      },
      {
        en: 'Shaded pools and resting cover to help tigers stay cool during Bihar summers.',
        hi: 'गर्मियों में ठंडक बनाए रखने के लिए छायादार विश्राम स्थल और जलाशय।',
      },
    ],
    observationTips: [
      {
        en: 'Tigers often rest deeply during hot afternoons; early morning or cooler hours bring higher activity.',
        hi: 'बाघ अक्सर तेज़ दोपहर में गहरी नींद लेते हैं; सुबह के ठंडे समय में अधिक सक्रियता दिखती है।',
      },
      {
        en: 'No two Bengal tigers share identical stripes — observe the unique pattern across shoulders and flanks.',
        hi: 'किन्हीं भी दो बाघों की धारियाँ एक जैसी नहीं होतीं — उनके कंधों व बगल के पैटर्न को ध्यान से देखें।',
      },
    ],
    speciesIds: ['bengal-tiger'],
    image: '/src/assets/images/species_bengal_tiger_1798543498839.jpg',
    imageAlt: {
      en: 'Royal Bengal tiger walking calmly along a sunlit Sal forest trail in India',
      hi: 'भारत के साल जंगल की धूप भरी पगडंडी पर शांत चलता रॉयल बंगाल टाइगर',
    },
    source: OFFICIAL_PORTAL,
    verificationStatus: 'verified_official',
  },
  {
    id: 'lion-safari',
    orderIndex: 5,
    zoneType: 'vehicle_safari',
    officialName: 'Lion Safari',
    displayNameEn: 'Lion Safari Zone',
    displayNameHi: 'सिंह सफ़ारी ज़ोन',
    subtitleEn: 'Open dry-deciduous woodland for social prides',
    subtitleHi: 'सिंहों के समूह (प्राइड) के लिए खुला शुष्क-पर्णपाती वन',
    descriptionEn:
      'A spacious drive-through woodland habitat dedicated to the endangered Asiatic lion — a subspecies found naturally in the wild only in Gujarat’s Gir forest landscape.',
    descriptionHi:
      'संकटग्रस्त एशियाई सिंहों के लिए बनाया गया खुला वन क्षेत्र। प्राकृतिक रूप से जंगल में एशियाई सिंह अब केवल गुजरात के गिर वन क्षेत्र में ही पाए जाते हैं।',
    areaNote: {
      en: 'Reported as ~20 hectares on the Bihar Forest Department portal',
      hi: 'बिहार वन विभाग पोर्टल पर लगभग 20 हेक्टेयर उल्लिखित',
    },
    habitatHighlights: [
      {
        en: 'Broad sunlit clearings resembling dry deciduous scrub and savanna edges of Gir.',
        hi: 'गिर के शुष्क पर्णपाती और खुले घास के किनारों से मिलता-जुलता वातावरण।',
      },
      {
        en: 'Shaded tree stands supporting daytime group resting characteristic of lions.',
        hi: 'दिन में समूह के साथ आराम करने के लिए छायादार वृक्षों के झुरमुट।',
      },
    ],
    observationTips: [
      {
        en: 'Notice the distinctive fold of skin running along the belly — a classic trait of Asiatic lions.',
        hi: 'पेट के निचले हिस्से पर दिखने वाली लंबी त्वचा की तह एशियाई सिंह की खास पहचान है।',
      },
      {
        en: 'Asiatic males typically carry a slightly sparser, darker mane leaving the ears visible.',
        hi: 'नर एशियाई सिंह की अयाल (बाल) अपेक्षाकृत हल्की व गहरी होती है जिससे उनके कान साफ दिखते हैं।',
      },
    ],
    speciesIds: ['asiatic-lion'],
    image: '/src/assets/images/species_asiatic_lion_1798543498308.jpg',
    imageAlt: {
      en: 'Male Asiatic lion resting in tall golden grass beneath dry-deciduous Indian trees',
      hi: 'शुष्क-पर्णपाती भारतीय पेड़ों के नीचे सुनहरी घास में विश्राम करता नर एशियाई सिंह',
    },
    source: OFFICIAL_PORTAL,
    verificationStatus: 'verified_official',
  },
  {
    id: 'exotic-aviary',
    orderIndex: 6,
    zoneType: 'walk_through',
    officialName: 'Exotic Aviary',
    displayNameEn: 'Exotic Aviary (Walk-Through)',
    displayNameHi: 'एग्ज़ोटिक एवियरी (पैदल पक्षी क्षेत्र)',
    subtitleEn: 'Separate circular bird habitat & waterbird pond',
    subtitleHi: 'अलग गोलाकार पक्षी आवास और जलीय पक्षी तालाब',
    descriptionEn:
      'Distinct from the five enclosed bus safari zones, the official Rajgir Zoo Safari portal notes a separate walk-through aviary housing colourful exotic parrots and waterbird ponds. Full species inventory remains subject to periodic updates.',
    descriptionHi:
      'पाँच वाहन सफ़ारी ज़ोन से अलग, राजगीर ज़ू सफ़ारी के आधिकारिक पोर्टल पर एक पैदल पक्षी क्षेत्र (एवियरी) का उल्लेख है जहाँ रंग-बिरंगे विदेशी तोते और जलीय पक्षी देखे जा सकते हैं। संपूर्ण पक्षी सूची समय-समय पर अद्यतन हो सकती है।',
    areaNote: {
      en: 'Exact dimensions not currently verified',
      hi: 'सटीक क्षेत्रफल वर्तमान में सत्यापित नहीं है',
    },
    habitatHighlights: [
      {
        en: 'Perching canopy and elevated flight space designed for social parrots.',
        hi: 'सामाजिक तोतों के लिए ऊँचे उड़ान स्थान और डालियाँ।',
      },
      {
        en: 'Shallow landscaped waterbody supporting aquatic birds.',
        hi: 'जलीय पक्षियों के लिए शांत उथला तालाब।',
      },
    ],
    observationTips: [
      {
        en: 'Avoid flash photography and sudden shouting near flight enclosures.',
        hi: 'पक्षियों के पास फ़्लैश फ़ोटोग्राफ़ी और तेज़ शोर से बचें।',
      },
      {
        en: 'Never offer snacks or food crumbs — bird diets are carefully balanced by keepers.',
        hi: 'पक्षियों को कोई भी भोजन या स्नैक्स न दें — उनका आहार विशेषज्ञों द्वारा तय किया जाता है।',
      },
    ],
    speciesIds: ['scarlet-macaw', 'black-swan'],
    image: '/src/assets/images/species_scarlet_macaw_1798544712164.jpg',
    imageAlt: {
      en: 'Scarlet macaw perched on a mossy branch representing the walk-through Exotic Aviary',
      hi: 'पैदल एग्ज़ोटिक एवियरी का प्रतिनिधित्व करता काई लगी डाल पर बैठा स्कारलेट मकाऊ',
    },
    source: OFFICIAL_PORTAL,
    verificationStatus: 'verified_official',
  },
];

export function getZoneById(id: string): SafariZoneRecord | undefined {
  return SAFARI_ZONES.find((z) => z.id === id);
}
