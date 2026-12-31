// Paraphrased outline of Annexure-II, TSPSC Notification No. 02/2024 (19 February 2024).
export type Unit = { title: string; lessons?: string[] };
export type Section = { title: string; units: Unit[] };
export type Paper = { slug: string; code: string; title: string; te: string; marks: number; stage: 'Prelims' | 'Mains'; note: string; sections: Section[] };

const u = (title: string, ...lessons: string[]): Unit => ({ title, lessons });

export const PAPERS: Paper[] = [
  { slug: 'prelims', code: 'Prelims', title: 'General Studies and Mental Ability', te: 'జనరల్ స్టడీస్', marks: 150, stage: 'Prelims',
    note: '150 objective questions in 2½ hours. Used only to shortlist for Mains.',
    sections: [{ title: 'The 13 topics', units: [
      u('Current affairs: regional, national and international', 'current-affairs-method'),
      u('International relations and events', 'india-and-the-world'),
      u('General science; India’s achievements in science and technology', 'indian-space-programme'),
      u('Environmental issues; disaster management', 'protected-areas-telangana'),
      u('Economic and social development of India', 'inflation-monetary-policy'),
      u('World, Indian and Telangana geography', 'godavari-krishna'),
      u('History and cultural heritage of India', 'revolt-of-1857'),
      u('Indian Constitution and polity', 'preamble', 'fundamental-rights'),
      u('Governance and public policy in India', 'good-governance'),
      u('Policies of Telangana State', 'telangana-policies'),
      u('Society, culture, heritage, arts and literature of Telangana', 'kakatiyas', 'satavahanas'),
      u('Social exclusion, rights issues and inclusive policies', 'social-inclusion'),
      u('Logical reasoning, analytical ability and data interpretation', 'averages-percentages'),
    ] }] },
  { slug: 'general-english', code: 'English', title: 'General English', te: 'జనరల్ ఇంగ్లీష్', marks: 150, stage: 'Mains',
    note: 'Qualifying paper at SSC (Class X) standard. Marks are not counted for ranking.',
    sections: [{ title: 'Skills tested', units: [
      u('Spotting errors: spelling and punctuation', 'english-spelling-punctuation'), u('Fill in the blanks: prepositions, conjunctions, verb tenses', 'english-blanks'),
      u('Rewriting sentences: active and passive voice, direct and reported speech, vocabulary', 'english-rewriting'), u('Jumbled sentences', 'english-jumbled'),
      u('Comprehension', 'english-comprehension'), u('Précis writing', 'english-precis'), u('Expansion', 'english-expansion'), u('Letter writing', 'english-letter') ] }] },
  { slug: 'paper-1', code: 'Paper I', title: 'General Essay', te: 'జనరల్ వ్యాసం', marks: 150, stage: 'Mains',
    note: 'Three essays, one from each section, 50 marks each.',
    sections: [
      { title: 'Section I', units: [u('Contemporary social issues and social problems', 'essay-social-issues'), u('Issues of economic growth and justice', 'essay-growth-justice')] },
      { title: 'Section II', units: [u('Dynamics of Indian politics', 'essay-indian-politics'), u('Historical and cultural heritage of India', 'essay-heritage')] },
      { title: 'Section III', units: [u('Developments in science and technology', 'indian-space-programme'), u('Education and human resource development', 'essay-education')] } ] },
  { slug: 'paper-2', code: 'Paper II', title: 'History, Culture and Geography', te: 'చరిత్ర, సంస్కృతి, భూగోళశాస్త్రం', marks: 150, stage: 'Mains', note: 'Three sections of five units each.',
    sections: [
      { title: 'History and culture of India (special reference to 1757–1947)', units: [
        u('Early civilisations, Buddhism, Jainism, Mauryan, Satavahana and Gupta society', 'satavahanas'),
        u('Advent of Islam, Bhakti and Sufi movements, Kakatiyas, Vijayanagara, Delhi Sultans and Mughals', 'kakatiyas'),
        u('British rule: wars, land revenue, deindustrialisation, railways', 'british-rule-economy'),
        u('Anti-British revolts, 1857, rise of nationalism, social reform and anti-caste movements', 'revolt-of-1857'),
        u('Phases of the freedom struggle, popular movements, communalism and partition', 'freedom-struggle') ] },
      { title: 'History and cultural heritage of Telangana', units: [
        u('Ancient Telangana: Satavahanas, Ikshvakus, Vishnukundins, Jainism and Buddhism', 'satavahanas'),
        u('Medieval Telangana: Kakatiyas, Velamas, Qutb Shahis', 'kakatiyas'),
        u('Asaf Jahi rule: Salar Jung’s reforms, land tenures, 1857 in Hyderabad', 'revolt-of-1857'),
        u('Socio-cultural awakening: library, literary, reform, Dalit and women’s movements', 'telangana-awakening'),
        u('People’s movements, Adivasi revolts, armed struggle, police action and integration', 'peoples-movements-hyderabad') ] },
      { title: 'Geography of India and Telangana', units: [
        u('India’s physical setting: monsoon, soils, vegetation, minerals, energy, water', 'india-physical-setting'),
        u('Agriculture, irrigation, industry, transport, population and urbanisation', 'india-agriculture-industry-cities'),
        u('Telangana: physical setting, resources and power projects', 'godavari-krishna'),
        u('Telangana: agriculture, irrigation, industry, transport and tribal areas', 'godavari-krishna'),
        u('Urbanisation in Telangana and the growth of Hyderabad', 'hyderabad-urban-growth') ] } ] },
  { slug: 'paper-3', code: 'Paper III', title: 'Indian Society, Constitution and Governance', te: 'భారత సమాజం, రాజ్యాంగం, పాలన', marks: 150, stage: 'Mains', note: 'Three sections of five units each.',
    sections: [
      { title: 'Indian society, structure, issues and social movements', units: [
        u('Features of Indian society: family, caste, tribe, religion, language', 'indian-society'), u('Vulnerable and excluded groups', 'social-inclusion'),
        u('Social issues: poverty, unemployment, communalism, displacement, migration', 'social-issues-india'), u('Social issues and movements in Telangana', 'telangana-social-issues'),
        u('Social policies and welfare programmes', 'telangana-policies', 'social-inclusion') ] },
      { title: 'Constitution of India', units: [
        u('Evolution, philosophy, Preamble, basic structure and amendments', 'preamble'),
        u('Fundamental Rights, Directive Principles and Fundamental Duties', 'fundamental-rights'),
        u('Parliamentary system: executive and legislature, Union and States', 'parliament-and-executive'), u('Judiciary, judicial review and accountability', 'judiciary'),
        u('Federalism, local self-government and inter-state disputes', 'federalism-local-government') ] },
      { title: 'Governance', units: [
        u('Good governance, e-governance, Union institutions and constitutional bodies', 'good-governance'), u('State and district administration, local governance and finance', 'state-district-administration'),
        u('Development programmes, poverty alleviation and rights', 'development-programmes-rights'), u('Civil society, public-private partnership and CSR', 'civil-society-ppp-csr'),
        u('Ethics, accountability, anti-corruption bodies, RTI and administrative reform', 'good-governance') ] } ] },
  { slug: 'paper-4', code: 'Paper IV', title: 'Economy and Development', te: 'ఆర్థిక వ్యవస్థ, అభివృద్ధి', marks: 150, stage: 'Mains', note: 'Three sections of five units each.',
    sections: [
      { title: 'Indian economy and development', units: [
        u('National income: concepts and growth', 'national-income'), u('Poverty and unemployment', 'poverty-unemployment'), u('Money, banking and RBI credit regulation', 'inflation-monetary-policy'),
        u('Public finance, taxation, budget, fiscal and monetary policy', 'inflation-monetary-policy'), u('Planning, NITI Aayog, liberalisation and globalisation', 'planning-and-reforms') ] },
      { title: 'Telangana economy', units: [
        u('Economy under Hyderabad State and united Andhra Pradesh', 'telangana-economy-history'), u('Human resources: population, literacy, health and education', 'telangana-human-resources'),
        u('Land reforms', 'land-reforms-telangana'), u('Agriculture, irrigation, credit and cooperatives', 'telangana-agriculture'), u('Industry, services, MSMEs and ICT policy', 'telangana-industry-services') ] },
      { title: 'Development and environmental problems', units: [
        u('Environment and development; environmental policy', 'environment-and-development'), u('Natural resources: forests, water, land and mining', 'natural-resources'),
        u('Ecosystems and biodiversity', 'protected-areas-telangana'), u('Pollution and solid waste management', 'pollution-and-waste'), u('Climate change and sustainable development', 'climate-change') ] } ] },
  { slug: 'paper-5', code: 'Paper V', title: 'Science & Technology and Data Interpretation', te: 'శాస్త్ర సాంకేతికత, దత్తాంశ విశ్లేషణ', marks: 150, stage: 'Mains', note: 'Three sections of five units each.',
    sections: [
      { title: 'Role and impact of science and technology', units: [
        u('Emerging areas; science, technology and national development', 'science-and-development'), u('National policy, ICT, robotics and nanotechnology', 'digital-technologies'),
        u('Indian space programme and its applications', 'indian-space-programme'), u('Space applications in education, agriculture and disaster management', 'indian-space-programme'),
        u('Energy resources and energy security', 'energy-security') ] },
      { title: 'Modern trends in the application of science', units: [
        u('Crop science and uses of plants', 'crop-science'), u('Biotechnology: genetic engineering and stem cells', 'biotechnology'), u('Food biotechnology, organic farming and safe water', 'food-and-safe-water'),
        u('Microbial infections and prevention', 'infections-and-prevention'), u('Vaccines and immunity', 'vaccines-immunity') ] },
      { title: 'Data interpretation and problem solving', units: [
        u('Charts and graphs: drawing conclusions', 'charts-and-graphs'), u('Tables, probability and logical reasoning', 'tables-probability-logic'),
        u('Series, averages, number systems, ratio, profit and loss', 'averages-percentages'), u('Time and work, speed and distance, simple interest', 'time-work-speed-interest'),
        u('Decision making and problem solving', 'decision-making') ] } ] },
  { slug: 'paper-6', code: 'Paper VI', title: 'Telangana Movement and State Formation', te: 'తెలంగాణ ఉద్యమం, రాష్ట్ర ఆవిర్భావం', marks: 150, stage: 'Mains', note: 'Three sections of five units each.',
    sections: [
      { title: 'The idea of Telangana (1948–1970)', units: [
        u('Historical background, Mulki and non-Mulki, merger into India', 'mulki-and-merger'), u('1952 Mulki agitation and the States Reorganisation Commission', 'gentlemens-agreement-1969'),
        u('Formation of Andhra Pradesh, Gentlemen’s Agreement and its violation', 'gentlemens-agreement-1969'),
        u('Employment grievances, Kothagudem protests and the 1969 agitation', 'gentlemens-agreement-1969'), u('Telangana Praja Samithi, All-Party Accord, G.O. 36, eight-point and five-point formulas', 'gentlemens-agreement-1969') ] },
      { title: 'Mobilisational phase (1971–1990)', units: [
        u('Mulki rulings, Jai Andhra, Six-Point Formula, Article 371-D and G.O. 610', 'six-point-formula'), u('Naxalite movement, anti-landlord struggles and Adivasi resistance', 'peasant-adivasi-struggles'),
        u('Regional parties, identity and culture debates', 'regional-parties-culture'), u('Liberalisation, disparities, Madiga and Tudum Debba movements, agrarian crisis', 'reforms-and-new-movements'), u('Telangana identity and growing unrest', 'quest-for-identity') ] },
      { title: 'Towards formation of Telangana State (1991–2014)', units: [
        u('Civil society and intellectual mobilisation', 'civil-society-1990s'), u('TRS founded, alliances, committees and the JAC', 'telangana-state-formation'),
        u('Role of parties and social groups; protests and sacrifices', 'telangana-state-formation'), u('Cultural revival and mass mobilisation', 'telangana-state-formation'),
        u('Srikrishna Committee, Parliament and the Reorganisation Act, 2014', 'telangana-state-formation') ] } ] },
];
export const paperBySlug = (s: string) => PAPERS.find((p) => p.slug === s);
export const lessonsIn = (p: Paper) => [...new Set(p.sections.flatMap((s) => s.units.flatMap((x) => x.lessons ?? [])))];
export const unitCount = (p: Paper) => p.sections.reduce((n, s) => n + s.units.length, 0);
