import { lexicalDoc, lexicalFromParagraphs as paras } from '../../src/utilities/lexical'

const rc = (anchorId: string, heading: string, lead: string, blocks: any[], extra: any = {}) => ({
  blockType: 'richContent', anchorId, heading, headingLevel: 'h2', lead, body: lexicalDoc(blocks), showInContents: true, published: true, ...extra,
})
const p = (text: string) => ({ type: 'p' as const, text })

export const HOMEPAGE_SEO = {
  seo: {
    title: 'Join-in & Budget Safaris in Kenya | JaeTravel',
    description: 'Affordable join-in and budget safari tours across Kenya and East Africa. Shared group adventures, reliable local operators, and easy, secure booking.',
  },
  seoExtras: {
    focusKeyword: 'join in safari Kenya',
    keywords: ['budget safari Kenya', 'group safari Kenya', 'shared safari tours', 'cheap safari Kenya', 'Masai Mara join in safari', 'Amboseli budget safari', 'Lake Nakuru safari', 'affordable African safari', 'solo traveller safari Kenya', 'East Africa budget tours'].map((keyword) => ({ keyword })),
    answerSummary: 'JaeTravel offers join-in and budget safaris across Kenya and East Africa. You share the vehicle and guide, pay a 30% deposit to book and pay the balance on arrival. Tours start from $499.',
  },
}

