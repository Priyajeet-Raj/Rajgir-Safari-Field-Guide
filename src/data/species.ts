import {SpeciesRecord} from '../types/safari';

const IUCN_REF = {
  organization: 'IUCN Red List of Threatened Species',
  url: 'https://www.iucnredlist.org',
};

const CITES_REF = {
  organization: 'CITES — Convention on International Trade in Endangered Species',
  url: 'https://cites.org',
};

const BIHAR_REF = {
  title: 'Rajgir Zoo Safari — Official Portal',
  organization: 'Department of Environment, Forest and Climate Change, Govt. of Bihar',
  url: 'https://rajgirsafari.bihar.gov.in',
  date: 'Referenced 2025–2026',
};

export const SPECIES_DATA: SpeciesRecord[] = [
  {
    id: 'asiatic-lion',
    commonNameEn: 'Asiatic Lion',
    commonNameHi: 'एशियाई सिंह',
    scientificName: 'Panthera leo leo',
    category: 'mammal',
    family: 'Felidae',
    taxonomicClassification: {
      className: {en: 'Mammalia', hi: 'स्तनधारी (Mammalia)'},
      order: {en: 'Carnivora', hi: 'मांसाहारी (Carnivora)'},
      family: {en: 'Felidae', hi: 'बिडाल कुल (Felidae)'},
      subfamilyOrGenus: {en: 'Panthera (subspecies P. l. leo)', hi: 'पैंथेरा (उपप्रजाति P. l. leo)'},
    },
    iucnStatus: 'VU',
    iucnAssessmentDate: 'Species P. leo assessed 2016 (Vulnerable); 2025 IUCN Green Status: Largely Depleted. Subspecies P. l. leo now includes populations formerly styled P. l. persica.',
    indianLegalStatus: {
      en: 'Schedule I — Wild Life (Protection) Act, 1972 (highest protection)',
      hi: 'अनुसूची I — वन्यजीव (संरक्षण) अधिनियम, 1972 (सर्वोच्च सुरक्षा)',
    },
    indianLegalVerified: true,
    citesAppendix: {
      en: 'Appendix I (Asiatic lion population)',
      hi: 'परिशिष्ट I (एशियाई सिंह आबादी)',
    },
    citesVerified: true,
    range: {
      en: 'In the wild, restricted solely to the Gir Forest and surrounding Saurashtra landscape in Gujarat, India. Historically ranged from Greece across Southwest Asia to northern India.',
      hi: 'जंगल में अब केवल भारत के गुजरात राज्य के गिर वन और आसपास के सौराष्ट्र क्षेत्र में सीमित। ऐतिहासिक रूप से यह ग्रीस से लेकर उत्तरी भारत तक पाया जाता था।',
    },
    habitat: {
      en: 'Dry deciduous teak forests, acacia scrublands, thorny savannas, and riverine corridors with reliable shade and prey.',
      hi: 'शुष्क पर्णपाती सागौन वन, कँटीली झाड़ियाँ, सवाना और छायादार नदी-किनारे के वन।',
    },
    diet: {
      en: 'Obligate carnivore. In the wild primarily preys on medium to large ungulates such as chital, sambar, nilgai, and wild boar.',
      hi: 'शुद्ध मांसाहारी। जंगल में मुख्य रूप से चीतल, सांभर, नीलगाय और जंगली सुअर का शिकार करता है।',
    },
    physicalCharacteristics: {
      en: 'Slightly smaller than African lions on average, distinguished by a characteristic longitudinal fold of skin along the belly and a comparatively sparser, darker mane on males that leaves the ears visible.',
      hi: 'औसतन अफ्रीकी सिंह से थोड़ा छोटा। इसकी सबसे बड़ी पहचान पेट के निचले हिस्से की लंबी त्वचा की तह और नर की अपेक्षाकृत हल्की व गहरी अयाल है, जिसमें कान साफ दिखते हैं।',
    },
    behaviour: {
      en: 'Uniquely social among big cats. Females typically live in related prides with cubs, while males often form smaller coalitions of two to three to defend territories. Rests up to 16–20 hours daily.',
      hi: 'बड़ी बिल्लियों में सबसे अधिक सामाजिक प्राणी। मादाएँ अक्सर अपने शावकों के साथ समूह (प्राइड) में रहती हैं और नर प्रायः छोटे गठबंधन बनाकर क्षेत्र की रक्षा करते हैं। दिन में 16–20 घंटे विश्राम करता है।',
    },
    reproduction: {
      en: 'Gestation lasts roughly 100–110 days. Litters usually comprise 2–4 cubs born with faint spots that fade as they mature.',
      hi: 'गर्भावस्था लगभग 100–110 दिन की होती है। एक बार में प्रायः 2–4 शावक जन्म लेते हैं जिनकी हल्की चित्तियाँ बड़े होने पर मिट जाती हैं।',
    },
    lifespanWild: {en: 'Typically 12–16 years (males often shorter due to territorial competition)', hi: 'प्रायः 12–16 वर्ष (क्षेत्रीय संघर्ष के कारण नर की औसत आयु कम हो सकती है)'},
    lifespanCaptivity: {en: 'Up to 18–22 years in managed care', hi: 'संरक्षित देखभाल में 18–22 वर्ष तक'},
    ecologicalRole: {
      en: 'Apex predator regulating herbivore numbers and maintaining balance across dry-deciduous grassland and woodland ecosystems.',
      hi: 'शीर्ष शिकारी के रूप में शाकाहारी जीवों की संख्या संतुलित रखता है और वन-घास के पारिस्थितिकी तंत्र को स्वस्थ बनाए रखता है।',
    },
    threats: {
      en: 'Single-site wild vulnerability (disease outbreaks such as canine distemper), habitat fragmentation, linear infrastructure (roads/railways), and human-wildlife conflict outside protected boundaries.',
      hi: 'एक ही वन क्षेत्र में सीमित होने का खतरा (जैसे कैनाइन डिस्टेंपर रोग), आवास का सिमटना, सड़क/रेल दुर्घटनाएँ और वन सीमा के बाहर मानव-वन्यजीव संघर्ष।',
    },
    conservation: {
      en: 'Intensive protection by the Gujarat Forest Department, Project Lion initiatives, community coexistence programs, and conservation breeding across accredited zoos in India.',
      hi: 'गुजरात वन विभाग द्वारा सघन सुरक्षा, प्रोजेक्ट लायन पहल, समुदाय सहयोग कार्यक्रम और भारत के मान्यता प्राप्त चिड़ियाघरों में संरक्षण प्रजनन।',
    },
    interestingFacts: [
      {
        en: 'An Asiatic lion’s roar can be heard several kilometres away across open terrain on quiet mornings.',
        hi: 'शांत सुबह में एशियाई सिंह की दहाड़ कई किलोमीटर दूर तक सुनी जा सकती है।',
      },
      {
        en: 'The iconic four-lion capital of Ashoka, India’s national emblem, reflects the deep historical bond between the subcontinent and Asiatic lions.',
        hi: 'भारत का राष्ट्रीय चिह्न ‘अशोक स्तंभ’ चार सिंहों को दर्शाता है, जो इस उपमहाद्वीप के साथ एशियाई सिंह के ऐतिहासिक संबंध का प्रतीक है।',
      },
      {
        en: 'Because the entire wild population descends from a small bottleneck in the early 20th century, genetic diversity monitoring is a top scientific priority.',
        hi: '20वीं सदी की शुरुआत में संख्या बहुत कम हो जाने के कारण आनुवंशिक विविधता की निगरानी वैज्ञानिकों की सर्वोच्च प्राथमिकता है।',
      },
    ],
    shortIntro: {
      en: 'India’s iconic social big cat, famed for its distinctive belly fold and sparse dark mane.',
      hi: 'भारत की प्रतिष्ठित सामाजिक बड़ी बिल्ली, जो पेट की विशिष्ट तह और गहरी अयाल के लिए जानी जाती है।',
    },
    rajgirNote: {
      en: 'Asiatic lions are listed as the focal species of the Lion Safari Zone on the official Rajgir Zoo Safari portal. Individual animal counts, names, ages, and origins are not currently verified in this guide.',
      hi: 'राजगीर ज़ू सफ़ारी के आधिकारिक पोर्टल पर एशियाई सिंह को सिंह सफ़ारी ज़ोन की मुख्य प्रजाति के रूप में सूचीबद्ध किया गया है। व्यक्तिगत पशुओं की संख्या, नाम, आयु व मूल स्थान वर्तमान में सत्यापित नहीं हैं।',
    },
    zoneAssociation: ['lion-safari'],
    image: '/src/assets/images/species_asiatic_lion_1798543498308.jpg',
    imageAlt: {
      en: 'Male Asiatic lion resting peacefully in tall golden grass among dry-deciduous Indian trees',
      hi: 'शुष्क-पर्णपाती भारतीय पेड़ों के बीच सुनहरी घास में विश्राम करता नर एशियाई सिंह',
    },
    sources: [
      BIHAR_REF,
      {...IUCN_REF, title: 'Panthera leo Red List Assessment', date: '2016'},
      {...CITES_REF, title: 'Appendices I, II and III — Panthera leo persica/leo'},
    ],
    verificationStatus: 'verified_official',
    featured: true,
  },
  {
    id: 'bengal-tiger',
    commonNameEn: 'Royal Bengal Tiger',
    commonNameHi: 'रॉयल बंगाल टाइगर (बाघ)',
    scientificName: 'Panthera tigris tigris',
    category: 'mammal',
    family: 'Felidae',
    taxonomicClassification: {
      className: {en: 'Mammalia', hi: 'स्तनधारी (Mammalia)'},
      order: {en: 'Carnivora', hi: 'मांसाहारी (Carnivora)'},
      family: {en: 'Felidae', hi: 'बिडाल कुल (Felidae)'},
      subfamilyOrGenus: {en: 'Panthera (subspecies P. t. tigris)', hi: 'पैंथेरा (उपप्रजाति P. t. tigris)'},
    },
    iucnStatus: 'EN',
    iucnAssessmentDate: 'Assessed 2021, published 2022 (Endangered)',
    indianLegalStatus: {
      en: 'Schedule I — Wild Life (Protection) Act, 1972 (highest protection)',
      hi: 'अनुसूची I — वन्यजीव (संरक्षण) अधिनियम, 1972 (सर्वोच्च सुरक्षा)',
    },
    indianLegalVerified: true,
    citesAppendix: {
      en: 'Appendix I',
      hi: 'परिशिष्ट I',
    },
    citesVerified: true,
    range: {
      en: 'India hosts the largest wild tiger population globally, spanning grasslands, mangroves (Sundarbans), Himalayan foothills, and dry-deciduous forests. Smaller populations occur in Nepal, Bhutan, and Bangladesh.',
      hi: 'विश्व की सबसे बड़ी जंगली बाघ आबादी भारत में है, जो घास के मैदानों, सुंदरबन मैंग्रोव, हिमालयी तलहटी और शुष्क-पर्णपाती वनों में फैली है। नेपाल, भूटान व बांग्लादेश में भी सीमित आबादी मिलती है।',
    },
    habitat: {
      en: 'Highly adaptable forests with dense cover, perennial water, and abundant large prey — from moist Sal woodlands to riverine grasslands and swamps.',
      hi: 'घनी आड़, बारहमासी जल स्रोत और पर्याप्त शिकार वाले वन — नम साल वनों से लेकर घास के मैदानों और दलदली क्षेत्रों तक।',
    },
    diet: {
      en: 'Obligate apex carnivore. Relies on stealth stalking and short bursts of speed to hunt sambar, chital, wild boar, and gaur.',
      hi: 'शीर्ष मांसाहारी। घात लगाकर शिकार करता है — मुख्य आहार सांभर, चीतल, जंगली सुअर और गौर हैं।',
    },
    physicalCharacteristics: {
      en: 'The largest living felid on Earth alongside the Amur tiger. Orange-amber coat patterned with unique vertical black stripes that extend to the skin underneath.',
      hi: 'विश्व की सबसे बड़ी जीवित बड़ी बिल्लियों में से एक। नारंगी-सुनहरी त्वचा पर विशिष्ट काली धारियाँ होती हैं जो त्वचा की सतह तक मौजूद होती हैं।',
    },
    behaviour: {
      en: 'Predominantly solitary and territorial. Marks range with scent glands and claw scrapes on tree trunks. Unlike many domestic cats, tigers swim strongly and frequently cool off in water.',
      hi: 'मुख्यतः एकांतप्रिय और क्षेत्रीय प्राणी। गंध और पेड़ों पर पंजों के निशान से अपना क्षेत्र चिह्नित करता है। बाघ कुशल तैराक होते हैं और गर्मी में पानी में रहना पसंद करते हैं।',
    },
    reproduction: {
      en: 'Gestation lasts about 95–110 days. Cubs (typically 2–4) remain with their mother for roughly 18–24 months while learning hunting skills.',
      hi: 'गर्भावस्था लगभग 95–110 दिन की होती है। 2–4 शावक लगभग 18–24 महीने तक माँ के साथ रहकर शिकार के कौशल सीखते हैं।',
    },
    lifespanWild: {en: 'Typically 10–14 years', hi: 'प्रायः 10–14 वर्ष'},
    lifespanCaptivity: {en: 'Up to 16–20 years in managed care', hi: 'संरक्षित देखभाल में 16–20 वर्ष तक'},
    ecologicalRole: {
      en: 'Umbrella and keystone species. Protecting forests large enough for tigers automatically safeguards watersheds, native trees, and hundreds of smaller species.',
      hi: 'छत्र (अम्ब्रेला) और प्रमुख प्रजाति। बाघ के लिए बड़े जंगल बचाने से जल स्रोत, वृक्ष और सैकड़ों अन्य प्रजातियाँ स्वतः सुरक्षित हो जाती हैं।',
    },
    threats: {
      en: 'Habitat loss and broken wildlife corridors, poaching for illegal wildlife trade, depletion of prey species, and retaliatory conflict near forest edges.',
      hi: 'आवास की हानि और वन गलियारों का टूटना, अवैध शिकार व व्यापार, शिकार प्रजातियों की कमी तथा मानव-वन्यजीव संघर्ष।',
    },
    conservation: {
      en: 'Project Tiger (launched in 1973), India’s nationwide network of Tiger Reserves managed by the NTCA, strict anti-poaching patrols, and regular camera-trap population monitoring.',
      hi: '1973 में शुरू किया गया प्रोजेक्ट टाइगर, राष्ट्रीय बाघ संरक्षण प्राधिकरण (NTCA) के अधीन टाइगर रिज़र्व नेटवर्क, कड़ी गश्त और कैमरा-ट्रैप निगरानी।',
    },
    interestingFacts: [
      {
        en: 'Tiger stripe patterns are as unique as human fingerprints — biologists use them to identify individuals from camera-trap photos.',
        hi: 'बाघ की धारियाँ मनुष्य के उंगलियों के निशान की तरह अद्वितीय होती हैं — वैज्ञानिक इनकी मदद से प्रत्येक बाघ की पहचान करते हैं।',
      },
      {
        en: 'White eye-like spots behind a tiger’s ears (ocelli) help cubs follow their mother through tall grass and may deter ambush from behind.',
        hi: 'बाघ के कान के पीछे स्थित सफेद धब्बे शावकों को घनी घास में माँ के पीछे चलने में मदद करते हैं।',
      },
      {
        en: 'Bihar’s own Valmiki Tiger Reserve in West Champaran is an important wild tiger landscape in the state.',
        hi: 'बिहार के पश्चिमी चंपारण में स्थित वाल्मीकि टाइगर रिज़र्व राज्य में जंगली बाघों का एक महत्वपूर्ण प्राकृतिक आवास है।',
      },
    ],
    shortIntro: {
      en: 'India’s national animal — an endangered apex predator whose stripes are unique like fingerprints.',
      hi: 'भारत का राष्ट्रीय पशु — एक संकटग्रस्त शीर्ष शिकारी जिसकी धारियाँ उंगलियों के निशान की तरह अद्वितीय होती हैं।',
    },
    rajgirNote: {
      en: 'Royal Bengal tigers are verified as the focal species of the Tiger Safari Zone on the official Rajgir Zoo Safari portal. Individual counts and animal histories are not verified in this guide.',
      hi: 'राजगीर ज़ू सफ़ारी के आधिकारिक पोर्टल पर रॉयल बंगाल टाइगर को बाघ सफ़ारी ज़ोन की मुख्य प्रजाति के रूप में दर्ज किया गया है। व्यक्तिगत संख्या व इतिहास यहाँ सत्यापित नहीं हैं।',
    },
    zoneAssociation: ['tiger-safari'],
    image: '/src/assets/images/species_bengal_tiger_1798543498839.jpg',
    imageAlt: {
      en: 'Royal Bengal tiger walking calmly along a dappled Sal forest trail',
      hi: 'साल के जंगल की धूप-छांव वाली पगडंडी पर चलता रॉयल बंगाल टाइगर',
    },
    sources: [
      BIHAR_REF,
      {...IUCN_REF, title: 'Panthera tigris Red List Assessment', date: '2022 (assessed 2021)'},
      {...CITES_REF, title: 'Appendix I Listing — Panthera tigris'},
    ],
    verificationStatus: 'verified_official',
    featured: true,
  },
  {
    id: 'indian-leopard',
    commonNameEn: 'Indian Leopard',
    commonNameHi: 'भारतीय तेंदुआ',
    scientificName: 'Panthera pardus fusca',
    category: 'mammal',
    family: 'Felidae',
    taxonomicClassification: {
      className: {en: 'Mammalia', hi: 'स्तनधारी (Mammalia)'},
      order: {en: 'Carnivora', hi: 'मांसाहारी (Carnivora)'},
      family: {en: 'Felidae', hi: 'बिडाल कुल (Felidae)'},
      subfamilyOrGenus: {en: 'Panthera (subspecies P. p. fusca)', hi: 'पैंथेरा (उपप्रजाति P. p. fusca)'},
    },
    iucnStatus: 'VU',
    iucnAssessmentDate: 'Species P. pardus assessed 2019, published 2020 (Vulnerable)',
    indianLegalStatus: {
      en: 'Schedule I — Wild Life (Protection) Act, 1972 (highest protection)',
      hi: 'अनुसूची I — वन्यजीव (संरक्षण) अधिनियम, 1972 (सर्वोच्च सुरक्षा)',
    },
    indianLegalVerified: true,
    citesAppendix: {
      en: 'Appendix I',
      hi: 'परिशिष्ट I',
    },
    citesVerified: true,
    range: {
      en: 'Widely distributed across the Indian subcontinent, including dry-deciduous hill forests, scrublands, foothills, and human-adjacent mosaic landscapes.',
      hi: 'भारतीय उपमहाद्वीप में व्यापक रूप से फैला है — शुष्क-पर्णपाती पहाड़ी वनों, झाड़ियों और तलहटी के जंगलों में पाया जाता है।',
    },
    habitat: {
      en: 'Exceptionally adaptable: thrives in rocky outcrops, mixed forests, bamboo thickets, and dry savanna hills.',
      hi: 'अत्यंत अनुकूलनशील: चट्टानी टीलों, मिश्रित वनों, बाँस की झुरमुटों और शुष्क पहाड़ियों में रहता है।',
    },
    diet: {
      en: 'Broad carnivore diet including chital, barking deer, langurs, peafowl, wild boar piglets, and smaller mammals.',
      hi: 'मांसाहारी। चीतल, काकड़ (बार्किंग डियर), लंगूर, मोर और छोटे स्तनधारियों का शिकार करता है।',
    },
    physicalCharacteristics: {
      en: 'Muscular, agile build with pale tawny coat covered in dark rosette spots. Stronger shoulder and neck muscles relative to body size enable vertical climbing while carrying prey.',
      hi: 'गठीला व फुर्तीला शरीर और सुनहरी-भूरी त्वचा पर गहरे गुलाबनुमा धब्बे (रोसेट)। मज़बूत कंधे इसे शिकार सहित पेड़ पर चढ़ने की क्षमता देते हैं।',
    },
    behaviour: {
      en: 'Solitary, largely nocturnal and crepuscular. Often caches kills high on sturdy branches to keep them safe from larger carnivores and scavengers.',
      hi: 'एकांतप्रिय और मुख्यतः रात्रिचर। अन्य बड़े शिकारियों से सुरक्षित रखने के लिए अक्सर अपना शिकार ऊँची डालियों पर ले जाकर रख देता है।',
    },
    reproduction: {
      en: 'Gestation lasts 90–105 days. Typically 2–3 cubs stay hidden in rocky dens or thickets for the first weeks of life.',
      hi: 'गर्भावस्था 90–105 दिन की होती है। 2–3 शावक शुरुआती हफ़्तों में चट्टानी गुफाओं या घनी झाड़ियों में छिपे रहते हैं।',
    },
    lifespanWild: {en: 'Typically 10–12 years', hi: 'प्रायः 10–12 वर्ष'},
    lifespanCaptivity: {en: 'Up to 18–21 years in managed care', hi: 'संरक्षित देखभाल में 18–21 वर्ष तक'},
    ecologicalRole: {
      en: 'Key medium-to-large predator regulating deer, primate, and small carnivore numbers — even in hill forests without tigers.',
      hi: 'जहाँ बाघ नहीं होते वहाँ भी यह हिरणों, बंदरों और छोटे जीवों की संख्या संतुलित रखने वाला प्रमुख शिकारी है।',
    },
    threats: {
      en: 'Habitat conversion, roadkill along highways cutting through hill forests, poaching, and human-leopard conflict near agricultural edges.',
      hi: 'आवास परिवर्तन, पहाड़ी जंगलों से गुज़रते राजमार्गों पर सड़क दुर्घटनाएँ, अवैध शिकार और कृषि क्षेत्रों के निकट मानव-तेंदुआ संघर्ष।',
    },
    conservation: {
      en: 'National Status of Leopards assessments by the Wildlife Institute of India, conflict-response teams, community awareness, and wildlife overpass mitigation.',
      hi: 'भारतीय वन्यजीव संस्थान द्वारा राष्ट्रीय तेंदुआ गणना, संघर्ष-प्रबंधन दल, जन-जागरूकता और वन्यजीव गलियारा संरक्षण।',
    },
    interestingFacts: [
      {
        en: 'Unlike tigers or lions, leopards regularly rest vertically draped over thick tree branches with legs hanging down.',
        hi: 'बाघ और सिंह के विपरीत तेंदुए अक्सर पेड़ों की मोटी डालियों पर पैर लटकाकर आराम करते हैं।',
      },
      {
        en: 'A leopard’s distinctive rasping vocalisation sounds strikingly similar to someone sawing wood.',
        hi: 'तेंदुए की खास आवाज़ सुनने में बिल्कुल लकड़ी पर आरी चलाने जैसी लगती है।',
      },
    ],
    shortIntro: {
      en: 'A stealthy hill-forest climber celebrated for its camouflage rosettes and extraordinary agility.',
      hi: 'अपनी अद्भुत फुर्ती और छलावरण धब्बों (रोसेट) के लिए प्रसिद्ध पहाड़ी जंगल का कुशल शिकारी।',
    },
    rajgirNote: {
      en: 'Indian leopards are verified as the focal species of the Leopard Safari Zone on the official Rajgir Zoo Safari portal. Individual details are not currently verified.',
      hi: 'राजगीर ज़ू सफ़ारी के आधिकारिक पोर्टल पर भारतीय तेंदुए को तेंदुआ सफ़ारी ज़ोन की मुख्य प्रजाति के रूप में दर्ज किया गया है। व्यक्तिगत विवरण वर्तमान में सत्यापित नहीं हैं।',
    },
    zoneAssociation: ['leopard-safari'],
    image: '/src/assets/images/species_indian_leopard_1798543499225.jpg',
    imageAlt: {
      en: 'Indian leopard resting alertly atop a mossy rocky ledge in dry forest',
      hi: 'शुष्क जंगल में काई लगी चट्टान पर सतर्क बैठा भारतीय तेंदुआ',
    },
    sources: [
      BIHAR_REF,
      {...IUCN_REF, title: 'Panthera pardus Red List Assessment', date: '2020 (assessed 2019)'},
      {...CITES_REF, title: 'Appendix I Listing — Panthera pardus'},
    ],
    verificationStatus: 'verified_official',
    featured: true,
  },
  {
    id: 'sloth-bear',
    commonNameEn: 'Sloth Bear',
    commonNameHi: 'स्लॉथ बियर (भारतीय भालू)',
    scientificName: 'Melursus ursinus',
    category: 'mammal',
    family: 'Ursidae',
    taxonomicClassification: {
      className: {en: 'Mammalia', hi: 'स्तनधारी (Mammalia)'},
      order: {en: 'Carnivora', hi: 'मांसाहारी (Carnivora)'},
      family: {en: 'Ursidae', hi: 'भालू कुल (Ursidae)'},
      subfamilyOrGenus: {en: 'Melursus ursinus', hi: 'मेलर्सस अर्सिनस'},
    },
    iucnStatus: 'VU',
    iucnAssessmentDate: 'Assessed 2016, published 2016 (Vulnerable)',
    indianLegalStatus: {
      en: 'Schedule I — Wild Life (Protection) Act, 1972 (highest protection)',
      hi: 'अनुसूची I — वन्यजीव (संरक्षण) अधिनियम, 1972 (सर्वोच्च सुरक्षा)',
    },
    indianLegalVerified: true,
    citesAppendix: {
      en: 'Appendix I',
      hi: 'परिशिष्ट I',
    },
    citesVerified: true,
    range: {
      en: 'Endemic to the Indian subcontinent — primarily found across forested tracts of India, with smaller populations in Sri Lanka and Nepal’s Terai.',
      hi: 'भारतीय उपमहाद्वीप की मूल प्रजाति — मुख्यतः भारत के वनों में तथा श्रीलंका व नेपाल की तराई के कुछ हिस्सों में पाई जाती है।',
    },
    habitat: {
      en: 'Dry and moist deciduous forests, rocky outcrops with natural caverns, tall grasslands, and scrub forests rich in termite mounds and fruiting trees.',
      hi: 'शुष्क व नम पर्णपाती वन, प्राकृतिक गुफाओं वाली चट्टानी पहाड़ियाँ, दीमक के टीलों और फलदार वृक्षों से भरपूर जंगल।',
    },
    diet: {
      en: 'Specialised myrmecophage & omnivore: termites, ants, wild honey, and seasonal forest fruits such as mahua, jamun, and ber.',
      hi: 'कीटभक्षी व सर्वाहारी: मुख्य रूप से दीमक, चींटियाँ, जंगली शहद और मौसमी फल जैसे महुआ, जामुन व बेर खाता है।',
    },
    physicalCharacteristics: {
      en: 'Shaggy black coat with a pale dusty muzzle, long curved non-retractile claws for tearing open termite mounds, and often a white V- or Y-shaped crest on the chest.',
      hi: 'घने काले बाल, हल्का भूरा थूथन, दीमक के टीले खोदने के लिए लंबे मुड़े हुए पंजे और छाती पर अक्सर सफेद V या Y आकार का निशान।',
    },
    behaviour: {
      en: 'Mostly nocturnal or crepuscular. Sloth bear mothers are famous for carrying their cubs piggyback on their shaggy shoulders for months to protect them from predators.',
      hi: 'अधिकतर रात्रिचर। मादा स्लॉथ बियर शिकारियों से सुरक्षा के लिए महीनों तक अपने शावकों को अपनी पीठ पर बैठाकर घूमती है।',
    },
    reproduction: {
      en: 'Gestation is roughly 6–7 months (delayed implantation may occur). Typically 1–2 cubs stay closely bonded with the mother for 2–3 years.',
      hi: 'गर्भावस्था लगभग 6–7 महीने की होती है। प्रायः 1–2 शावक लगभग 2–3 वर्ष तक माँ के साथ रहते हैं।',
    },
    lifespanWild: {en: 'Estimated 15–20 years', hi: 'अनुमानित 15–20 वर्ष'},
    lifespanCaptivity: {en: 'Up to 25–30 years in managed care', hi: 'संरक्षित देखभाल में 25–30 वर्ष तक'},
    ecologicalRole: {
      en: 'Crucial seed disperser for native fruit trees (like mahua and jamun) and natural regulator of termite and ant populations across dry forests.',
      hi: 'महुआ व जामुन जैसे देशी पेड़ों के बीज फैलाने और जंगलों में दीमक व चींटियों की संख्या संतुलित रखने में महत्वपूर्ण भूमिका निभाता है।',
    },
    threats: {
      en: 'Habitat fragmentation, loss of fruiting trees, poaching for body parts, historical exploitation as "dancing bears" (now banned in India), and surprise encounters causing conflict.',
      hi: 'आवास का टूटना, फलदार वृक्षों में कमी, अवैध शिकार, और वन सीमाओं पर अचानक सामना होने से मानव-भालू संघर्ष।',
    },
    conservation: {
      en: 'Strict enforcement ending the dancing-bear trade in India, protected sanctuary networks, habitat corridor restoration, and community safety education.',
      hi: 'भारत में नाचने वाले भालू की प्रथा पर पूर्ण प्रतिबंध, संरक्षित अभयारण्य नेटवर्क, वन गलियारा बहाली और सामुदायिक सुरक्षा जागरूकता।',
    },
    interestingFacts: [
      {
        en: 'Sloth bears lack front upper incisors and have flexible lips — turning their mouth into a natural vacuum to suck termites out of mounds noisily.',
        hi: 'स्लॉथ बियर के ऊपरी सामने के दाँत नहीं होते — वे अपने लचीले होंठों से वैक्यूम की तरह दीमक को आवाज़ करते हुए खींचकर खा लेते हैं।',
      },
      {
        en: 'Early European naturalists mistakenly named it the "sloth" bear because its long claws and missing front teeth reminded them of South American sloths.',
        hi: 'शुरुआती यूरोपीय प्रकृतिवादियों ने इसके लंबे पंजों और आगे के दाँत न होने के कारण इसे गलती से "स्लॉथ" भालू नाम दे दिया था।',
      },
    ],
    shortIntro: {
      en: 'A shaggy termite-foraging bear uniquely adapted to India’s dry-deciduous hills.',
      hi: 'घने बालों वाला अनोखा भारतीय भालू जो दीमक व फलों की तलाश के लिए जाना जाता है।',
    },
    rajgirNote: {
      en: 'Sloth bears are verified as the focal species of the Bear Safari Zone on the official Rajgir Zoo Safari portal. Individual animal histories are not currently verified.',
      hi: 'राजगीर ज़ू सफ़ारी के आधिकारिक पोर्टल पर स्लॉथ बियर को भालू सफ़ारी ज़ोन की मुख्य प्रजाति के रूप में दर्ज किया गया है। व्यक्तिगत विवरण वर्तमान में सत्यापित नहीं हैं।',
    },
    zoneAssociation: ['bear-safari'],
    image: '/src/assets/images/species_sloth_bear_1798543499561.jpg',
    imageAlt: {
      en: 'Indian sloth bear foraging near mossy logs in a shadowed forest clearing',
      hi: 'छायादार जंगल में काई लगे लट्ठों के पास भोजन खोजता भारतीय स्लॉथ बियर',
    },
    sources: [
      BIHAR_REF,
      {...IUCN_REF, title: 'Melursus ursinus Red List Assessment', date: '2016'},
      {...CITES_REF, title: 'Appendix I Listing — Melursus ursinus'},
    ],
    verificationStatus: 'verified_official',
    featured: true,
  },
  {
    id: 'chital',
    commonNameEn: 'Chital (Spotted Deer)',
    commonNameHi: 'चीतल (चित्तीदार हिरण)',
    scientificName: 'Axis axis',
    category: 'mammal',
    family: 'Cervidae',
    taxonomicClassification: {
      className: {en: 'Mammalia', hi: 'स्तनधारी (Mammalia)'},
      order: {en: 'Artiodactyla', hi: 'सम-खुरधारी (Artiodactyla)'},
      family: {en: 'Cervidae', hi: 'हरिण कुल (Cervidae)'},
      subfamilyOrGenus: {en: 'Axis axis', hi: 'एक्सिस एक्सिस'},
    },
    iucnStatus: 'LC',
    iucnAssessmentDate: 'Published 2015 (Least Concern)',
    indianLegalStatus: {
      en: 'Protected under Wild Life (Protection) Act, 1972 (exact post-2022 Schedule requires Gazette verification)',
      hi: 'वन्यजीव (संरक्षण) अधिनियम, 1972 के तहत संरक्षित (2022 संशोधन के बाद सटीक अनुसूची हेतु राजपत्र सत्यापन आवश्यक)',
    },
    indianLegalVerified: false,
    citesAppendix: {
      en: 'Not listed on CITES Appendices',
      hi: 'CITES परिशिष्टों में सूचीबद्ध नहीं',
    },
    citesVerified: true,
    range: {
      en: 'Native across India, Nepal, Bhutan, Bangladesh, and Sri Lanka.',
      hi: 'भारत, नेपाल, भूटान, बांग्लादेश और श्रीलंका की मूल प्रजाति।',
    },
    habitat: {
      en: 'Open grasslands adjacent to deciduous forests, shaded riverbeds, and woodland clearings close to water.',
      hi: 'पर्णपाती वनों से सटे खुले घास के मैदान और जल स्रोतों के पास के छायादार क्षेत्र।',
    },
    diet: {
      en: 'Herbivore: primarily fresh grasses, supplemented by fallen leaves, shoots, flowers, and fruits (especially under trees visited by langurs).',
      hi: 'शाकाहारी: मुख्य रूप से ताज़ी घास, साथ ही गिरी हुई पत्तियाँ, कोपलें, फूल और फल।',
    },
    physicalCharacteristics: {
      en: 'Bright rufous-chestnut coat dotted with white spots that remain throughout adulthood, unlike many other deer. Males grow graceful three-tined antlers shed annually.',
      hi: 'चमकीले लाल-भूरे शरीर पर सफेद चित्तियाँ जो जीवन भर बनी रहती हैं। नर के सिर पर तीन शाखाओं वाले सुंदर सींग होते हैं जो हर वर्ष झड़ते हैं।',
    },
    behaviour: {
      en: 'Highly social, forming herds from a handful to dozens of individuals. Frequently associate with Hanuman langurs to gain early warnings of approaching predators.',
      hi: 'अत्यंत सामाजिक प्राणी जो छोटे-बड़े झुंडों में रहता है। शिकारियों से समय रहते चेतावनी पाने के लिए अक्सर लंगूरों के साथ चरता है।',
    },
    reproduction: {
      en: 'Breeds year-round in India with local seasonal peaks. Gestation lasts about 210–238 days, normally producing a single fawn.',
      hi: 'भारत में वर्ष भर प्रजनन करता है। गर्भावस्था लगभग 210–238 दिन की होती है और प्रायः एक शावक जन्म लेता है।',
    },
    lifespanWild: {en: 'Typically 8–14 years', hi: 'प्रायः 8–14 वर्ष'},
    lifespanCaptivity: {en: 'Up to 18–22 years in managed care', hi: 'संरक्षित देखभाल में 18–22 वर्ष तक'},
    ecologicalRole: {
      en: 'Vital primary prey species sustaining tigers, leopards, dholes, and Asiatic lions across Indian forests.',
      hi: 'भारत के वनों में बाघ, तेंदुए और सिंह जैसे शिकारियों का सबसे प्रमुख आधार भोजन।',
    },
    threats: {
      en: 'Localized hunting, habitat loss, feral dog predation, and road collisions near reserve boundaries.',
      hi: 'स्थानीय अवैध शिकार, आवास हानि, आवारा कुत्तों से खतरा और सड़क दुर्घटनाएँ।',
    },
    conservation: {
      en: 'Well-represented inside India’s protected area network; populations monitored regularly during herbivore line-transect surveys.',
      hi: 'भारत के संरक्षित अभयारण्यों व राष्ट्रीय उद्यानों में अच्छी स्थिति में; नियमित वन्यजीव गणना से निगरानी।',
    },
    interestingFacts: [
      {
        en: 'Chital emit a high-pitched, sharp barking alarm call that alerts the entire forest when a tiger or leopard is near.',
        hi: 'बाघ या तेंदुए के पास आने पर चीतल तीखी आवाज़ में चेतावनी देता है जिससे पूरा जंगल सतर्क हो जाता है।',
      },
      {
        en: 'Their lifelong white spots mimic sunlit leaves dappled on the forest floor.',
        hi: 'इनके शरीर के सफेद धब्बे जंगल की ज़मीन पर पड़ती धूप-छांव की तरह प्राकृतिक छलावरण बनाते हैं।',
      },
    ],
    shortIntro: {
      en: 'Graceful spotted deer of India’s forest meadows and a vital sentinel for approaching predators.',
      hi: 'भारत के घास के मैदानों में रहने वाला चित्तीदार हिरण, जो जंगल का सतर्क प्रहरी भी माना जाता है।',
    },
    rajgirNote: {
      en: 'Chital (spotted deer) are documented as part of the Herbivore Safari Zone at Rajgir Zoo Safari. Current exact herd count is not published here.',
      hi: 'चीतल को राजगीर ज़ू सफ़ारी के शाकाहारी सफ़ारी ज़ोन के भाग के रूप में दर्ज किया गया है। वर्तमान सटीक संख्या यहाँ प्रकाशित नहीं है।',
    },
    zoneAssociation: ['herbivore-safari'],
    image: '/src/assets/images/species_herbivore_chital_1798543499782.jpg',
    imageAlt: {
      en: 'Herd of chital spotted deer grazing across a golden sunlit grassland in India',
      hi: 'धूप से भरे भारतीय घास के मैदान में चरता चीतल का झुंड',
    },
    sources: [
      BIHAR_REF,
      {...IUCN_REF, title: 'Axis axis Red List Assessment (Duckworth et al.)', date: '2015'},
    ],
    verificationStatus: 'verified_official',
    featured: true,
  },
  {
    id: 'sambar',
    commonNameEn: 'Sambar Deer',
    commonNameHi: 'सांभर हिरण',
    scientificName: 'Rusa unicolor',
    category: 'mammal',
    family: 'Cervidae',
    taxonomicClassification: {
      className: {en: 'Mammalia', hi: 'स्तनधारी (Mammalia)'},
      order: {en: 'Artiodactyla', hi: 'सम-खुरधारी (Artiodactyla)'},
      family: {en: 'Cervidae', hi: 'हरिण कुल (Cervidae)'},
      subfamilyOrGenus: {en: 'Rusa unicolor', hi: 'रुसा यूनिकोलर'},
    },
    iucnStatus: 'VU',
    iucnAssessmentDate: 'Assessed 2014, published 2015 (Vulnerable)',
    indianLegalStatus: {
      en: 'Protected under Wild Life (Protection) Act, 1972 (exact post-2022 Schedule requires Gazette verification)',
      hi: 'वन्यजीव (संरक्षण) अधिनियम, 1972 के तहत संरक्षित (2022 संशोधन की सटीक अनुसूची हेतु राजपत्र सत्यापन आवश्यक)',
    },
    indianLegalVerified: false,
    citesAppendix: {
      en: 'Not listed on CITES Appendices globally (regional entries noted separately)',
      hi: 'वैश्विक रूप से CITES मुख्य परिशिष्ट I/II में सूचीबद्ध नहीं',
    },
    citesVerified: true,
    range: {
      en: 'Widely distributed across South and Southeast Asia, including most forested regions of India.',
      hi: 'दक्षिण और दक्षिण-पूर्व एशिया के साथ-साथ भारत के अधिकांश वन क्षेत्रों में पाया जाता है।',
    },
    habitat: {
      en: 'Dense deciduous and evergreen hill forests, woody valleys, and shaded slopes near water.',
      hi: 'घने पर्णपाती और सदाबहार पहाड़ी वन तथा जल स्रोतों के पास की घाटियाँ।',
    },
    diet: {
      en: 'Herbivore: broad diet of grasses, leaves, bark, twigs, berries, and aquatic plants.',
      hi: 'शाकाहारी: घास, पत्तियाँ, छाल, टहनियाँ, फल और जलीय वनस्पतियाँ।',
    },
    physicalCharacteristics: {
      en: 'The largest deer native to India. Coarse dark brown coat, large rounded ears, and rugged antlers in males reaching notable length.',
      hi: 'भारत का सबसे बड़ा मूल हिरण। घने गहरे भूरे बाल, बड़े गोल कान और नर के मज़बूत लंबे सींग।',
    },
    behaviour: {
      en: 'Mostly crepuscular and nocturnal, moving quietly in small family groups or singly through dense understorey.',
      hi: 'अधिकतर भोर और शाम के समय सक्रिय, घने जंगल में छोटे समूहों या अकेले शांत चलता है।',
    },
    reproduction: {
      en: 'Gestation lasts roughly 8 months, typically producing a single unspotted fawn.',
      hi: 'गर्भावस्था लगभग 8 महीने की होती है, जिसमें प्रायः एक शावक जन्म लेता है।',
    },
    lifespanWild: {en: 'Estimated 12–16 years', hi: 'अनुमानित 12–16 वर्ष'},
    lifespanCaptivity: {en: 'Up to 20–24 years in managed care', hi: 'संरक्षित देखभाल में 20–24 वर्ष तक'},
    ecologicalRole: {
      en: 'Primary large prey species for tigers and Asiatic lions; shapes forest understorey through browsing.',
      hi: 'बाघ व एशियाई सिंह का प्रमुख बड़ा शिकार और जंगल की झाड़ियों के संतुलन में सहायक।',
    },
    threats: {
      en: 'Poaching for meat and antlers, habitat degradation, and human disturbance across forest corridors.',
      hi: 'मांस व सींगों के लिए अवैध शिकार, आवास में कमी और मानव हस्तक्षेप।',
    },
    conservation: {
      en: 'Core habitat protection across India’s tiger reserves and wildlife sanctuaries.',
      hi: 'भारत के टाइगर रिज़र्व और वन्यजीव अभयारण्यों में सुरक्षित आवास संरक्षण।',
    },
    interestingFacts: [
      {
        en: 'Sambar emit a resonant booming "dhank" alarm call when startled by a big cat.',
        hi: 'खतरे की आशंका पर सांभर एक गूँजती हुई भारी "ढंक" चेतावनी ध्वनि निकालता है।',
      },
      {
        en: 'They are comfortable swimmers and sometimes submerge up to their necks to evade predators or cool off.',
        hi: 'ये कुशल तैराक होते हैं और गर्मी से बचने या खतरे के समय पानी में गहरे उतर जाते हैं।',
      },
    ],
    shortIntro: {
      en: 'India’s largest native deer — sturdy, dark-coated, and renowned for its echoing alarm call.',
      hi: 'भारत का सबसे बड़ा मूल हिरण, जो अपनी भारी कद-काठी और गूँजती चेतावनी ध्वनि के लिए जाना जाता है।',
    },
    rajgirNote: {
      en: 'Sambar deer are listed in the Herbivore Safari Zone by the official Rajgir Zoo Safari portal. Individual herd counts are not currently verified.',
      hi: 'राजगीर ज़ू सफ़ारी पोर्टल पर सांभर हिरण को शाकाहारी सफ़ारी ज़ोन में सूचीबद्ध किया गया है। सटीक संख्या वर्तमान में सत्यापित नहीं है।',
    },
    zoneAssociation: ['herbivore-safari'],
    image: '/src/assets/images/species_sambar_deer_1798544709185.jpg',
    imageAlt: {
      en: 'Adult male Indian sambar deer standing beside shaded Sal trees and tall dry grass',
      hi: 'साल के पेड़ों और सूखी घास के बीच खड़ा वयस्क नर भारतीय सांभर हिरण',
    },
    sources: [
      BIHAR_REF,
      {...IUCN_REF, title: 'Rusa unicolor Red List Assessment', date: '2015 (assessed 2014)'},
    ],
    verificationStatus: 'verified_official',
  },
  {
    id: 'blackbuck',
    commonNameEn: 'Blackbuck',
    commonNameHi: 'कृष्णमृग (काला हिरण)',
    scientificName: 'Antilope cervicapra',
    category: 'mammal',
    family: 'Bovidae',
    taxonomicClassification: {
      className: {en: 'Mammalia', hi: 'स्तनधारी (Mammalia)'},
      order: {en: 'Artiodactyla', hi: 'सम-खुरधारी (Artiodactyla)'},
      family: {en: 'Bovidae', hi: 'गो-वंश कुल (Bovidae)'},
      subfamilyOrGenus: {en: 'Antilope cervicapra', hi: 'एंटीलोप सर्विकाप्रा'},
    },
    iucnStatus: 'LC',
    iucnAssessmentDate: 'Assessed June 2016, published 2017 (Least Concern)',
    indianLegalStatus: {
      en: 'Schedule I — Wild Life (Protection) Act, 1972 (highest protection)',
      hi: 'अनुसूची I — वन्यजीव (संरक्षण) अधिनियम, 1972 (सर्वोच्च सुरक्षा)',
    },
    indianLegalVerified: true,
    citesAppendix: {
      en: 'Appendix III (Nepal listing; regulated under Indian domestic law)',
      hi: 'परिशिष्ट III (नेपाल सूची; भारत में कठोर घरेलू कानून से संरक्षित)',
    },
    citesVerified: true,
    range: {
      en: 'Native to the Indian subcontinent — mainly open plains across Rajasthan, Gujarat, Madhya Pradesh, Maharashtra, Tamil Nadu, and pockets of Bihar.',
      hi: 'भारतीय उपमहाद्वीप की मूल प्रजाति — मुख्यतः राजस्थान, गुजरात, मध्य प्रदेश, महाराष्ट्र, तमिलनाडु और बिहार के कुछ मैदानी क्षेत्रों में पाई जाती है।',
    },
    habitat: {
      en: 'Open dry grasslands, semi-arid scrub plains, and light savanna woodland.',
      hi: 'खुले शुष्क घास के मैदान, अर्ध-शुष्क मैदान और विरल सवाना क्षेत्र।',
    },
    diet: {
      en: 'Herbivore: predominantly short grasses, occasionally supplemented by pods, flowers, and shrubs.',
      hi: 'शाकाहारी: मुख्य रूप से छोटी घास, कभी-कभी फलियाँ और फूल।',
    },
    physicalCharacteristics: {
      en: 'Striking sexual dimorphism: mature males develop deep black-brown upper coats, crisp white eye rings, and long corkscrew-spiral horns, whereas females remain fawn-tan and hornless.',
      hi: 'वयस्क नर का ऊपरी शरीर काला-भूरा, आँखों के चारों ओर सफेद घेरा और घुमावदार सींग होते हैं; मादा हल्के बादामी रंग की और बिना सींग की होती है।',
    },
    behaviour: {
      en: 'Fast, diurnal grassland antelope known for high bounding leaps ("pronking") when alarmed to demonstrate health and spot threats above tall grass.',
      hi: 'तेज़ दौड़ने वाला दिनचर मृग, जो सतर्क होने पर ऊँची छलांगें लगाकर खतरे का अंदाज़ा लेता है।',
    },
    reproduction: {
      en: 'Gestation lasts about 5–6 months. Usually a single calf is born and hidden briefly in grass before joining the herd.',
      hi: 'गर्भावस्था लगभग 5–6 महीने की होती है। प्रायः एक शावक जन्म लेता है।',
    },
    lifespanWild: {en: 'Estimated 10–12 years', hi: 'अनुमानित 10–12 वर्ष'},
    lifespanCaptivity: {en: 'Up to 15–16 years in managed care', hi: 'संरक्षित देखभाल में 15–16 वर्ष तक'},
    ecologicalRole: {
      en: 'Native grassland grazer supporting open meadow biodiversity and recycling nutrients across dry plains.',
      hi: 'शुष्क मैदानों की घास और जैव विविधता को संतुलित रखने वाला महत्वपूर्ण शाकाहारी जीव।',
    },
    threats: {
      en: 'Shrinking native grassland habitats (often misclassified as wastelands), feral dogs, poaching, and fences obstructing movement.',
      hi: 'घास के मैदानों का सिमटना, आवारा कुत्तों से खतरा, अवैध शिकार और आवागमन में बाधाएँ।',
    },
    conservation: {
      en: 'Protected strictly under Schedule I in India, community-led protection traditions (e.g., Bishnoi communities), and dedicated grassland sanctuaries.',
      hi: 'भारत में अनुसूची I की सर्वोच्च सुरक्षा, सामुदायिक संरक्षण परंपराएँ और घास-मैदान अभयारण्य।',
    },
    interestingFacts: [
      {
        en: 'Blackbuck horns are permanent spiralled sheaths made of keratin — unlike deer antlers, they are never shed.',
        hi: 'हिरण के सींग हर साल झड़ते हैं, जबकि कृष्णमृग के घुमावदार सींग स्थायी होते हैं और जीवन भर नहीं झड़ते।',
      },
      {
        en: 'The Buxar-Kaimur region of Bihar is also home to notable conservation awareness efforts for blackbuck.',
        hi: 'बिहार के बक्सर क्षेत्र में भी कृष्णमृग संरक्षण के महत्वपूर्ण प्रयास चल रहे हैं।',
      },
    ],
    shortIntro: {
      en: 'A graceful spiral-horned antelope symbolising India’s fragile open grasslands.',
      hi: 'घुमावदार सींगों वाला सुंदर मृग जो भारत के खुले घास के मैदानों की पहचान है।',
    },
    rajgirNote: {
      en: 'Blackbuck are referenced in the Herbivore Safari Zone at Rajgir Zoo Safari. Individual herd details are not currently verified.',
      hi: 'कृष्णमृग को राजगीर ज़ू सफ़ारी के शाकाहारी सफ़ारी ज़ोन में उल्लिखित किया गया है। व्यक्तिगत विवरण वर्तमान में सत्यापित नहीं हैं।',
    },
    zoneAssociation: ['herbivore-safari'],
    image: '/src/assets/images/species_blackbuck_1798544708041.jpg',
    imageAlt: {
      en: 'Male Indian blackbuck antelope with spiralled horns in sunlit dry grassland',
      hi: 'धूप से भरे शुष्क घास के मैदान में घुमावदार सींगों वाला नर कृष्णमृग',
    },
    sources: [
      BIHAR_REF,
      {...IUCN_REF, title: 'Antilope cervicapra Red List Assessment', date: '2017 (assessed 2016)'},
      {...CITES_REF, title: 'Appendix III regional listing'},
    ],
    verificationStatus: 'verified_official',
  },
  {
    id: 'hog-deer',
    commonNameEn: 'Hog Deer',
    commonNameHi: 'पाड़ा (हॉग डियर)',
    scientificName: 'Axis porcinus',
    category: 'mammal',
    family: 'Cervidae',
    taxonomicClassification: {
      className: {en: 'Mammalia', hi: 'स्तनधारी (Mammalia)'},
      order: {en: 'Artiodactyla', hi: 'सम-खुरधारी (Artiodactyla)'},
      family: {en: 'Cervidae', hi: 'हरिण कुल (Cervidae)'},
      subfamilyOrGenus: {en: 'Axis porcinus', hi: 'एक्सिस पोर्सिनस'},
    },
    iucnStatus: 'EN',
    iucnAssessmentDate: 'Assessed 2015, published 2015 (Endangered)',
    indianLegalStatus: {
      en: 'Protected under Wild Life (Protection) Act, 1972 (exact post-2022 Schedule requires Gazette verification)',
      hi: 'वन्यजीव (संरक्षण) अधिनियम, 1972 के तहत संरक्षित (2022 संशोधन की सटीक अनुसूची हेतु राजपत्र सत्यापन आवश्यक)',
    },
    indianLegalVerified: false,
    citesAppendix: {
      en: 'Appendix I (Indochinese subspecies A. p. annamiticus); verify regional listing for Indian population',
      hi: 'परिशिष्ट I (इंडोचीनी उपप्रजाति हेतु); भारतीय आबादी की क्षेत्रीय स्थिति सत्यापन योग्य',
    },
    citesVerified: true,
    range: {
      en: 'Floodplain grasslands along the Indus, Ganga, and Brahmaputra river systems in northern and northeastern India and Nepal.',
      hi: 'उत्तरी और उत्तर-पूर्वी भारत व नेपाल में सिंधु, गंगा और ब्रह्मपुत्र नदियों के बाढ़-मैदान वाले घास क्षेत्रों में पाया जाता है।',
    },
    habitat: {
      en: 'Tall wet alluvial grasslands, reed beds, and riverine margins.',
      hi: 'ऊँची नम जलोढ़ घास, सरकंडों और नदी किनारे के मैदान।',
    },
    diet: {
      en: 'Herbivore: young grass shoots, herbs, fallen leaves, and seasonal wild fruits.',
      hi: 'शाकाहारी: नई घास, झाड़ियाँ, गिरी हुई पत्तियाँ और जंगली फल।',
    },
    physicalCharacteristics: {
      en: 'Stocky, low-slung deer with short legs and a rounded back — named for its habit of running low beneath tall grass with its head lowered like a wild hog.',
      hi: 'छोटे पैरों वाला गठीला हिरण जो दौड़ते समय अपना सिर नीचे रखकर घनी घास के नीचे से निकलता है।',
    },
    behaviour: {
      en: 'Often solitary or found in loose small groups near abundant grass cover. Raises a fluffy white tail underside when alarmed.',
      hi: 'अक्सर अकेला या छोटे समूहों में रहता है। खतरे के समय इसकी पूँछ का सफेद निचला भाग ऊपर उठ जाता है।',
    },
    reproduction: {
      en: 'Gestation lasts roughly 7–8 months, usually producing a single fawn.',
      hi: 'गर्भावस्था लगभग 7–8 महीने की होती है, प्रायः एक शावक जन्म लेता है।',
    },
    lifespanWild: {en: 'Estimated 8–12 years', hi: 'अनुमानित 8–12 वर्ष'},
    lifespanCaptivity: {en: 'Up to 18–20 years in managed care', hi: 'संरक्षित देखभाल में 18–20 वर्ष तक'},
    ecologicalRole: {
      en: 'Specialized floodplain grazer and important prey species for riverine grassland carnivores.',
      hi: 'नदी-घास के मैदानों का विशेष शाकाहारी और तराई के मांसाहारियों का महत्वपूर्ण आहार।',
    },
    threats: {
      en: 'Severe loss of riverine wet grasslands to agriculture, hunting pressure, and altered river flooding cycles.',
      hi: 'कृषि के कारण नदी घास के मैदानों की भारी हानि, अवैध शिकार और बाढ़ चक्र में बदलाव।',
    },
    conservation: {
      en: 'Protected across key Terai and Brahmaputra reserves (such as Kaziranga and Dudhwa) alongside conservation breeding efforts.',
      hi: 'तराई व ब्रह्मपुत्र के प्रमुख राष्ट्रीय उद्यानों में आवास संरक्षण और प्रजनन कार्यक्रम।',
    },
    interestingFacts: [
      {
        en: 'Despite being smaller than a chital, the hog deer is classified as globally Endangered due to vanishing floodplain grasslands.',
        hi: 'आकार में छोटा होने के बावजूद, घास के मैदानों के कम होने के कारण इसे वैश्विक स्तर पर संकटग्रस्त श्रेणी में रखा गया है।',
      },
    ],
    shortIntro: {
      en: 'An endangered, low-running deer adapted to India’s tall riverine grasslands.',
      hi: 'ऊँची नदी-घास में रहने वाला संकटग्रस्त व छोटे पैरों वाला हिरण।',
    },
    rajgirNote: {
      en: 'Listed in official/secondary summaries for the Herbivore Safari Zone at Rajgir Zoo Safari. Current verified count is unavailable.',
      hi: 'शाकाहारी सफ़ारी ज़ोन से संबंधित आधिकारिक/संदर्भ विवरणों में उल्लिखित। वर्तमान सटीक संख्या उपलब्ध नहीं है।',
    },
    zoneAssociation: ['herbivore-safari'],
    image: '/src/assets/images/species_hog_deer_1798544709673.jpg',
    imageAlt: {
      en: 'Indian hog deer moving through tall sunlit riverine grassland',
      hi: 'ऊँची धूप भरी नदी-घास में चलता भारतीय पाड़ा (हॉग डियर)',
    },
    sources: [
      BIHAR_REF,
      {...IUCN_REF, title: 'Axis porcinus Red List Assessment', date: '2015'},
    ],
    verificationStatus: 'verified_official',
  },
  {
    id: 'nilgai',
    commonNameEn: 'Nilgai (Blue Bull)',
    commonNameHi: 'नीलगाय',
    scientificName: 'Boselaphus tragocamelus',
    category: 'mammal',
    family: 'Bovidae',
    taxonomicClassification: {
      className: {en: 'Mammalia', hi: 'स्तनधारी (Mammalia)'},
      order: {en: 'Artiodactyla', hi: 'सम-खुरधारी (Artiodactyla)'},
      family: {en: 'Bovidae', hi: 'गो-वंश कुल (Bovidae)'},
      subfamilyOrGenus: {en: 'Boselaphus tragocamelus', hi: 'बोसेलाफस ट्रैगोकैमेलस'},
    },
    iucnStatus: 'LC',
    iucnAssessmentDate: 'Published 2016 (Least Concern)',
    indianLegalStatus: {
      en: 'Protected under Wild Life (Protection) Act, 1972 (subject to Section 62 regional notifications where applicable)',
      hi: 'वन्यजीव (संरक्षण) अधिनियम, 1972 के तहत संरक्षित (आवश्यक होने पर धारा 62 के क्षेत्रीय नियमों के अधीन)',
    },
    indianLegalVerified: false,
    citesAppendix: {
      en: 'Not listed on CITES Appendices',
      hi: 'CITES परिशिष्टों में सूचीबद्ध नहीं',
    },
    citesVerified: true,
    range: {
      en: 'Endemic to the Indian subcontinent — widespread across plains of northern, central, and western India including Bihar.',
      hi: 'भारतीय उपमहाद्वीप की मूल प्रजाति — बिहार सहित उत्तरी, मध्य और पश्चिमी भारत के मैदानों में व्यापक रूप से मिलती है।',
    },
    habitat: {
      en: 'Dry scrub forests, open grasslands, and agricultural mosaic landscapes with scattered shade.',
      hi: 'शुष्क झाड़ीदार वन, खुले घास के मैदान और कृषि क्षेत्र।',
    },
    diet: {
      en: 'Herbivore: mixes grasses with leaves, buds, pods, and seasonal agricultural crops near village edges.',
      hi: 'शाकाहारी: घास, पत्तियाँ, कलियाँ और फलियाँ खाता है।',
    },
    physicalCharacteristics: {
      en: 'The largest antelope in Asia. Males develop a distinctive blue-grey coat, white throat patch, and short sharp horns; females are tawny-brown.',
      hi: 'एशिया का सबसे बड़ा मृग। नर का रंग नीला-धूसर, गले पर सफेद निशान और छोटे नुकीले सींग होते हैं; मादा भूरे रंग की होती है।',
    },
    behaviour: {
      en: 'Diurnal and remarkably resilient to heat; can survive long periods with limited water intake.',
      hi: 'दिनचर और गर्मी सहने में अत्यंत सक्षम; कम पानी में भी लंबे समय तक रह सकता है।',
    },
    reproduction: {
      en: 'Gestation lasts about 8–9 months. Often gives birth to twins.',
      hi: 'गर्भावस्था लगभग 8–9 महीने की होती है। अक्सर जुड़वां शावक जन्म लेते हैं।',
    },
    lifespanWild: {en: 'Estimated 10–15 years', hi: 'अनुमानित 10–15 वर्ष'},
    lifespanCaptivity: {en: 'Up to 18–21 years in managed care', hi: 'संरक्षित देखभाल में 18–21 वर्ष तक'},
    ecologicalRole: {
      en: 'Important seed disperser and large prey item for Asiatic lions and tigers in dry forests.',
      hi: 'शुष्क वनों में बीज फैलाने में सहायक और बड़े शिकारियों का आहार।',
    },
    threats: {
      en: 'Human-wildlife conflict over crop foraging, road accidents, and habitat fragmentation.',
      hi: 'फ़सल नुकसान से जुड़ा मानव-वन्यजीव संघर्ष, सड़क दुर्घटनाएँ और आवास विखंडन।',
    },
    conservation: {
      en: 'Focus centers on peaceful coexistence, non-lethal crop deterrents, and habitat corridor preservation.',
      hi: 'सुरक्षित सह-अस्तित्व, अहिंसक फ़सल सुरक्षा उपायों और वन आवास संरक्षण पर ज़ोर।',
    },
    interestingFacts: [
      {
        en: 'Despite its English nickname "blue bull" and Hindi name "nilgai," it is not a cow or bull — it is Asia’s largest antelope.',
        hi: 'नाम में "गाय" होने के बावजूद नीलगाय गाय नहीं, बल्कि एशिया का सबसे बड़ा मृग (एंटीलोप) है।',
      },
    ],
    shortIntro: {
      en: 'Asia’s largest antelope — mistakenly called a cow, yet built for India’s dry scrub plains.',
      hi: 'एशिया का सबसे बड़ा मृग, जो भारत के शुष्क मैदानी इलाकों के लिए पूरी तरह अनुकूलित है।',
    },
    rajgirNote: {
      en: 'Nilgai are referenced on the official Rajgir Zoo Safari portal within the Herbivore Safari Zone.',
      hi: 'राजगीर ज़ू सफ़ारी के आधिकारिक पोर्टल पर नीलगाय का उल्लेख शाकाहारी सफ़ारी ज़ोन में किया गया है।',
    },
    zoneAssociation: ['herbivore-safari'],
    image: '/src/assets/images/species_nilgai_1798544708716.jpg',
    imageAlt: {
      en: 'Mature male nilgai antelope standing in dry scrub woodland and golden grass',
      hi: 'शुष्क झाड़ीदार मैदान और सुनहरी घास में खड़ा वयस्क नर नीलगाय',
    },
    sources: [
      BIHAR_REF,
      {...IUCN_REF, title: 'Boselaphus tragocamelus Red List Assessment', date: '2016'},
    ],
    verificationStatus: 'verified_official',
  },
  {
    id: 'barking-deer',
    commonNameEn: 'Barking Deer (Indian Muntjac)',
    commonNameHi: 'काकड़ (बार्किंग डियर)',
    scientificName: 'Muntiacus muntjak',
    category: 'mammal',
    family: 'Cervidae',
    taxonomicClassification: {
      className: {en: 'Mammalia', hi: 'स्तनधारी (Mammalia)'},
      order: {en: 'Artiodactyla', hi: 'सम-खुरधारी (Artiodactyla)'},
      family: {en: 'Cervidae', hi: 'हरिण कुल (Cervidae)'},
      subfamilyOrGenus: {en: 'Muntiacus muntjak', hi: 'मंटियाकस मंटजैक'},
    },
    iucnStatus: 'LC',
    iucnAssessmentDate: 'Published 2016 (Least Concern)',
    indianLegalStatus: {
      en: 'Protected under Wild Life (Protection) Act, 1972 (exact post-2022 Schedule requires Gazette verification)',
      hi: 'वन्यजीव (संरक्षण) अधिनियम, 1972 के तहत संरक्षित (सटीक अनुसूची हेतु राजपत्र सत्यापन आवश्यक)',
    },
    indianLegalVerified: false,
    citesAppendix: {
      en: 'Not listed on CITES Appendices',
      hi: 'CITES परिशिष्टों में सूचीबद्ध नहीं',
    },
    citesVerified: true,
    range: {
      en: 'Forested tracts across South and Southeast Asia including much of mainland India.',
      hi: 'भारत सहित दक्षिण और दक्षिण-पूर्व एशिया के वन क्षेत्रों में पाया जाता है।',
    },
    habitat: {
      en: 'Dense deciduous and moist woodland thickets with rich shrub cover.',
      hi: 'घनी झाड़ियों वाले पर्णपाती और नम वन।',
    },
    diet: {
      en: 'Omnivorous grazer-browser: tender shoots, leaves, fruits, grasses, and occasionally bird eggs or small insects.',
      hi: 'मुख्यतः शाकाहारी: कोमल कोपलें, पत्तियाँ, फल और घास।',
    },
    physicalCharacteristics: {
      en: 'Small, glossy golden-rufous deer with short antlers set on long bony pedicels and small tusks (upper canines) visible in males.',
      hi: 'छोटा चमकीला सुनहरा-भूरा हिरण जिसके नर में छोटे सींग और हल्के बाहर निकले नुकीले दाँत (टस्क) होते हैं।',
    },
    behaviour: {
      en: 'Shy and mostly solitary; gives a remarkably loud dog-like bark repeated for minutes when alarmed by predators.',
      hi: 'शर्मीला व एकांतप्रिय; शिकारी के दिखने पर कुत्ते के भौंकने जैसी तेज़ आवाज़ निकालता है।',
    },
    reproduction: {
      en: 'Gestation lasts about 6 months, typically producing one spotted fawn.',
      hi: 'गर्भावस्था लगभग 6 महीने की होती है, प्रायः एक शावक होता है।',
    },
    lifespanWild: {en: 'Estimated 8–10 years', hi: 'अनुमानित 8–10 वर्ष'},
    lifespanCaptivity: {en: 'Up to 15–17 years in managed care', hi: 'संरक्षित देखभाल में 15–17 वर्ष तक'},
    ecologicalRole: {
      en: 'Forest understorey seed disperser and key prey for Indian leopards and smaller carnivores.',
      hi: 'जंगल में बीज फैलाने वाला और भारतीय तेंदुए व छोटे शिकारियों का प्रमुख आहार।',
    },
    threats: {
      en: 'Snaring, localized poaching, and forest clearing.',
      hi: 'फंदे से अवैध शिकार और वनों की कटाई।',
    },
    conservation: {
      en: 'Benefits from protection inside national parks and wildlife sanctuaries.',
      hi: 'राष्ट्रीय उद्यानों और अभयारण्यों में आवास संरक्षण से सुरक्षित।',
    },
    interestingFacts: [
      {
        en: 'Its Hindi name "kakar" echoes the barking warning sound it repeats across quiet forest valleys.',
        hi: 'इसका हिंदी नाम "काकड़" जंगल की घाटियों में गूँजने वाली इसकी विशेष आवाज़ से जुड़ा है।',
      },
    ],
    shortIntro: {
      en: 'A small shy forest deer famous for its loud dog-like alarm bark.',
      hi: 'घने जंगल का एक छोटा शर्मीला हिरण जो अपनी भौंकने जैसी चेतावनी आवाज़ के लिए प्रसिद्ध है।',
    },
    rajgirNote: {
      en: 'Referenced in secondary summaries of the Herbivore Safari Zone; exact presence/count warrants confirmation against the latest CZA inventory.',
      hi: 'शाकाहारी सफ़ारी ज़ोन के संदर्भ विवरणों में उल्लिखित; वर्तमान सटीक संख्या हेतु केंद्रीय चिड़ियाघर प्राधिकरण सूची से पुष्टि अपेक्षित है।',
    },
    zoneAssociation: ['herbivore-safari'],
    image: '/src/assets/images/species_barking_deer_1798544710733.jpg',
    imageAlt: {
      en: 'Indian barking deer muntjac stepping out of green forest undergrowth',
      hi: 'हरी वन झाड़ियों से बाहर निकलता भारतीय काकड़ (बार्किंग डियर)',
    },
    sources: [
      {...IUCN_REF, title: 'Muntiacus muntjak Red List Assessment', date: '2016'},
      {
        title: 'Rajgir Zoo Safari Summary',
        organization: 'Secondary public reference',
        note: {
          en: 'Presence in current active enclosure list should be verified with official Bihar Forest Dept. records.',
          hi: 'वर्तमान सक्रिय संख्या व उपस्थिति की पुष्टि बिहार वन विभाग के आधिकारिक अभिलेखों से की जानी चाहिए।',
        },
      },
    ],
    verificationStatus: 'verified_secondary',
  },
  {
    id: 'wild-boar',
    commonNameEn: 'Wild Boar',
    commonNameHi: 'जंगली सुअर',
    scientificName: 'Sus scrofa',
    category: 'mammal',
    family: 'Suidae',
    taxonomicClassification: {
      className: {en: 'Mammalia', hi: 'स्तनधारी (Mammalia)'},
      order: {en: 'Artiodactyla', hi: 'सम-खुरधारी (Artiodactyla)'},
      family: {en: 'Suidae', hi: 'शूकर कुल (Suidae)'},
      subfamilyOrGenus: {en: 'Sus scrofa', hi: 'सस स्क्रोफा'},
    },
    iucnStatus: 'LC',
    iucnAssessmentDate: 'Published 2008 (Least Concern)',
    indianLegalStatus: {
      en: 'Information pending Gazette verification (post-2022 WPA Amendment removed blanket Schedule V)',
      hi: '2022 संशोधन के बाद सटीक अनुसूची हेतु राजपत्र सत्यापन अपेक्षित',
    },
    indianLegalVerified: false,
    citesAppendix: {
      en: 'Not listed on CITES Appendices',
      hi: 'CITES परिशिष्टों में सूचीबद्ध नहीं',
    },
    citesVerified: true,
    range: {
      en: 'One of the widest-ranging mammals globally, native across Eurasia, North Africa, and throughout India.',
      hi: 'विश्व में सबसे अधिक विस्तार वाले स्तनधारियों में से एक, संपूर्ण भारत में पाया जाता है।',
    },
    habitat: {
      en: 'Dry and moist forests, tall grass thickets, rocky slopes, and wetland margins.',
      hi: 'शुष्क व नम वन, घनी झाड़ियाँ, चट्टानी ढलान और आर्द्रभूमि किनारे।',
    },
    diet: {
      en: 'Omnivore: roots, tubers, fallen nuts, grasses, insects, and soil invertebrates.',
      hi: 'सर्वाहारी: जड़ें, कंद, गिरे हुए बीज, घास और कीड़े-मकोड़े।',
    },
    physicalCharacteristics: {
      en: 'Sturdy dark bristly coat, muscular neck, wedge-shaped snout built for rooting soil, and upward-curving tusks in adult males.',
      hi: 'मज़बूत काला-भूरा कड़ा बाल, मिट्टी खोदने में सहायक नुकीला थूथन और नर के मुड़े हुए दाँत।',
    },
    behaviour: {
      en: 'Intelligent and social; females and striped piglets travel together in groups called "sounders."',
      hi: 'बुद्धिमान व सामाजिक प्राणी; मादाएँ और धारीदार बच्चे झुंड (साउंडर) में चलते हैं।',
    },
    reproduction: {
      en: 'Gestation lasts about 115 days, typically producing 4–6 longitudinally striped piglets.',
      hi: 'गर्भावस्था लगभग 115 दिन की होती है, जिसमें प्रायः 4–6 धारीदार शावक जन्म लेते हैं।',
    },
    lifespanWild: {en: 'Estimated 8–10 years', hi: 'अनुमानित 8–10 वर्ष'},
    lifespanCaptivity: {en: 'Up to 15–20 years in managed care', hi: 'संरक्षित देखभाल में 15–20 वर्ष तक'},
    ecologicalRole: {
      en: 'Natural forest floor aerator ("soil ploughman") and important prey for Bengal tigers and leopards.',
      hi: 'जंगल की मिट्टी को उलट-पलटकर उपजाऊ बनाए रखता है और बाघ व तेंदुए का महत्वपूर्ण शिकार है।',
    },
    threats: {
      en: 'Poaching and conflict near farmlands; globally abundant.',
      hi: 'कृषि क्षेत्रों के पास संघर्ष और अवैध शिकार; वैश्विक स्तर पर सुरक्षित संख्या।',
    },
    conservation: {
      en: 'Focus in India lies on balancing crop protection with preserving prey base inside forests.',
      hi: 'भारत में वनों के भीतर शिकार आधार बचाने और फ़सल सुरक्षा के संतुलन पर ज़ोर दिया जाता है।',
    },
    interestingFacts: [
      {
        en: 'Wild boar piglets wear light horizontal camouflage stripes that fade into uniform dark bristles after a few months.',
        hi: 'जंगली सुअर के बच्चों पर हल्की क्षैतिज धारियाँ होती हैं जो कुछ महीनों में मिट जाती हैं।',
      },
    ],
    shortIntro: {
      en: 'Forest floor ecosystem engineer and essential prey species for India’s big cats.',
      hi: 'जंगल की मिट्टी को स्वस्थ रखने वाला बुद्धिमान प्राणी और बड़ी बिल्लियों का महत्वपूर्ण आहार।',
    },
    rajgirNote: {
      en: 'Mentioned in secondary public summaries of Rajgir Zoo Safari; verify active enclosure presence via official CZA listing.',
      hi: 'संदर्भ विवरणों में उल्लिखित; सक्रिय उपस्थिति की पुष्टि आधिकारिक केंद्रीय चिड़ियाघर प्राधिकरण सूची से की जानी चाहिए।',
    },
    zoneAssociation: ['herbivore-safari'],
    image: '/src/assets/images/species_wild_boar_1798546406099.jpg',
    imageAlt: {
      en: 'Indian wild boar foraging along an earthen Sal forest trail covered in dry leaves',
      hi: 'सूखी पत्तियों से ढकी साल जंगल की पगडंडी पर भोजन खोजता भारतीय जंगली सुअर',
    },
    sources: [
      {...IUCN_REF, title: 'Sus scrofa Red List Assessment', date: '2008'},
    ],
    verificationStatus: 'verified_secondary',
  },
  {
    id: 'scarlet-macaw',
    commonNameEn: 'Scarlet Macaw',
    commonNameHi: 'स्कारलेट मकाऊ',
    scientificName: 'Ara macao',
    category: 'bird',
    family: 'Psittacidae',
    taxonomicClassification: {
      className: {en: 'Aves', hi: 'पक्षी (Aves)'},
      order: {en: 'Psittaciformes', hi: 'शुक गण (Psittaciformes)'},
      family: {en: 'Psittacidae', hi: 'तोता कुल (Psittacidae)'},
      subfamilyOrGenus: {en: 'Ara macao', hi: 'आरा मकाओ'},
    },
    iucnStatus: 'LC',
    iucnAssessmentDate: 'Published 2022 (Least Concern)',
    indianLegalStatus: {
      en: 'Exotic species (non-native to India); regulated under CITES Appendix I & WPA Schedule IV import/possession rules',
      hi: 'विदेशी प्रजाति (भारत की मूल नहीं); CITES परिशिष्ट I और वन्यजीव अधिनियम की अनुसूची IV नियमों के अधीन',
    },
    indianLegalVerified: true,
    citesAppendix: {
      en: 'Appendix I',
      hi: 'परिशिष्ट I',
    },
    citesVerified: true,
    range: {
      en: 'Native to humid evergreen tropical forests of Central and South America (from southern Mexico to the Amazon basin).',
      hi: 'मध्य और दक्षिण अमेरिका (मेक्सिको से अमेज़न बेसिन तक) के उष्णकटिबंधीय वर्षावनों की मूल प्रजाति।',
    },
    habitat: {
      en: 'Tall tropical rainforest canopies, river edges, and woodland clearings.',
      hi: 'ऊँचे उष्णकटिबंधीय वर्षावन और नदी किनारों के वृक्ष।',
    },
    diet: {
      en: 'Frugivore & granivore: hard nuts, seeds, berries, tropical fruits, and mineral-rich river clay licks in the wild.',
      hi: 'फल व बीजभक्षी: कठोर मेवे, बीज और उष्णकटिबंधीय फल।',
    },
    physicalCharacteristics: {
      en: 'Large vibrant parrot featuring scarlet red plumage, bright yellow wing bands, blue flight feathers, and a curved ivory beak powerful enough to crack tough nuts.',
      hi: 'बड़ा रंग-बिरंगा तोता जिसकी त्वचा पर लाल, पीले और नीले पंखों की शानदार आभा व अत्यंत मज़बूत चोंच होती है।',
    },
    behaviour: {
      en: 'Highly intelligent, vocal, and social — often forms lifelong pair bonds and flies in small noisy groups.',
      hi: 'अत्यंत बुद्धिमान और सामाजिक पक्षी जो प्रायः जीवन भर के लिए जोड़ी बनाता है।',
    },
    reproduction: {
      en: 'Nests in high tree hollows; lays 2–3 eggs incubated for around 24–28 days.',
      hi: 'ऊँचे पेड़ों के खोखलों में घोंसला बनाता है और 2–3 अंडे देता है।',
    },
    lifespanWild: {en: 'Estimated 35–50 years', hi: 'अनुमानित 35–50 वर्ष'},
    lifespanCaptivity: {en: 'Up to 50–70+ years in managed care', hi: 'संरक्षित देखभाल में 50–70 वर्ष तक'},
    ecologicalRole: {
      en: 'Crucial long-distance seed disperser in Neotropical forests.',
      hi: 'दक्षिण अमेरिकी वर्षावनों में दूर-दराज़ तक बीज फैलाने में प्रमुख भूमिका।',
    },
    threats: {
      en: 'Illegal capture for the exotic pet trade and tropical rainforest loss across native ranges.',
      hi: 'अवैध पालतू पक्षी व्यापार और मूल वर्षावनों की कटाई।',
    },
    conservation: {
      en: 'Strictly protected from international commercial wild trade under CITES Appendix I; active reintroduction programs exist in Central America.',
      hi: 'CITES परिशिष्ट I के तहत अंतरराष्ट्रीय जंगली व्यापार पर सख्त रोक और मध्य अमेरिका में पुनर्वास प्रयास।',
    },
    interestingFacts: [
      {
        en: 'Wild scarlet macaws gather on riverbanks to eat clay, which helps neutralize toxins from unripe forest seeds.',
        hi: 'जंगल में स्कारलेट मकाऊ कच्चे बीजों के हानिकारक तत्वों को संतुलित करने के लिए नदी किनारे की मिट्टी खाते हैं।',
      },
    ],
    shortIntro: {
      en: 'An intelligent, vivid rainforest parrot native to Central & South America — listed in the Exotic Aviary.',
      hi: 'मध्य और दक्षिण अमेरिका के वर्षावनों का अत्यंत बुद्धिमान व रंगीन तोता।',
    },
    rajgirNote: {
      en: 'Explicitly noted as an exotic bird housed inside the walk-through Exotic Aviary on the official Rajgir Zoo Safari portal (separate from the native wildlife safari zones).',
      hi: 'राजगीर ज़ू सफ़ारी के आधिकारिक पोर्टल पर इसे पैदल एग्ज़ोटिक एवियरी में रखे गए विदेशी पक्षी के रूप में दर्शाया गया है (यह मुख्य देशी वन्यजीव ज़ोन से अलग है)।',
    },
    zoneAssociation: ['exotic-aviary'],
    image: '/src/assets/images/species_scarlet_macaw_1798544712164.jpg',
    imageAlt: {
      en: 'Scarlet macaw parrot perched on a mossy branch amidst tropical green leaves',
      hi: 'हरी पत्तियों के बीच काई लगी डाल पर बैठा स्कारलेट मकाऊ तोता',
    },
    sources: [
      BIHAR_REF,
      {...CITES_REF, title: 'Appendix I Listing — Ara macao'},
      {...IUCN_REF, title: 'Ara macao Red List Reference'},
    ],
    verificationStatus: 'verified_official',
  },
  {
    id: 'black-swan',
    commonNameEn: 'Black Swan',
    commonNameHi: 'ब्लैक स्वान (काला हंस)',
    scientificName: 'Cygnus atratus',
    category: 'bird',
    family: 'Anatidae',
    taxonomicClassification: {
      className: {en: 'Aves', hi: 'पक्षी (Aves)'},
      order: {en: 'Anseriformes', hi: 'हंस गण (Anseriformes)'},
      family: {en: 'Anatidae', hi: 'बत्तख-हंस कुल (Anatidae)'},
      subfamilyOrGenus: {en: 'Cygnus atratus', hi: 'सिग्नस एट्राटस'},
    },
    iucnStatus: 'LC',
    iucnAssessmentDate: 'Published 2018 (Least Concern)',
    indianLegalStatus: {
      en: 'Exotic waterbird (non-native to India); regulated under captive zoo management standards',
      hi: 'विदेशी जलीय पक्षी (भारत का मूल नहीं); संरक्षित चिड़ियाघर मानकों के अधीन',
    },
    indianLegalVerified: false,
    citesAppendix: {
      en: 'Not listed on CITES Appendices',
      hi: 'CITES परिशिष्टों में सूचीबद्ध नहीं',
    },
    citesVerified: true,
    range: {
      en: 'Native to wetlands of southeastern and southwestern Australia.',
      hi: 'ऑस्ट्रेलिया के दक्षिण-पूर्वी और दक्षिण-पश्चिमी आर्द्रभूमि क्षेत्रों की मूल प्रजाति।',
    },
    habitat: {
      en: 'Large freshwater and brackish lakes, lagoons, estuaries, and slow rivers with submerged plants.',
      hi: 'बड़ी मीठे पानी की झीलें, लैगून और शांत जलीय क्षेत्र।',
    },
    diet: {
      en: 'Herbivore: aquatic plants, algae, and shoreline grasses reached using its long curved neck.',
      hi: 'शाकाहारी: अपनी लंबी गर्दन की मदद से पानी के भीतर के पौधे, शैवाल और घास खाता है।',
    },
    physicalCharacteristics: {
      en: 'Dark charcoal-black plumage with crisp white flight feathers concealed underneath and a vivid red bill edged with a pale tip.',
      hi: 'गहरे काले पंख, उड़ते समय दिखने वाले सफेद आंतरिक पंख और चमकीली लाल चोंच।',
    },
    behaviour: {
      en: 'Graceful, social waterfowl that forms long-term pairs and nests in large mounds of reeds.',
      hi: 'शांत व सामाजिक जलीय पक्षी जो लंबे समय तक जोड़ी में रहता है।',
    },
    reproduction: {
      en: 'Both parents incubate 4–8 eggs for roughly 35–40 days.',
      hi: 'माता-पिता दोनों लगभग 35–40 दिन तक 4–8 अंडों को सेते हैं।',
    },
    lifespanWild: {en: 'Estimated 10–15 years', hi: 'अनुमानित 10–15 वर्ष'},
    lifespanCaptivity: {en: 'Up to 20–30+ years in managed care', hi: 'संरक्षित देखभाल में 20–30 वर्ष तक'},
    ecologicalRole: {
      en: 'Grazes submerged vegetation in its native Australian wetlands, maintaining open water channels.',
      hi: 'अपने मूल ऑस्ट्रेलियाई जलाशयों में जलीय वनस्पति का संतुलन बनाए रखता है।',
    },
    threats: {
      en: 'Wetland drainage and drought variability in native ranges.',
      hi: 'मूल क्षेत्रों में जलाशयों का सूखना और सूखे का प्रभाव।',
    },
    conservation: {
      en: 'Protected across native Australian habitats under state wildlife legislation.',
      hi: 'ऑस्ट्रेलिया के वन्यजीव कानूनों के तहत संरक्षित।',
    },
    interestingFacts: [
      {
        en: 'Before Europeans reached Australia in 1697, "black swan" was an idiom in Europe for something thought impossible to exist.',
        hi: '1697 में ऑस्ट्रेलिया में इनकी खोज से पहले यूरोप में "काला हंस" असंभव चीज़ की कहावत के रूप में प्रयोग होता था।',
      },
    ],
    shortIntro: {
      en: 'An elegant Australian waterbird with charcoal plumage and a bright red bill.',
      hi: 'काले पंखों और लाल चोंच वाला ऑस्ट्रेलिया का सुंदर जलीय पक्षी।',
    },
    rajgirNote: {
      en: 'Mentioned alongside waterfowl ponds at the Exotic Aviary on the official Rajgir Zoo Safari portal.',
      hi: 'राजगीर ज़ू सफ़ारी पोर्टल पर एग्ज़ोटिक एवियरी के जलीय पक्षी तालाब में उल्लिखित।',
    },
    zoneAssociation: ['exotic-aviary'],
    image: '/src/assets/images/species_black_swan_1798546404283.jpg',
    imageAlt: {
      en: 'Black swan with dark plumage and red bill gliding across a reed-lined pond',
      hi: 'सरकंडों से घिरे शांत तालाब में तैरता लाल चोंच वाला काला हंस',
    },
    sources: [BIHAR_REF, {...IUCN_REF, title: 'Cygnus atratus Red List Reference'}],
    verificationStatus: 'verified_official',
  },
];

export function getSpeciesById(id: string): SpeciesRecord | undefined {
  return SPECIES_DATA.find((s) => s.id === id);
}

export function getSpeciesByZone(zoneId: string): SpeciesRecord[] {
  return SPECIES_DATA.filter((s) => s.zoneAssociation.includes(zoneId));
}
