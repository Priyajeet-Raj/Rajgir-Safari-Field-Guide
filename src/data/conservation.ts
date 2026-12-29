import {ConservationChapter, DailyFact} from '../types/safari';

export const CONSERVATION_CHAPTERS: ConservationChapter[] = [
  {
    id: 'biodiversity',
    number: '01',
    title: {en: 'Biodiversity', hi: 'जैव विविधता'},
    summary: {
      en: 'Every forest holds an interconnected web of trees, fungi, insects, birds, deer, and carnivores.',
      hi: 'हर जंगल वृक्षों, कवक, कीटों, पक्षियों, हिरणों और शिकारियों का एक जुड़ा हुआ जाल है।',
    },
    body: [
      {
        en: 'Biodiversity means the variety of all living things — from towering Sal trees in the Rajgir hills to soil bacteria, butterflies, waterbirds, and apex big cats. No species lives in isolation.',
        hi: 'जैव विविधता का अर्थ है पृथ्वी पर मौजूद सभी जीवों की विविधता — राजगीर की पहाड़ियों के ऊँचे साल वृक्षों से लेकर मिट्टी के जीवाणुओं, तितलियों, पक्षियों और बड़ी बिल्लियों तक। कोई भी जीव अकेला नहीं जी सकता।',
      },
      {
        en: 'A rich mix of native species makes an ecosystem stronger against drought, disease, and sudden weather shifts. When even a few links weaken, the whole landscape feels the ripple.',
        hi: 'देशी प्रजातियों की समृद्ध विविधता जंगल को सूखे, बीमारियों और मौसम के बदलावों से लड़ने की शक्ति देती है।',
      },
    ],
    exampleTitle: {en: 'In the Rajgir Hills', hi: 'राजगीर की पहाड़ियों में'},
    exampleText: {
      en: 'Native dry-deciduous flora such as Sal, Khair, Mahua, Bael, and bamboo shelter insects and birds while feeding browsers and shading forest soil.',
      hi: 'साल, खैर, महुआ, बेल और बाँस जैसे स्थानीय पेड़ कीटों व पक्षियों को आश्रय देते हैं और मिट्टी की नमी बनाए रखते हैं।',
    },
    keyTakeaway: {
      en: 'Healthy nature needs small pollinators and fungi just as much as famous tigers and lions.',
      hi: 'स्वस्थ प्रकृति को बाघ और सिंह जितनी ही ज़रूरत छोटे परागणकों और कीटों की भी होती है।',
    },
    iconKey: 'biodiversity',
  },
  {
    id: 'ecosystem-balance',
    number: '02',
    title: {en: 'Ecosystem Balance', hi: 'पारिस्थितिकी संतुलन'},
    summary: {
      en: 'Predators, herbivores, and plants continuously regulate one another to keep landscapes alive.',
      hi: 'शिकारी, शाकाहारी और पौधे एक-दूसरे को संतुलित रखकर प्रकृति को जीवंत बनाते हैं।',
    },
    body: [
      {
        en: 'Think of a forest as a living balance scale. Plants capture sunlight and feed herbivores like chital and sambar. Herbivores, in turn, prevent shrubs from choking out grasslands while sustaining carnivores like tigers and leopards.',
        hi: 'जंगल को एक जीवित तराजू समझिए। पौधे धूप से ऊर्जा बनाकर चीतल व सांभर को भोजन देते हैं, और ये शाकाहारी बड़े शिकारियों को आधार देते हैं।',
      },
      {
        en: 'When apex predators vanish, deer populations can overgraze young tree saplings, stopping new forests from growing back.',
        hi: 'यदि शीर्ष शिकारी समाप्त हो जाएँ, तो शाकाहारियों की अत्यधिक संख्या नए पौधों के उगने को रोक सकती है।',
      },
    ],
    exampleTitle: {en: 'Why Scavengers Matter Too', hi: 'सफ़ाईकर्मी जीवों का महत्व'},
    exampleText: {
      en: 'Insects, termites, and scavenging birds recycle nutrients back into the soil, preventing disease and helping seeds sprout.',
      hi: 'कीट, दीमक और सफ़ाईकर्मी पक्षी पोषक तत्वों को वापस मिट्टी में लौटाते हैं।',
    },
    keyTakeaway: {
      en: 'Every role in the food web — plant, grazer, predator, decomposer — is essential.',
      hi: 'आहार श्रृंखला में हर जीव की भूमिका अनिवार्य है।',
    },
    iconKey: 'balance',
  },
  {
    id: 'habitat-loss',
    number: '03',
    title: {en: 'Habitat Loss', hi: 'आवास की हानि'},
    summary: {
      en: 'Shrinking and fragmented forests leave wildlife with fewer places to find food, mates, and shelter.',
      hi: 'सिकुड़ते और बँटते जंगल वन्यजीवों से भोजन, साथी और आश्रय छीन लेते हैं।',
    },
    body: [
      {
        en: 'Worldwide, the single greatest threat to wild species is habitat loss. When large forests are cut into isolated patches by roads, mines, or sprawling towns, animals lose safe corridors needed to travel seasonally.',
        hi: 'दुनिया भर में वन्यजीवों के लिए सबसे बड़ा खतरा उनके आवास का नुकसान है। सड़कों और विस्तार के कारण जंगल छोटे टुकड़ों में बँट जाते हैं।',
      },
      {
        en: 'Protected wildlife corridors act like green bridges, allowing tigers, bears, and deer to move safely and maintain healthy genetic diversity.',
        hi: 'वन्यजीव गलियारे हरे पुल की तरह काम करते हैं, जिनसे जानवर सुरक्षित रूप से एक जंगल से दूसरे जंगल तक जा सकते हैं।',
      },
    ],
    exampleTitle: {en: 'Grasslands Are Vital Too', hi: 'घास के मैदान भी अनमोल हैं'},
    exampleText: {
      en: 'India’s open grasslands supporting blackbuck and hog deer are among the most threatened ecosystems because they are often mistaken for empty "wastelands."',
      hi: 'कृष्णमृग और पाड़ा को आश्रय देने वाले घास के मैदानों को अक्सर गलतफहमी में बंजर भूमि समझ लिया जाता है।',
    },
    keyTakeaway: {
      en: 'Connecting wild habitats matters as much as fencing individual parks.',
      hi: 'केवल एक पार्क बनाना ही नहीं, बल्कि जंगलों को आपस में जोड़े रखना भी उतना ही महत्वपूर्ण है।',
    },
    iconKey: 'habitat',
  },
  {
    id: 'human-wildlife-conflict',
    number: '04',
    title: {en: 'Human-Wildlife Conflict', hi: 'मानव-वन्यजीव संघर्ष'},
    summary: {
      en: 'As farms and villages meet forest edges, peaceful coexistence requires empathy and planning.',
      hi: 'जहाँ खेत और गाँव जंगल से मिलते हैं, वहाँ शांतिपूर्ण सह-अस्तित्व के लिए समझ और योजना आवश्यक है।',
    },
    body: [
      {
        en: 'Conflict happens when animals damage crops or livestock, or when surprise encounters frighten both people and wildlife. Neither side chooses confrontation — both are responding to shrinking shared space.',
        hi: 'जब वन्यजीव खेतों को नुकसान पहुँचाते हैं या अचानक आमना-सामना होता है, तो दोनों पक्ष डर जाते हैं। यह स्थान की कमी का परिणाम है।',
      },
      {
        en: 'Early warning systems, fair rapid crop-loss compensation, secure night shelters for livestock, and wildlife-friendly farming drastically lower conflict.',
        hi: 'समय पर चेतावनी, उचित मुआवज़ा, पशुओं के लिए सुरक्षित बाड़े और जागरूकता से संघर्ष काफी कम किया जा सकता है।',
      },
    ],
    exampleTitle: {en: 'Sloth Bears & Forest Edges', hi: 'भालू और वन सीमाएँ'},
    exampleText: {
      en: 'Most encounters with sloth bears occur when people walk quietly through brush at dawn or dusk for firewood or mahua flowers. Simple noise alerts and group walking keep both people and bears safe.',
      hi: 'सुबह या शाम को जंगल की झाड़ियों में अचानक सामना होने से घटनाएँ होती हैं; समूह में चलने और आवाज़ करते रहने से दोनों सुरक्षित रहते हैं।',
    },
    keyTakeaway: {
      en: 'Coexistence protects rural livelihoods and wildlife together.',
      hi: 'सह-अस्तित्व ग्रामीण आजीविका और वन्यजीव दोनों की रक्षा करता है।',
    },
    iconKey: 'conflict',
  },
  {
    id: 'wildlife-trafficking',
    number: '05',
    title: {en: 'Wildlife Trafficking', hi: 'वन्यजीव तस्करी'},
    summary: {
      en: 'Illegal trade drains rare species from the wild and carries harsh legal penalties worldwide.',
      hi: 'अवैध व्यापार दुर्लभ प्रजातियों को जंगल से खत्म करता है और इसके लिए कठोर दंड का प्रावधान है।',
    },
    body: [
      {
        en: 'Wildlife trafficking — including skins, bones, ivory, horns, shells, and wild-caught exotic pets — threatens thousands of species globally. Online marketplaces can accidentally make illegal trade easier.',
        hi: 'खाल, हड्डी, दाँत, सींग और दुर्लभ पालतू जीवों की तस्करी दुनिया भर की हज़ारों प्रजातियों के अस्तित्व को खतरे में डालती है।',
      },
      {
        en: 'International treaties like CITES (Convention on International Trade in Endangered Species) and India’s Wild Life (Protection) Act, 1972 strictly regulate and ban trade in threatened wildlife.',
        hi: 'CITES जैसे अंतरराष्ट्रीय समझौते और भारत का वन्यजीव (संरक्षण) अधिनियम, 1972 संकटग्रस्त जीवों के व्यापार पर कठोर रोक लगाते हैं।',
      },
    ],
    exampleTitle: {en: 'Never Buy Wild Souvenirs', hi: 'जंगली स्मृति-चिह्न कभी न खरीदें'},
    exampleText: {
      en: 'Avoid purchasing souvenirs made from animal parts, feathers, shells, or corals, and never encourage roadside photos with chained wild animals.',
      hi: 'पशु अंगों, पंखों या समुद्री शंखों से बने स्मृति-चिह्न न खरीदें और जंजीरों में बंधे जानवरों के साथ फ़ोटो को बढ़ावा न दें।',
    },
    keyTakeaway: {
      en: 'When the buying stops, the illegal killing stops.',
      hi: 'जब मांग रुकती है, तभी अवैध शिकार रुकता है।',
    },
    iconKey: 'trafficking',
  },
  {
    id: 'endangered-species',
    number: '06',
    title: {en: 'Endangered Species', hi: 'संकटग्रस्त प्रजातियाँ'},
    summary: {
      en: 'Scientists use the IUCN Red List to measure extinction risk and guide urgent rescue work.',
      hi: 'वैज्ञानिक विलुप्ति के खतरे को मापने और संरक्षण कार्य तय करने के लिए IUCN रेड लिस्ट का उपयोग करते हैं।',
    },
    body: [
      {
        en: 'The IUCN Red List classifies species into clear categories based on population size, trends, and habitat health: Least Concern (LC), Near Threatened (NT), Vulnerable (VU), Endangered (EN), and Critically Endangered (CR).',
        hi: 'IUCN रेड लिस्ट आबादी और आवास की स्थिति के आधार पर प्रजातियों को कम चिंताजनक (LC), सुभेद्य (VU), संकटग्रस्त (EN) और गंभीर रूप से संकटग्रस्त (CR) श्रेणियों में रखती है।',
      },
      {
        en: 'In this guide, every species profile notes its IUCN status and assessment year so visitors can see which animals need urgent global attention.',
        hi: 'इस गाइड में हर प्रजाति की IUCN स्थिति और मूल्यांकन वर्ष दर्शाया गया है ताकि आप जान सकें कि किन जीवों को तुरंत संरक्षण की ज़रूरत है।',
      },
    ],
    exampleTitle: {en: 'Hope Through Science', hi: 'विज्ञान से उम्मीद'},
    exampleText: {
      en: 'Both the Asiatic lion and the Royal Bengal tiger recovered significantly from historic lows thanks to sustained legal protection and dedicated field teams.',
      hi: 'निरंतर कानूनी सुरक्षा और समर्पित प्रयासों की बदौलत एशियाई सिंह और रॉयल बंगाल टाइगर की संख्या में उल्लेखनीय सुधार हुआ है।',
    },
    keyTakeaway: {
      en: 'Knowing a species’ status turns curiosity into informed care.',
      hi: 'प्रजाति की स्थिति जानना हमें एक जागरूक संरक्षण सहयोगी बनाता है।',
    },
    iconKey: 'endangered',
  },
  {
    id: 'conservation-in-india',
    number: '07',
    title: {en: 'Conservation in India', hi: 'भारत में संरक्षण'},
    summary: {
      en: 'India protects some of the planet’s richest wildlife through landmark laws and local stewardship.',
      hi: 'भारत ऐतिहासिक कानूनों और स्थानीय समुदायों की भागीदारी से अपनी समृद्ध जैव विविधता की रक्षा करता है।',
    },
    body: [
      {
        en: 'India is home to remarkable biodiversity despite a large human population. Landmark milestones include the Wild Life (Protection) Act of 1972 (amended in 2022), Project Tiger (1973), Project Elephant (1992), and over 1,000 protected areas including national parks and sanctuaries.',
        hi: 'भारत ने वन्यजीव (संरक्षण) अधिनियम 1972 (2022 में संशोधित), प्रोजेक्ट टाइगर (1973), प्रोजेक्ट एलीफेंट (1992) और 1,000 से अधिक संरक्षित क्षेत्रों के माध्यम से अद्वितीय उदाहरण पेश किया है।',
      },
      {
        en: 'Within Bihar itself, Valmiki Tiger Reserve, Vikramshila Gangetic Dolphin Sanctuary, and Bhimbandh Wildlife Sanctuary showcase the state’s varied natural heritage.',
        hi: 'बिहार में वाल्मीकि टाइगर रिज़र्व, विक्रमशिला गंगा डॉल्फिन अभयारण्य और भीमबांध वन्यजीव अभयारण्य राज्य की समृद्ध प्राकृतिक विरासत को दर्शाते हैं।',
      },
    ],
    exampleTitle: {en: 'Role of Modern Zoos', hi: 'आधुनिक चिड़ियाघरों की भूमिका'},
    exampleText: {
      en: 'Accredited zoological facilities following Central Zoo Authority standards focus on education, veterinary research, and carefully managed conservation breeding — not mere entertainment.',
      hi: 'केंद्रीय चिड़ियाघर प्राधिकरण के मानकों पर आधारित आधुनिक प्राणी उद्यान शिक्षा, चिकित्सा शोध और संरक्षण प्रजनन पर केंद्रित होते हैं।',
    },
    keyTakeaway: {
      en: 'Strong laws and local pride have helped India lead global big-cat conservation.',
      hi: 'सशक्त कानून और सामुदायिक गर्व ने भारत को वैश्विक बाघ संरक्षण का अग्रणी बनाया है।',
    },
    iconKey: 'india',
  },
  {
    id: 'responsible-tourism',
    number: '08',
    title: {en: 'Responsible Safari Tourism', hi: 'ज़िम्मेदार सफ़ारी पर्यटन'},
    summary: {
      en: 'How we behave inside the safari bus shapes animal welfare and every visitor’s experience.',
      hi: 'सफ़ारी बस के अंदर हमारा शांत व्यवहार पशुओं के कल्याण और सबके अनुभव को बेहतर बनाता है।',
    },
    body: [
      {
        en: 'Animals have far sharper hearing and sight than humans. Sudden knocking on bus glass, loud shouting, flashing phone cameras, or tossing wrappers causes needless stress.',
        hi: 'जानवरों की सुनने की शक्ति मनुष्यों से बहुत तेज़ होती है। बस के शीशे खटखटाना, तेज़ चिल्लाना या फ़्लैश चलाना उन्हें अनावश्यक तनाव देता है।',
      },
      {
        en: 'Calm silence rewards everyone: relaxed animals display natural resting, grazing, and social behaviours that rushed noisy crowds miss.',
        hi: 'शांत रहने पर जानवर सहज व्यवहार करते हैं, जिससे आपको देखने का सबसे सुंदर और यादगार अनुभव मिलता है।',
      },
    ],
    exampleTitle: {en: 'Golden Bus Etiquette', hi: 'सफ़ारी के सुनहरे नियम'},
    exampleText: {
      en: 'Keep phones on silent, turn off camera flash, never tap on glass, carry every piece of litter back to exit bins, and keep seats clear for elderly visitors and children.',
      hi: 'फ़ोन साइलेंट रखें, फ़्लैश बंद रखें, शीशे न थपथपाएँ, कचरा बाहर न फेंकें और बुज़ुर्गों व बच्चों को खिड़की की सीट देने में सहयोग करें।',
    },
    keyTakeaway: {
      en: 'We are quiet guests inside an animal’s home.',
      hi: 'हम जानवरों के घर में शांत अतिथि बनकर आते हैं।',
    },
    iconKey: 'tourism',
  },
  {
    id: 'how-to-help',
    number: '09',
    title: {en: 'How Visitors Can Help', hi: 'आप कैसे मदद कर सकते हैं'},
    summary: {
      en: 'Small everyday habits at home protect wildlife far beyond the Rajgir hills.',
      hi: 'घर लौटने के बाद भी आपकी छोटी-छोटी आदतें वन्यजीवों की रक्षा कर सकती हैं।',
    },
    body: [
      {
        en: 'Conservation doesn’t end when the safari bus returns to the gate. Cutting single-use plastic keeps rivers clean for fish, birds, and Gangetic dolphins. Saving water and electricity reduces strain on shared landscapes.',
        hi: 'संरक्षण सफ़ारी समाप्त होते ही खत्म नहीं होता। एक बार इस्तेमाल होने वाले प्लास्टिक को कम करने से नदियाँ और पक्षी सुरक्षित रहते हैं।',
      },
      {
        en: 'Share accurate wildlife stories with children, plant native shade trees instead of invasive ornamentals, and support credible Indian conservation organizations.',
        hi: 'बच्चों को सही वन्यजीव कहानियाँ सुनाएँ, देशी वृक्ष लगाएँ और प्रामाणिक संरक्षण प्रयासों का समर्थन करें।',
      },
    ],
    exampleTitle: {en: 'Make a Personal Pledge', hi: 'अपना व्यक्तिगत संकल्प चुनें'},
    exampleText: {
      en: 'Use the interactive checklist below to record the simple conservation steps you promise to practice after your visit.',
      hi: 'अपनी यात्रा के बाद आप जिन आसान कदमों को अपनाना चाहते हैं, उन्हें नीचे चिह्नित करें।',
    },
    keyTakeaway: {
      en: 'Every informed visitor becomes an ambassador for India’s wild heritage.',
      hi: 'हर जागरूक यात्री भारत की प्राकृतिक विरासत का संरक्षक है।',
    },
    iconKey: 'action',
  },
];