export const HOMEPAGE_LAYOUT: any[] = [
  {
    blockType: 'hero',
    eyebrow: 'Join In • Travel Together • Save More',
    headline: 'Join in & Budget Tours',
    headlineHighlight: 'Explore More. Spend Less.',
    supportingText: 'Join our affordable group tours and budget safaris across Kenya and East Africa.',
    imageAlt: 'Five travellers sit on a rock with their arms raised, looking at Mount Kilimanjaro across the African savanna',
    cta1Label: 'Explore Join Tours', cta1Url: '/join-tours', cta2Label: 'Explore Budget Tours', cta2Url: '/budget-tours',
    perks: [
      { title: 'Group Travel', subtitle: 'Great Value', icon: 'users' },
      { title: 'Budget Friendly', subtitle: 'Packages', icon: 'wallet' },
      { title: 'Safe & Reliable', subtitle: 'Travel', icon: 'shieldCheck' },
    ],
    reviewBadge: { show: true, rating: 5, count: '723+', claim: 'Trusted by Travelers Worldwide' },
    search: { destinationLabel: 'Destination', anyDestination: 'Any Destination', dateLabel: 'Travel Date', travellersLabel: 'Travelers', buttonLabel: 'Search Tours', action: '/join-tours' },
    published: true,
  },
  {
    blockType: 'featuredTours', anchorId: 'popular-tours', heading: 'Popular Join & Budget Tours',
    introduction: 'Prices are per person. Join-in tours leave on fixed dates. Budget tours run on dates you choose.',
    tourLimit: 4, tourType: 'both', ctaLabel: 'See all join-in tours', ctaUrl: '/join-tours',
    sidebar: {
      show: true, heading: 'Travel with confidence',
      items: [{ title: 'Travel with Confidence', icon: 'shieldCheck' }, { title: 'Accessible Options for All Travelers', icon: 'accessibility' }, { title: '24/7 Support', icon: 'headset' }, { title: 'Flexible Booking', icon: 'calendar' }],
      ctaLabel: 'Book Join Tour Today', ctaUrl: '/join-tours',
    },
    published: true,
  },
  rc('what-is-a-join-in-safari', 'What is a join-in safari?', 'A join-in safari is a group trip that leaves on a fixed date, where you share the vehicle, guide and costs with other travellers.', [
    p('A join-in safari, also called a group joining safari or shared safari, suits people who want to see African wildlife without paying for a private tour. We set the dates, the route and the guide. You choose a departure, book your seat and meet your group at the start.'),
    p('Because everyone shares the cost of the vehicle, the driver-guide and the fuel, the price per person is much lower than on a private safari. This makes group travel a smart choice for solo travellers, couples and friends on a budget.'),
    { type: 'h3', text: 'Why travellers choose shared departures' },
    { type: 'ul', items: ['You pay less because the costs are shared.', 'You meet other travellers from around the world.', 'A local guide handles the driving, the route and the wildlife spotting.', 'Dates are fixed, so you can plan flights and leave days with confidence.', 'Solo travellers do not pay a private-tour price.'] },
    p('Every vehicle is limited to a small group, so each traveller gets a window seat and a clear view. We tell you the group size before you book.'),
  ]),
  rc('what-is-a-budget-safari', 'What is a budget safari?', 'A budget safari keeps costs low with simple, clean accommodation and a shared or small-group vehicle, while still giving you real game drives.', [
    p('A budget safari is built around value. You still visit the national parks, travel in a safari vehicle with a pop-up roof and spend your days with a professional guide. The savings come from simple, comfortable accommodation, set menus and efficient routes.'),
    p('On our budget tours you choose the start date. You can travel as a couple, as a family or with friends, and the price per person drops as your group grows. This gives you more freedom than a join-in tour, and it still keeps the trip affordable.'),
    { type: 'h3', text: 'What you can expect on a budget safari' },
    { type: 'ul', items: ['Clean, simple lodges or tented camps with comfortable beds.', 'Daily game drives in a safari vehicle with a pop-up roof.', 'Park entry fees and meals as listed on each tour page.', 'A friendly local guide who knows the parks well.', 'A clear price with no hidden extras, and optional upgrades if you want them.'] },
  ], { image: undefined }),
  {
    blockType: 'benefits', label: 'Why book a join-in or budget safari with us',
    items: [
      { icon: 'wallet', title: 'Affordable prices', subtitle: 'Tours start from $499 per person, with shared costs and group discounts.' },
      { icon: 'heartHandshake', title: 'Sociable travel', subtitle: 'Meet people from around the world on a shared departure.' },
      { icon: 'checkCircle', title: 'Flexible options', subtitle: 'Pick a fixed join-in date, or choose your own date on a budget tour.' },
      { icon: 'lockKeyhole', title: 'Secure booking', subtitle: 'Pay a 30% deposit online or by card. Pay the balance on arrival.' },
    ],
    published: true,
  },
  {
    blockType: 'comparisonTable', heading: 'Join-in vs budget tours: which is right for you?',
    introduction: paras(['Both tour types save you money. The best choice depends on how you like to travel.']),
    columns: [{ label: 'Join-in tour' }, { label: 'Budget tour' }],
    rows: [
      { feature: 'Best for', values: [{ value: 'Solo travellers and people who like meeting others' }, { value: 'Couples, families and small groups' }] },
      { feature: 'Group', values: [{ value: 'Shared with other travellers' }, { value: 'Your own party, or a small group' }] },
      { feature: 'Dates', values: [{ value: 'Fixed departure dates' }, { value: 'You choose the date' }] },
      { feature: 'Price', values: [{ value: 'From $499 per person' }, { value: 'From $699 per person, lower for bigger groups' }] },
      { feature: 'Accommodation', values: [{ value: 'Shared twin rooms, single supplement optional' }, { value: 'Simple, clean lodges and camps' }] },
      { feature: 'How you pay', values: [{ value: '30% deposit now, balance on arrival' }, { value: '30% deposit now, balance on arrival' }] },
    ],
    conclusionHeading: 'Our simple rule of thumb',
    conclusion: paras(['Choose a shared departure if you want the lowest price and enjoy meeting people. Choose a budget tour if you want to pick your own dates or travel with your own group.']),
    ctaLabel: 'Compare budget tours', ctaUrl: '/budget-tours', published: true,
  },
  rc('safari-cost-kenya', 'How much does a safari in Kenya cost?', 'Our join-in and budget safaris start from $499 for two days and from $850 for four days, per person.', [
    p('The cost of a Kenya safari depends on how long you stay, which park you visit, the type of accommodation and how many people share the vehicle. Private luxury safaris can cost many times more than a shared or budget trip.'),
    p('Our prices are per person and show what you pay for the tour. Park entry fees, accommodation, meals as listed, transport and your guide are covered on each tour page. Flights, visas, travel insurance and tips are usually extra.'),
    { type: 'h3', text: 'What affects the price' },
    { type: 'ul', items: ['Trip length: two-day tours cost less than four-day tours.', 'Destination: the Masai Mara, Amboseli and Lake Nakuru have different park fees.', 'Group size: on budget tours, the price per person drops as the group grows.', 'Season: high-season dates can cost more than quieter months.', 'Rooms: choosing a single room adds a supplement.'] },
    p('You pay a 30% deposit to confirm your booking. You pay the balance when you arrive for your tour. You can pay your deposit online or by card.'),
  ]),
  {
    blockType: 'destinations', heading: 'Popular safari destinations in Kenya',
    introduction: paras(['Explore the parks we visit most often. Each destination page lists the tours that go there.']),
    destinationLimit: 4, ctaLabel: 'See all destinations', ctaUrl: '/destinations', published: true,
  },
  rc('best-time-for-safari-kenya', 'When is the best time for a safari in Kenya?', 'The drier months from June to October are the most popular, but Kenya offers good wildlife viewing all year.', [
    p('Kenya sits on the equator, so wildlife is active all year. Most travellers prefer the dry months from June to October. The grass is shorter, animals gather near water and roads are easier to drive.'),
    p('The wildebeest migration usually reaches the Masai Mara between July and October, which makes these months especially popular. January and February are also dry and pleasant, with good game viewing.'),
    p('The rainy seasons, usually in March to May and November, bring green scenery, fewer vehicles and lower prices. Some roads can be muddy, but many travellers enjoy the quiet parks and dramatic skies.'),
    p('If you are not sure when to go, tell us your dates and your budget. We will suggest a tour that suits the season.'),
  ]),
  {
    blockType: 'howItWorks', heading: 'How do I book a join-in or budget tour?',
    introduction: paras(['Booking takes a few minutes. You can do it all online.']),
    stepsHeading: 'Four simple steps',
    steps: [
      { stepNumber: 1, title: 'Pick a tour', description: paras(['Search by destination, date and group size, or browse our join-in and budget tours.']) },
      { stepNumber: 2, title: 'Choose your date', description: paras(['Select a join-in departure, or pick your own date on a budget tour.']) },
      { stepNumber: 3, title: 'Pay 30% to book', description: paras(['Pay your deposit online or by card on our secure payment page.']) },
      { stepNumber: 4, title: 'Pay the rest on arrival', description: paras(['We send your trip details by email. You pay the balance when you arrive.']) },
    ],
    closingParagraph: paras(['Read our payment terms for full details on deposits and balances. If you have questions, call or WhatsApp +254 726 485 228.']),
    ctaLabel: 'Read payment terms', ctaUrl: '/payment-terms', published: true,
  },
  rc('safe-accessible-flexible', 'Safe, accessible and flexible travel', 'We plan every tour with safety, access and flexibility in mind, so more people can enjoy a safari.', [
    p('Safety comes first. We work with experienced local driver-guides and well-kept safari vehicles. Your guide knows the parks, the wildlife and the weather, and will brief you before each game drive.'),
    p('We want safaris to be open to everyone. We offer accessible options on many tours, and we are happy to talk about mobility, dietary and medical needs before you book. Tell us what you need and we will match you with a suitable trip.'),
    p('Plans change, so we keep booking flexible. If you need to move your dates, contact our team and we will help you find another departure. Our team is available by phone and WhatsApp to support you before and during your tour.'),
  ]),
  {
    blockType: 'upcomingDepartures', heading: 'Upcoming join-in departures',
    introduction: paras(['Choose a date that suits you. Seats are limited on every departure.']),
    departureLimit: 6, tourType: 'join-in', ctaLabel: 'See all departures', ctaUrl: '/departures', published: true,
  },
  {
    blockType: 'shortAnswers', heading: 'Quick answers',
    items: [
      { question: 'How much is a join-in safari?', answer: paras(['Join-in safaris start from $499 per person for two days.']) },
      { question: 'How much deposit do I pay?', answer: paras(['You pay 30% to book. You pay the balance on arrival.']) },
      { question: 'Can I travel alone?', answer: paras(['Yes. Solo travellers are welcome on every join-in tour.']) },
      { question: 'Can I pay by card?', answer: paras(['Yes. You can pay your deposit online or by card.']) },
    ],
    published: true,
  },
  { blockType: 'faq', heading: 'Frequently asked questions', introduction: paras(['Short answers to the questions we hear most.']), faqLimit: 8, category: 'all', published: true },
  {
    blockType: 'ctaSection', heading: 'Ready to explore more and spend less?',
    introduction: paras(['Pick your tour, choose your date and pay a 30% deposit to secure your place.']),
    cta1Label: 'Explore Join Tours', cta1Url: '/join-tours', cta2Label: 'Explore Budget Tours', cta2Url: '/budget-tours', cta3Label: 'Talk to our team', cta3Url: '/contact', published: true,
  },
]
