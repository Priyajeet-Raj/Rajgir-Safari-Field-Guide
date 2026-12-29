import {QuizQuestion} from '../types/safari';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'species',
    question: {
      en: 'Which distinctive physical feature helps distinguish an Asiatic lion from an African lion?',
      hi: 'कौन-सी विशिष्ट शारीरिक पहचान एशियाई सिंह को अफ्रीकी सिंह से अलग करती है?',
    },
    options: [
      {en: 'Vertical black stripes on its legs', hi: 'पैरों पर खड़ी काली धारियाँ'},
      {en: 'A prominent fold of skin along the belly and sparser mane', hi: 'पेट पर लंबी त्वचा की तह और अपेक्षाकृत हल्की अयाल'},
      {en: 'White spots on its back as an adult', hi: 'वयस्क होने पर पीठ पर सफेद चित्तियाँ'},
      {en: 'Absence of a tail tuft', hi: 'पूँछ के सिरे पर बालों के गुच्छे का न होना'},
    ],
    correctIndex: 1,
    explanation: {
      en: 'Asiatic lions typically show a longitudinal belly skin fold and males carry a sparser, darker mane that leaves their ears visible.',
      hi: 'एशियाई सिंह के पेट के नीचे त्वचा की एक स्पष्ट तह होती है और नर की हल्की अयाल के कारण उसके कान दिखाई देते हैं।',
    },
    sourceLabel: 'IUCN / Natural History',
  },
  {
    id: 'q2',
    topic: 'conservation',
    question: {
      en: 'Where does the world’s only wild population of Asiatic lions live today?',
      hi: 'आज दुनिया में एशियाई सिंहों की एकमात्र जंगली आबादी कहाँ पाई जाती है?',
    },
    options: [
      {en: 'Sundarbans Mangrove Forest, West Bengal', hi: 'सुंदरबन मैंग्रोव वन, पश्चिम बंगाल'},
      {en: 'Gir Forest landscape, Gujarat', hi: 'गिर वन क्षेत्र, गुजरात'},
      {en: 'Kaziranga National Park, Assam', hi: 'काज़ीरंगा राष्ट्रीय उद्यान, असम'},
      {en: 'Valmiki Tiger Reserve, Bihar', hi: 'वाल्मीकि टाइगर रिज़र्व, बिहार'},
    ],
    correctIndex: 1,
    explanation: {
      en: 'Today, wild Asiatic lions survive solely in Gujarat’s Gir forest and surrounding Saurashtra landscape.',
      hi: 'आज जंगली एशियाई सिंह केवल गुजरात के गिर वन और आसपास के सौराष्ट्र क्षेत्र में ही बचे हैं।',
    },
    sourceLabel: 'IUCN Red List',
  },
  {
    id: 'q3',
    topic: 'species',
    question: {
      en: 'What is the primary food that sloth bears evolved special claws and flexible lips to eat?',
      hi: 'स्लॉथ बियर के लंबे पंजे और लचीले होंठ मुख्य रूप से किस भोजन के लिए अनुकूलित हैं?',
    },
    options: [
      {en: 'Fresh river fish', hi: 'ताज़ी नदी की मछलियाँ'},
      {en: 'Termites, ants, and seasonal fruits', hi: 'दीमक, चींटियाँ और मौसमी फल'},
      {en: 'Deer and wild boar', hi: 'हिरण और जंगली सुअर'},
      {en: 'Tall bamboo shoots exclusively', hi: 'केवल ऊँची बाँस की कोपलें'},
    ],
    correctIndex: 1,
    explanation: {
      en: 'Sloth bears use curved claws to open termite mounds and flexible lips (missing upper front incisors) to suck up insects loudly.',
      hi: 'स्लॉथ बियर अपने मुड़े पंजों से दीमक के टीले खोलकर और लचीले होंठों से दीमक व चींटियों को खींचकर खाते हैं।',
    },
    sourceLabel: 'IUCN Bear Specialist Group',
  },
  {
    id: 'q4',
    topic: 'species',
    question: {
      en: 'Which small Indian deer is widely known for its loud dog-like warning bark?',
      hi: 'कौन-सा छोटा भारतीय हिरण कुत्ते के भौंकने जैसी तेज़ चेतावनी आवाज़ के लिए जाना जाता है?',
    },
    options: [
      {en: 'Blackbuck', hi: 'कृष्णमृग (काला हिरण)'},
      {en: 'Nilgai', hi: 'नीलगाय'},
      {en: 'Barking Deer (Indian Muntjac)', hi: 'काकड़ (बार्किंग डियर)'},
      {en: 'Hog Deer', hi: 'पाड़ा (हॉग डियर)'},
    ],
    correctIndex: 2,
    explanation: {
      en: 'The Indian muntjac, or "kakar," repeats a sharp barking alarm call for several minutes when sensing predators.',
      hi: 'काकड़ या बार्किंग डियर शिकारी की आहट मिलने पर कई मिनट तक तीखी भौंकने जैसी आवाज़ निकालता है।',
    },
    sourceLabel: 'Natural History Reference',
  },
  {
    id: 'q5',
    topic: 'species',
    question: {
      en: 'In animal classification, what is the nilgai ("blue bull") actually?',
      hi: 'वर्गीकरण की दृष्टि से नीलगाय वास्तव में क्या है?',
    },
    options: [
      {en: 'A species of wild cow', hi: 'जंगली गाय की एक प्रजाति'},
      {en: 'Asia’s largest antelope', hi: 'एशिया का सबसे बड़ा मृग (एंटीलोप)'},
      {en: 'A large spotted deer', hi: 'एक बड़ा चित्तीदार हिरण'},
      {en: 'A forest buffalo', hi: 'एक जंगली भैंसा'},
    ],
    correctIndex: 1,
    explanation: {
      en: 'Despite its name, Boselaphus tragocamelus is Asia’s largest antelope, not cattle.',
      hi: 'नाम में "गाय" होने के बावजूद नीलगाय एशिया का सबसे बड़ा मृग (एंटीलोप) है।',
    },
    sourceLabel: 'IUCN Red List',
  },
  {
    id: 'q6',
    topic: 'habitat',
    question: {
      en: 'How does the Rajgir Zoo Safari differ from the nearby Rajgir Nature Safari?',
      hi: 'राजगीर ज़ू सफ़ारी पास स्थित राजगीर नेचर सफ़ारी से किस प्रकार भिन्न है?',
    },
    options: [
      {en: 'They are exactly the same attraction under two names', hi: 'दोनों एक ही स्थान के दो नाम हैं'},
      {en: 'Zoo Safari features large wildlife enclosures & aviary; Nature Safari hosts the Glass Bridge and adventure zone', hi: 'ज़ू सफ़ारी में वन्यजीव ज़ोन व एवियरी हैं; नेचर सफ़ारी में ग्लास ब्रिज व एडवेंचर ज़ोन हैं'},
      {en: 'Nature Safari holds the lions and tigers', hi: 'नेचर सफ़ारी में सिंह और बाघ रहते हैं'},
      {en: 'Zoo Safari is only for overnight camping', hi: 'ज़ू सफ़ारी केवल रात के कैंपिंग के लिए है'},
    ],
    correctIndex: 1,
    explanation: {
      en: 'The official Bihar portal operates Rajgir Zoo Safari (wildlife enclosures) separately from Rajgir Nature Safari (adventure bridge & valley activities).',
      hi: 'बिहार सरकार का आधिकारिक पोर्टल राजगीर ज़ू सफ़ारी (वन्यजीव ज़ोन) और नेचर सफ़ारी (ग्लास ब्रिज व एडवेंचर) को अलग-अलग संचालित करता है।',
    },
    sourceLabel: 'rajgirsafari.bihar.gov.in',
  },
  {
    id: 'q7',
    topic: 'conservation',
    question: {
      en: 'According to the IUCN Red List assessment (published 2022), what is the global status of the Tiger (Panthera tigris)?',
      hi: 'IUCN रेड लिस्ट (2022 में प्रकाशित) के अनुसार बाघ की वैश्विक संरक्षण स्थिति क्या है?',
    },
    options: [
      {en: 'Least Concern (LC)', hi: 'कम चिंताजनक (LC)'},
      {en: 'Endangered (EN)', hi: 'संकटग्रस्त (EN)'},
      {en: 'Extinct in the Wild (EW)', hi: 'जंगल में विलुप्त (EW)'},
      {en: 'Data Deficient (DD)', hi: 'आंकड़े अपर्याप्त (DD)'},
    ],
    correctIndex: 1,
    explanation: {
      en: 'Panthera tigris is classified as Endangered (EN) globally, though dedicated protection in India has helped stabilize key reserves.',
      hi: 'बाघ वैश्विक स्तर पर संकटग्रस्त (EN) श्रेणी में है, हालाँकि भारत के संरक्षण प्रयासों से कई रिज़र्वों में सुधार हुआ है।',
    },
    sourceLabel: 'IUCN Red List 2022',
  },
  {
    id: 'q8',
    topic: 'species',
    question: {
      en: 'Why do chital (spotted deer) often graze right beneath trees occupied by Hanuman langurs?',
      hi: 'चीतल (चित्तीदार हिरण) अक्सर लंगूरों वाले पेड़ों के नीचे क्यों चरते हैं?',
    },
    options: [
      {en: 'To imitate langur climbing', hi: 'लंगूरों की तरह पेड़ पर चढ़ना सीखने के लिए'},
      {en: 'For dropped fruits/leaves and early predator warnings from treetops', hi: 'पेड़ों से गिरे फल खाने और शिकारियों की समय पर चेतावनी पाने के लिए'},
      {en: 'To compete for shade during night', hi: 'रात में छाया पाने के लिए'},
      {en: 'Because langurs defend them physically', hi: 'क्योंकि लंगूर शिकारियों से लड़ते हैं'},
    ],
    correctIndex: 1,
    explanation: {
      en: 'Langurs spot big cats early from high branches while dropping fresh leaves and fruit — creating a classic forest partnership.',
      hi: 'लंगूर ऊँचाई से बाघ या तेंदुए को जल्दी देख लेते हैं और नीचे पत्तियाँ व फल भी गिराते हैं, जिससे दोनों को लाभ होता है।',
    },
    sourceLabel: 'Forest Ecology Research',
  },
  {
    id: 'q9',
    topic: 'habitat',
    question: {
      en: 'Which tree species is characteristic of the dry-deciduous hills surrounding Rajgir?',
      hi: 'राजगीर की शुष्क-पर्णपाती पहाड़ियों में कौन-सा वृक्ष प्रमुख रूप से पाया जाता है?',
    },
    options: [
      {en: 'Sal (Shorea robusta)', hi: 'साल (Shorea robusta)'},
      {en: 'Red Mangrove', hi: 'लाल मैंग्रोव'},
      {en: 'Arctic Willow', hi: 'आर्कटिक विलो'},
      {en: 'Coconut Palm', hi: 'नारियल का पेड़'},
    ],
    correctIndex: 0,
    explanation: {
      en: 'Dry-deciduous mixed forests around Rajgir are dominated by native species including Sal, bamboo, Khair, Mahua, and Bael.',
      hi: 'राजगीर के आसपास के जंगलों में साल, बाँस, खैर, महुआ और बेल जैसे देशी वृक्ष प्रमुख हैं।',
    },
    sourceLabel: 'Bihar Forest Dept. Flora Notes',
  },
  {
    id: 'q10',
    topic: 'conservation',
    question: {
      en: 'What is the most responsible thing to do if a leopard or tiger rests far away while your safari bus stops?',
      hi: 'यदि सफ़ारी बस रुकने पर बाघ या तेंदुआ थोड़ी दूर आराम कर रहा हो, तो सबसे ज़िम्मेदार व्यवहार क्या है?',
    },
    options: [
      {en: 'Tap firmly on the bus window to make it look up', hi: 'ध्यान खींचने के लिए बस के शीशे को ज़ोर से थपथपाएँ'},
      {en: 'Use bright camera flash to light its coat', hi: 'चमकदार कैमरा फ़्लैश चलाएँ'},
      {en: 'Stay quiet, turn flash off, and observe patiently', hi: 'शांत रहें, फ़्लैश बंद रखें और धैर्य से देखें'},
      {en: 'Play loud animal sounds from a phone', hi: 'फ़ोन से जानवरों की तेज़ आवाज़ चलाएँ'},
    ],
    correctIndex: 2,
    explanation: {
      en: 'Wildlife deserves calm respect. Loud tapping or flash photography causes stress and disturbs natural behaviour.',
      hi: 'शोर या फ़्लैश वन्यजीवों को तनाव देते हैं। शांत रहकर ही हम प्रकृति का सम्मान और सच्चा आनंद ले सकते हैं।',
    },
    sourceLabel: 'Responsible Safari Etiquette',
  },
  {
    id: 'q11',
    topic: 'species',
    question: {
      en: 'What makes a blackbuck’s spiral horns different from the antlers of chital or sambar?',
      hi: 'कृष्णमृग (काले हिरण) के घुमावदार सींग चीतल या सांभर के सींगों से किस प्रकार अलग हैं?',
    },
    options: [
      {en: 'Blackbuck horns are permanent and never shed', hi: 'कृष्णमृग के सींग स्थायी होते हैं और कभी नहीं झड़ते'},
      {en: 'Blackbuck horns regrow every month', hi: 'कृष्णमृग के सींग हर महीने बदलते हैं'},
      {en: 'Only female blackbucks grow spiral horns', hi: 'केवल मादा कृष्णमृग में सींग होते हैं'},
      {en: 'They are hollow glass structures', hi: 'ये खोखले होते हैं'},
    ],
    correctIndex: 0,
    explanation: {
      en: 'Antelope horns are permanent keratin sheaths growing over a bony core; deer antlers are bone that sheds and regrows annually.',
      hi: 'मृगों (एंटीलोप) के सींग स्थायी होते हैं, जबकि हिरणों के सींग हर साल झड़कर नए उगते हैं।',
    },
    sourceLabel: 'Mammalogy Reference',
  },
  {
    id: 'q12',
    topic: 'conservation',
    question: {
      en: 'Which landmark Indian law received a major structural amendment in 2022 reducing six schedules to four?',
      hi: 'किस प्रमुख भारतीय कानून में 2022 का संशोधन हुआ, जिसमें छह अनुसूचियों को घटाकर चार किया गया?',
    },
    options: [
      {en: 'Motor Vehicles Act, 1988', hi: 'मोटर वाहन अधिनियम, 1988'},
      {en: 'Wild Life (Protection) Act, 1972', hi: 'वन्यजीव (संरक्षण) अधिनियम, 1972'},
      {en: 'Copyright Act, 1957', hi: 'कॉपीराइट अधिनियम, 1957'},
      {en: 'Indian Telegraph Act, 1885', hi: 'भारतीय तार अधिनियम, 1885'},
    ],
    correctIndex: 1,
    explanation: {
      en: 'The Wild Life (Protection) Amendment Act, 2022 (effective April 2023) streamlined the schedules to four, adding Schedule IV for CITES specimens.',
      hi: 'वन्यजीव (संरक्षण) संशोधन अधिनियम, 2022 ने अनुसूचियों को व्यवस्थित कर चार कर दिया और CITES के लिए अनुसूची IV जोड़ी।',
    },
    sourceLabel: 'Wild Life (Protection) Act, 1972',
  },
];