export const VISITOR_PLEDGES = [
  {
    id: 'no-litter',
    en: 'Carry all bottles and wrappers out of natural and safari areas.',
    hi: 'सभी बोतलें और रैपर प्राकृतिक व सफ़ारी क्षेत्रों से बाहर कूड़ेदान में ही डालूँगा।',
  },
  {
    id: 'no-flash',
    en: 'Keep my camera flash off and voice calm near wild animals.',
    hi: 'वन्यजीवों के पास कैमरा फ़्लैश बंद रखूँगा और आवाज़ धीमी रखूँगा।',
  },
  {
    id: 'no-plastic',
    en: 'Reduce single-use plastics in my daily travel and home life.',
    hi: 'दैनिक जीवन और यात्रा में सिंगल-यूज़ प्लास्टिक का उपयोग कम करूँगा।',
  },
  {
    id: 'share-science',
    en: 'Share true wildlife facts and discourage myths or animal feeding.',
    hi: 'सही वन्यजीव जानकारी साझा करूँगा और जानवरों को बाहर का खाना नहीं दूँगा।',
  },
  {
    id: 'native-trees',
    en: 'Plant or care for native trees and water bowls for local birds.',
    hi: 'देशी पेड़ लगाऊँगा और स्थानीय पक्षियों के लिए पानी रखने का प्रयास करूँगा।',
  },
];

