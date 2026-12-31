import type { Mcq } from './lessons';
export type Article = {
  slug: string; title: string; summary: string; explanation: string; background: string; facts: string[]; exam: string; syllabus: string;
  category: string; region: 'Telangana' | 'National' | 'International'; date: string; checked?: string; /** When it appeared on the site. */ at?: string;
  source: { name: string; url: string }; official: boolean; lesson?: string; mcqs?: Mcq[];
};
export const CATEGORIES = ['Telangana government', 'Central government', 'Government schemes', 'Economy', 'Banking', 'International', 'National', 'Science and technology', 'Environment', 'Awards', 'Sports', 'Appointments', 'Important days', 'Education', 'TGPSC', 'Reports and indexes'];
const cabinet = { name: 'PIB, Cabinet decisions', url: 'https://www.pib.gov.in/EventDetail.aspx?ID=1234&reg=3&lang=1' };
export const ARTICLES: Article[] = [
  { slug: 'hyderabad-vijayawada-nh65-six-lane', title: 'Union Cabinet clears six-laning of the Hyderabad–Vijayawada highway', date: '2026-12-24', checked: '2026-12-30', at: '2026-12-30T10:47:35+05:30',
    category: 'Central government', region: 'Telangana', official: true, source: cabinet,
    summary: 'The Hyderabad–Vijayawada section of NH-65, 226.30 km long, will be widened to six lanes at a capital cost of ₹10,287.08 crore.',
    explanation: 'The project will run on the build-operate-transfer (toll) model. A private company raises the money, builds the road, collects tolls for a fixed period and then hands the road back.',
    background: 'NH-65 links Hyderabad with Vijayawada and is a main freight route between Telangana and Andhra Pradesh. In BOT (toll) projects the private partner carries most of the traffic risk.',
    facts: ['Highway: NH-65', 'Length: 226.30 km', 'Mode: BOT (Toll)', 'Capital cost: ₹10,287.08 crore', 'States: Telangana and Andhra Pradesh'],
    exam: 'Useful for Paper IV on infrastructure and Paper III on public-private partnership.', syllabus: 'Paper III, Governance, Unit 4; Paper II, Geography, Unit 4',
    mcqs: [{ q: 'In the BOT (Toll) model, how does the private partner mainly recover its investment?', o: ['Fixed annuity from the government', 'Tolls collected from road users', 'A share of State GST', 'Sale of the road'], a: 1, why: 'Under BOT (Toll) the concessionaire collects tolls. In the annuity model, the government makes fixed payments instead.' }] },
  { slug: 'sagarmala-2-0', title: 'Sagarmala 2.0 approved for ten years', date: '2026-12-09', checked: '2026-12-30', at: '2026-12-30T10:47:35+05:30', category: 'Government schemes', region: 'National', official: true, source: cabinet,
    summary: 'The Cabinet approved a second phase of the port-led development programme, with an outlay of about ₹8,872 crore for 2026-27 to 2035-36.',
    explanation: 'Sagarmala aims to cut the cost of moving goods by improving ports, linking them to industry and developing coastal areas.',
    background: 'The first phase of Sagarmala was launched in 2015. It covered port modernisation, port connectivity, port-linked industry and coastal community development.',
    facts: ['Outlay: about ₹8,872 crore', 'Period: 2026-27 to 2035-36', 'Ministry: Ports, Shipping and Waterways'],
    exam: 'Prelims often asks for the ministry and purpose of a scheme. Mains can link it with logistics cost and exports.', syllabus: 'Paper IV, Indian Economy, Unit 5' },
  { slug: 'heritage-ppp-policy', title: 'National policy for public-private partnership in heritage', date: '2026-12-09', checked: '2026-12-30', at: '2026-12-30T10:47:35+05:30', category: 'National', region: 'National', official: true, source: cabinet,
    summary: 'The Union Cabinet approved a National Policy for Heritage Public-Private Partnerships.',
    explanation: 'The policy sets a national approach to bringing private partners into the heritage sector. Read the full release for the terms before quoting details.',
    background: 'Article 49 directs the State to protect monuments of national importance. Article 51A(f) makes it a duty of citizens to value and preserve the country’s composite culture.',
    facts: ['Approved by: Union Cabinet', 'Date: 9 December 2026', 'Related Articles: 49 and 51A(f)'],
    exam: 'A good essay link between culture, governance and private participation.', syllabus: 'Paper I, Section II; Paper III, Governance, Unit 4' },
  { slug: 'telangana-13-sector-policies', title: 'Telangana Cabinet approves 13 sector policies', date: '2026-12-06', checked: '2026-12-30', at: '2026-12-30T10:47:35+05:30', category: 'Telangana government', region: 'Telangana', official: false,
    source: { name: 'Deccan Herald', url: 'https://www.deccanherald.com/india/telangana/telangana-cabinet-approves-13-policies-aimed-at-generating-11-lakh-job-opportunities-4244479' },
    summary: 'The State Cabinet cleared 13 policies covering industry and IT, including aerospace, defence, space technology, textiles and drones, just before the Invest Telangana Global Summit.',
    explanation: 'The government has linked the policies to a goal of about 11 lakh jobs. This is a target set by the government, not a result.',
    background: 'Telangana’s earlier industrial framework, TS-iPASS, dates from 2014 and is based on time-bound clearances through a single window.',
    facts: ['Policies approved: 13', 'Date: 6 December 2026', 'Stated target: about 11 lakh jobs', 'Event: Invest Telangana Global Summit, Bharat Future City'],
    exam: 'Relevant to State policies in Prelims and to industry in Paper IV. Quote targets as targets.', syllabus: 'Prelims topic 10; Paper IV, Telangana Economy, Unit 5' },
  { slug: 'rbi-repo-rate-december-2026', title: 'RBI raises the repo rate to 6.00 per cent', date: '2026-12-04', checked: '2026-12-30', at: '2026-12-30T10:47:35+05:30', category: 'Banking', region: 'National', official: false, lesson: 'inflation-monetary-policy',
    source: { name: 'The Statesman', url: 'https://www.thestatesman.com/business/rbi-monetary-policy-december-2026-repo-rate-raised-by-50-bps-to-6-gdp-forecast-upgraded-1503670520.html' },
    summary: 'The Monetary Policy Committee raised the policy repo rate by 50 basis points to 6.00 per cent, its second increase in a row.',
    explanation: 'Higher policy rates make borrowing dearer. The aim is to slow spending so that inflation returns to the 4 per cent target.',
    background: 'The first increase, of 25 basis points, came in October 2026. Before that the RBI had cut rates by 125 basis points in 2025.',
    facts: ['Repo rate: 6.00 per cent', 'Standing deposit facility: 5.75 per cent', 'Marginal standing facility and Bank Rate: 6.25 per cent', 'Growth forecast for 2026-27: raised to 7.5 per cent'],
    exam: 'Remember the current repo rate, who sets it and how it works.', syllabus: 'Prelims topic 5; Paper IV, Indian Economy, Units 3 and 4',
    mcqs: [{ q: 'After the December 2026 decision, what is the policy repo rate?', o: ['5.50 per cent', '5.75 per cent', '6.25 per cent', '6.00 per cent'], a: 3, why: 'It rose by 50 basis points from 5.50 to 6.00 per cent. 5.75 is the SDF rate and 6.25 the MSF rate.' }] },
  { slug: 'high-court-upholds-group-1-results', title: 'High Court upholds the 2024 Group 1 Mains results', date: '2026-02-05', checked: '2026-12-30', at: '2026-12-30T10:47:35+05:30', category: 'TGPSC', region: 'Telangana', official: false,
    source: { name: 'Telangana Today', url: 'https://telanganatoday.com/tgpsc-group-i-results-valid-rules-telangana-high-court' },
    summary: 'A Division Bench allowed TGPSC’s appeals and set aside a single-judge order that had directed re-evaluation of the Mains papers.',
    explanation: 'The Bench held that no systemic failure or malpractice had been proved and that the Commission could follow its own fair procedure for valuation.',
    background: 'The case concerned Notification No. 02/2024 for 563 posts. The single-judge order came in September 2025.',
    facts: ['Notification: 02/2024', 'Judgment: 5 February 2026', 'Bench: Chief Justice Aparesh Kumar Singh and Justice G. M. Mohiuddin'],
    exam: 'Helps with the role of Public Service Commissions (Articles 315–323) and judicial review.', syllabus: 'Paper III, Constitution, Unit 4; Governance, Unit 1' },
];
