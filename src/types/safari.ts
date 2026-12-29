export type Language = 'en' | 'hi';

export interface LocalizedText {
  en: string;
  hi: string;
}

export type TaxonomicCategory = 'mammal' | 'bird' | 'reptile';

export type IUCNStatusCode =
  | 'EN'
  | 'VU'
  | 'NT'
  | 'LC'
  | 'DD'
  | 'NE';

export type VerificationStatus =
  | 'verified_official'
  | 'verified_secondary'
  | 'needs_verification';

export interface SourceReference {
  title: string;
  organization: string;
  url?: string;
  date?: string;
  note?: LocalizedText;
}

export interface SpeciesRecord {
  id: string;
  commonNameEn: string;
  commonNameHi: string;
  scientificName: string;
  category: TaxonomicCategory;
  taxonomicClassification: {
    className: LocalizedText;
    order: LocalizedText;
    family: LocalizedText;
    subfamilyOrGenus: LocalizedText;
  };
  family: string;
  iucnStatus: IUCNStatusCode;
  iucnAssessmentDate: string;
  indianLegalStatus: LocalizedText;
  indianLegalVerified: boolean;
  citesAppendix: LocalizedText;
  citesVerified: boolean;
  range: LocalizedText;
  habitat: LocalizedText;
  diet: LocalizedText;
  physicalCharacteristics: LocalizedText;
  behaviour: LocalizedText;
  reproduction: LocalizedText;
  lifespanWild: LocalizedText;
  lifespanCaptivity: LocalizedText;
  ecologicalRole: LocalizedText;
  threats: LocalizedText;
  conservation: LocalizedText;
  interestingFacts: LocalizedText[];
  shortIntro: LocalizedText;
  rajgirNote: LocalizedText;
  zoneAssociation: string[];
  image?: string;
  imageAlt: LocalizedText;
  illustrationKey?:
    | 'sambar'
    | 'blackbuck'
    | 'hog_deer'
    | 'barking_deer'
    | 'wild_boar'
    | 'nilgai'
    | 'scarlet_macaw'
    | 'black_swan';
  imageCredit?: LocalizedText;
  sources: SourceReference[];
  verificationStatus: VerificationStatus;
  featured?: boolean;
}

export interface SafariZoneRecord {
  id: string;
  orderIndex: number;
  zoneType: 'vehicle_safari' | 'walk_through';
  officialName: string;
  displayNameEn: string;
  displayNameHi: string;
  subtitleEn: string;
  subtitleHi: string;
  descriptionEn: string;
  descriptionHi: string;
  habitatHighlights: LocalizedText[];
  observationTips: LocalizedText[];
  speciesIds: string[];
  image?: string;
  imageAlt: LocalizedText;
  illustrationKey?: 'aviary';
  areaNote?: LocalizedText;
  source: SourceReference;
  verificationStatus: VerificationStatus;
}

export interface QuizQuestion {
  id: string;
  topic: 'species' | 'habitat' | 'conservation';
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
  sourceLabel: string;
}

export interface ConservationChapter {
  id: string;
  number: string;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText[];
  exampleTitle: LocalizedText;
  exampleText: LocalizedText;
  keyTakeaway: LocalizedText;
  iconKey:
    | 'biodiversity'
    | 'balance'
    | 'habitat'
    | 'conflict'
    | 'trafficking'
    | 'endangered'
    | 'india'
    | 'tourism'
    | 'action';
}

export interface DailyFact {
  id: string;
  fact: LocalizedText;
  source: string;
}

export interface PassportProgress {
  exploredZoneIds: string[];
  discoveredSpeciesIds: string[];
  completedQuizBestScore: number | null;
  completedQuizTotal: number | null;
  quizAttempts: number;
  readConservationIds: string[];
  visitorPledges: string[];
  currentVisitingZoneId: string | null;
  lastUpdated: string;
}