export const DAILY_FACTS: DailyFact[] = [
  {
    id: 'fact-1',
    fact: {
      en: 'Every Royal Bengal tiger carries a unique stripe pattern on its fur and underlying skin — no two tigers are alike.',
      hi: 'हर रॉयल बंगाल टाइगर की त्वचा पर धारियों का पैटर्न अद्वितीय होता है — कोई भी दो बाघ एक जैसे नहीं होते।',
    },
    source: 'IUCN / Wildlife Science',
  },
  {
    id: 'fact-2',
    fact: {
      en: 'Wild Asiatic lions survive today solely in the Gir forest landscape of Gujarat, making them one of Earth’s most geographically concentrated big cats.',
      hi: 'जंगल में एशियाई सिंह आज केवल गुजरात के गिर वन क्षेत्र में ही बचे हैं।',
    },
    source: 'IUCN Red List',
  },
  {
    id: 'fact-3',
    fact: {
      en: 'Sloth bear mothers carry their cubs on their shaggy backs for months, shielding them safely while foraging across forest floors.',
      hi: 'मादा स्लॉथ बियर सुरक्षा के लिए महीनों तक अपने शावकों को पीठ पर बैठाकर जंगल में घूमती है।',
    },
    source: 'IUCN Bear Specialist Group',
  },
  {
    id: 'fact-4',
    fact: {
      en: 'Despite being nicknamed the "blue bull," the nilgai is actually Asia’s largest antelope species.',
      hi: 'नाम में "गाय" होने के बावजूद नीलगाय वास्तव में एशिया का सबसे बड़ा मृग (एंटीलोप) है।',
    },
    source: 'IUCN Antelope Specialist Group',
  },
  {
    id: 'fact-5',
    fact: {
      en: 'Rajgir Zoo Safari is completely separate from Rajgir Nature Safari, which is home to the Glass Bridge and valley adventure zone.',
      hi: 'राजगीर ज़ू सफ़ारी, राजगीर नेचर सफ़ारी (ग्लास ब्रिज व एडवेंचर ज़ोन) से बिल्कुल अलग है।',
    },
    source: 'rajgirsafari.bihar.gov.in',
  },
  {
    id: 'fact-6',
    fact: {
      en: 'Chital keep their bright white spots throughout their entire lives — blending seamlessly into sunlit leaves on the forest floor.',
      hi: 'चीतल के शरीर पर सफेद चित्तियाँ जीवन भर बनी रहती हैं, जो जंगल की धूप-छांव में अद्भुत छलावरण बनाती हैं।',
    },
    source: 'IUCN Cervid Reference',
  },
];
