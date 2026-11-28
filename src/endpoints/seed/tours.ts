import type { RequiredDataFromCollectionSlug } from 'payload'
import type { Media } from '@/payload-types'

type TourImageArgs = {
  featuredImage: Media
}

export const kenyaBudgetSafari: (args: TourImageArgs) => any = ({
  featuredImage,
}) => {
  return {
    slug: 'kenya-budget-safari',
    _status: 'published',
    title: 'Kenya Budget Safari',
    shortDescription:
      'An affordable 4-day group safari visiting Maasai Mara and Lake Nakuru — perfect for solo travellers and small groups.',
    fullDescription: {
      root: {
        type: 'root',
        direction: null,
        format: '',
        indent: 0,
        version: 1,
        children: [
          {
            type: 'heading',
            children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Join our Kenya Budget Safari', version: 1 }],
          },
          {
            type: 'paragraph',
            children: [
              {
                type: 'text',
                text: 'Explore Kenya on a budget with our popular 4-day group safari. Visit Maasai Mara National Reserve and Lake Nakuru, spot the Big Five, and share the adventure with fellow travellers.',
              },
            ],
          },
        ],
      },
    },
    featuredImage: featuredImage.id,
    gallery: [],
    destinations: [],
    durationDays: 4,
    durationNights: 3,
    startingPoint: 'Nairobi',
    endingPoint: 'Nairobi',
    transportType: 'Custom 4x4 safari vehicle with pop-up roof',
    accommodationType: 'Budget lodges and tented camps',
    minTravellers: 4,
    maxTravellers: 7,
    startingPrice: 850,
    currency: 'USD',
    singleSupplement: 150,
    includedItems: [
      { item: 'Park entry fees' },
      { item: 'Accommodation (3 nights)' },
      { item: 'Meals as per itinerary' },
      { item: 'Professional safari guide' },
      { item: 'Transport in 4x4 safari vehicle' },
    ],
    excludedItems: [
      { item: 'International flights' },
      { item: 'Visa fees' },
      { item: 'Travel insurance' },
      { item: 'Personal expenses and tips' },
      { item: 'Optional activities' },
    ],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Nairobi to Maasai Mara',
        description: 'Depart Nairobi and drive to Maasai Mara National Reserve. Afternoon game drive.',
        activities: ['Game drive'],
        meals: 'Lunch, Dinner',
        accommodation: 'Budget tented camp',
        transport: 'Safari vehicle',
      },
      {
        dayNumber: 2,
        title: 'Full Day Maasai Mara',
        description: 'Morning and afternoon game drives in search of the Big Five.',
        activities: ['Morning game drive', 'Afternoon game drive'],
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Budget tented camp',
        transport: 'Safari vehicle',
      },
      {
        dayNumber: 3,
        title: 'Maasai Mara to Lake Nakuru',
        description: 'Morning game drive, then depart for Lake Nakuru National Park.',
        activities: ['Morning game drive', 'Scenic drive'],
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Budget lodge',
        transport: 'Safari vehicle',
      },
      {
        dayNumber: 4,
        title: 'Lake Nakuru to Nairobi',
        description: 'Morning game drive at Lake Nakuru, famous for flamingos and rhinos. Return to Nairobi.',
        activities: ['Morning game drive'],
        meals: 'Breakfast, Lunch',
        accommodation: 'None',
        transport: 'Safari vehicle',
      },
    ],
    faqs: [
      { question: 'Is this tour suitable for solo travellers?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Yes, solo travellers are welcome and can join a group.' }] }] } } },
      { question: 'What is the group size?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Groups range from 4 to 7 travellers.' }] }] } } },
    ],
    featured: true,
    published: true,
    meta: {
      title: 'Kenya Budget Safari 4 Days | Budget Safari Kenya',
      metaDescription: 'Affordable 4-day Kenya budget safari visiting Maasai Mara and Lake Nakuru. Budget group tour from $850.',
      canonical: 'https://joininsafaris.com/budget-tours/kenya-budget-safari',
      keywords: ['kenya safari', 'budget safari', 'maasai mara', 'budget tour'],
    },
  }
}

export const masaiMaraJoinTour: (args: TourImageArgs) => any = ({
  featuredImage,
}) => {
  return {
    slug: 'masai-mara-join-tour',
    _status: 'published',
    title: 'Masai Mara Join Tour',
    shortDescription: '3-day join-in group tour to the world-famous Maasai Mara National Reserve.',
    fullDescription: {
      root: {
        type: 'root',
        direction: null,
        format: '',
        indent: 0,
        version: 1,
        children: [
          {
            type: 'heading',
            children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Masai Mara Join-in Tour', version: 1 }],
          },
          {
            type: 'paragraph',
            children: [
              {
                type: 'text',
                text: 'Experience the Maasai Mara on a 3-day join-in safari. Witness the Great Migration (seasonal), big cats, and abundant wildlife with a small group of fellow adventurers.',
              },
            ],
          },
        ],
      },
    },
    featuredImage: featuredImage.id,
    gallery: [],
    destinations: [],
    durationDays: 3,
    durationNights: 2,
    startingLocation: 'Nairobi',
    endingLocation: 'Nairobi',
    transport: 'Custom 4x4 safari vehicle',
    accommodation: 'Mid-range lodge or tented camp',
    groupMin: 4,
    groupMax: 6,
    startingPrice: 720,
    currency: 'USD',
    singleSupplement: 120,
    includedServices: [
      { item: 'Park entry fees' },
      { item: 'Accommodation (2 nights)' },
      { item: 'Meals as per itinerary' },
      { item: 'Professional guide' },
      { item: 'Transport' },
    ],
    excludedServices: [
      { item: 'Flights and visas' },
      { item: 'Insurance' },
      { item: 'Tips and personal items' },
    ],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Nairobi to Maasai Mara',
        description: 'Drive to the Maasai Mara and enjoy an afternoon game drive.',
        activities: ['Afternoon game drive'],
        meals: 'Lunch, Dinner',
        accommodation: 'Lodge or tented camp',
        transport: 'Safari vehicle',
      },
      {
        dayNumber: 2,
        title: 'Full Day Maasai Mara',
        description: 'Full day of game drives exploring the reserve.',
        activities: ['Morning and afternoon game drives'],
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Lodge or tented camp',
        transport: 'Safari vehicle',
      },
      {
        dayNumber: 3,
        title: 'Maasai Mara to Nairobi',
        description: 'Morning game drive and return to Nairobi.',
        activities: ['Morning game drive'],
        meals: 'Breakfast',
        accommodation: 'None',
        transport: 'Safari vehicle',
      },
    ],
    faqs: [
      { question: 'Can I pay a deposit?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Yes, a 30% deposit secures your booking.' }] }] } } },
      { question: 'When is the Great Migration?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Typically July to October, depending on rainfall.' }] }] } } },
    ],
    featured: true,
    published: true,
    meta: {
      title: 'Masai Mara Join Tour 3 Days | Group Safari Kenya',
      metaDescription: '3-day join-in group safari to Maasai Mara from $720. Small groups, expert guides.',
      canonical: 'https://joininsafaris.com/join-tours/masai-mara-join-tour',
      keywords: ['masai mara', 'join tour', 'kenya safari', 'great migration'],
    },
  }
}

export const amboseliBudgetTour: (args: TourImageArgs) => any = ({
  featuredImage,
}) => {
  return {
    slug: 'amboseli-budget-tour',
    _status: 'published',
    title: 'Amboseli Budget Tour',
    shortDescription: '2-day budget safari to Amboseli National Park with views of Mount Kilimanjaro.',
    fullDescription: {
      root: {
        type: 'root',
        direction: null,
        format: '',
        indent: 0,
        version: 1,
        children: [
          {
            type: 'heading',
            children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Amboseli Budget Safari', version: 1 }],
          },
          {
            type: 'paragraph',
            children: [
              {
                type: 'text',
                text: 'A short, affordable 2-day budget safari to Amboseli National Park, famous for large elephant herds and stunning views of Mount Kilimanjaro.',
              },
            ],
          },
        ],
      },
    },
    featuredImage: featuredImage.id,
    gallery: [],
    destinations: [],
    tourCategory: 'budget',
    tourStatus: 'published',
    featured: true,
    durationDays: 2,
    durationNights: 1,
    startingPoint: 'Nairobi',
    endingPoint: 'Nairobi',
    transportType: 'Safari minivan or 4x4',
    accommodationType: 'Budget lodge',
    minTravellers: 2,
    maxTravellers: 6,
    suitableTravellerTypes: [{ type: 'Solo travellers' }, { type: 'Couples' }, { type: 'Small groups' }],
    startingPrice: 699,
    currency: 'USD',
    pricePerPerson: 699,
    childPricing: 350,
    singleSupplement: 100,
    depositConfiguration: 30,
    paymentDeadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    itinerary: [
      {
        dayNumber: 1,
        title: 'Nairobi to Amboseli',
        description: 'Morning departure to Amboseli. Afternoon game drive with Kilimanjaro views.',
        activities: ['Afternoon game drive'],
        meals: 'Lunch, Dinner',
        accommodation: 'Budget lodge',
        transport: 'Safari vehicle',
      },
      {
        dayNumber: 2,
        title: 'Amboseli to Nairobi',
        description: 'Early morning game drive, then return to Nairobi.',
        activities: ['Morning game drive'],
        meals: 'Breakfast',
        accommodation: 'None',
        transport: 'Safari vehicle',
      },
    ],
    includedItems: ['Park fees', 'Accommodation', 'Meals', 'Guide', 'Transport'],
    excludedItems: ['Flights', 'Visas', 'Insurance', 'Tips'],
    parkFees: 60,
    includedAccommodation: 'Budget lodge or campsite',
    includedMeals: 'As per itinerary',
    includedTransport: 'Safari vehicle',
    guideServices: 'English-speaking driver-guide',
    optionalExtras: [{ extra: 'Maasai village visit', price: 25 }],
    bookingDeadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    capacity: 6,
    departureStatus: 'open',
    faqs: [
      { question: 'Is Mount Kilimanjaro visible?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Yes, weather permitting, especially in the early morning.' }] }] } } },
      { question: 'Is this good for solo travellers?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Yes, solo travellers can join the group.' }] }] } } },
    ],
    meta: {
      title: 'Amboseli Budget Tour 2 Days | Kilimanjaro Views',
      metaDescription: '2-day Amboseli budget safari from $699. Elephant herds and Mount Kilimanjaro views.',
      canonical: 'https://joininsafaris.com/budget-tours/amboseli-budget-tour',
      keywords: ['amboseli', 'budget tour', 'kilimanjaro', 'elephants'],
    },
  }
}

export const lakeNakuruJoinTour: (args: TourImageArgs) => any = ({
  featuredImage,
}) => {
  return {
    slug: 'lake-nakuru-join-tour',
    _status: 'published',
    title: 'Lake Nakuru Join Tour',
    shortDescription: '1-day join-in tour to Lake Nakuru National Park — flamingos, rhinos, and birdlife.',
    fullDescription: {
      root: {
        type: 'root',
        direction: null,
        format: '',
        indent: 0,
        version: 1,
        children: [
          {
            type: 'heading',
            children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Lake Nakuru Day Join Tour', version: 1 }],
          },
          {
            type: 'paragraph',
            children: [
              {
                type: 'text',
                text: 'A budget-friendly 1-day join-in tour from Nairobi to Lake Nakuru National Park. See flamingos, rhinos, giraffes, and over 450 bird species.',
              },
            ],
          },
        ],
      },
    },
    featuredImage: featuredImage.id,
    gallery: [],
    destinations: [],
    durationDays: 1,
    durationNights: 0,
    startingLocation: 'Nairobi',
    endingLocation: 'Nairobi',
    transport: 'Safari minivan',
    accommodation: 'None',
    groupMin: 3,
    groupMax: 6,
    startingPrice: 499,
    currency: 'USD',
    singleSupplement: 0,
    includedServices: [
      { item: 'Park entry fees' },
      { item: 'Lunch' },
      { item: 'Professional guide' },
      { item: 'Transport' },
    ],
    excludedServices: [
      { item: 'Drinks and snacks' },
      { item: 'Tips' },
      { item: 'Personal expenses' },
    ],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Nairobi to Lake Nakuru',
        description: 'Morning departure, full day game drive at Lake Nakuru, return to Nairobi in the evening.',
        activities: ['Full day game drive'],
        meals: 'Lunch',
        accommodation: 'None',
        transport: 'Safari minivan',
      },
    ],
    faqs: [
      { question: 'Is this a full day tour?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Yes, approximately 10 hours including travel time.' }] }] } } },
      { question: 'Are meals included?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Lunch is included.' }] }] } } },
    ],
    featured: false,
    published: true,
    meta: {
      title: 'Lake Nakuru Join Tour 1 Day | Flamingos & Rhinos',
      metaDescription: '1-day join-in tour to Lake Nakuru from $499. Flamingos, rhinos, and birdlife.',
      canonical: 'https://joininsafaris.com/join-tours/lake-nakuru-join-tour',
      keywords: ['lake nakuru', 'day tour', 'flamingos', 'rhinos'],
    },
  }
}

export const maasaiMaraBudgetTour: (args: TourImageArgs) => any = ({
  featuredImage,
}) => {
  return {
    slug: 'maasai-mara-budget-tour',
    _status: 'published',
    title: 'Maasai Mara Budget Tour',
    shortDescription: '5-day budget safari deep into the Maasai Mara ecosystem.',
    fullDescription: {
      root: {
        type: 'root',
        direction: null,
        format: '',
        indent: 0,
        version: 1,
        children: [
          {
            type: 'heading',
            children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Maasai Mara Budget Safari', version: 1 }],
          },
          {
            type: 'paragraph',
            children: [
              {
                type: 'text',
                text: 'A 5-day budget camping safari exploring the Maasai Mara in depth. Multiple game drives, sundowners, and authentic bush camping.',
              },
            ],
          },
        ],
      },
    },
    featuredImage: featuredImage.id,
    gallery: [],
    destinations: [],
    tourCategory: 'budget',
    tourStatus: 'published',
    featured: false,
    durationDays: 5,
    durationNights: 4,
    startingPoint: 'Nairobi',
    endingPoint: 'Nairobi',
    transportType: '4x4 safari vehicle',
    accommodationType: 'Public campsites',
    minTravellers: 3,
    maxTravellers: 6,
    suitableTravellerTypes: [{ type: 'Budget travellers' }, { type: 'Adventure seekers' }],
    startingPrice: 950,
    currency: 'USD',
    pricePerPerson: 950,
    childPricing: 475,
    singleSupplement: 180,
    depositConfiguration: 40,
    paymentDeadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    itinerary: [
      {
        dayNumber: 1,
        title: 'Nairobi to Maasai Mara',
        description: 'Drive to the Mara, afternoon game drive, bush camping.',
        activities: ['Afternoon game drive'],
        meals: 'Lunch, Dinner',
        accommodation: 'Public campsite',
        transport: '4x4 vehicle',
      },
      {
        dayNumber: 2,
        title: 'Central Mara',
        description: 'Full day exploring the central plains and river crossings.',
        activities: ['Morning and afternoon game drives'],
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Public campsite',
        transport: '4x4 vehicle',
      },
      {
        dayNumber: 3,
        title: 'Mara River & Northern Conservancies',
        description: 'Visit the Mara River and nearby conservancies.',
        activities: ['Game drives', 'Nature walk'],
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Public campsite',
        transport: '4x4 vehicle',
      },
      {
        dayNumber: 4,
        title: 'Eastern Mara',
        description: 'Explore the quieter eastern sector of the reserve.',
        activities: ['Game drive'],
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Public campsite',
        transport: '4x4 vehicle',
      },
      {
        dayNumber: 5,
        title: 'Mara to Nairobi',
        description: 'Morning game drive, then return to Nairobi.',
        activities: ['Morning game drive'],
        meals: 'Breakfast',
        accommodation: 'None',
        transport: '4x4 vehicle',
      },
    ],
    includedItems: ['Park fees', 'Camping fees', 'Meals', 'Guide', 'Transport', 'Camping equipment'],
    excludedItems: ['Flights', 'Visas', 'Insurance', 'Drinks', 'Tips'],
    parkFees: 80,
    includedAccommodation: 'Public campsites with shared facilities',
    includedMeals: 'As per itinerary',
    includedTransport: '4x4 safari vehicle',
    guideServices: 'Professional safari guide',
    optionalExtras: [{ extra: 'Hot air balloon safari', price: 450 }],
    bookingDeadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    capacity: 6,
    departureStatus: 'open',
    faqs: [
      { question: 'Is camping gear provided?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Yes, tents and sleeping mats are provided.' }] }] } } },
      { question: 'Are showers available?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Basic shower facilities are available at most campsites.' }] }] } } },
    ],
    meta: {
      title: 'Maasai Mara Budget Tour 5 Days | Camping Safari',
      metaDescription: '5-day Maasai Mara budget camping safari from $950. Deep Mara exploration.',
      canonical: 'https://joininsafaris.com/budget-tours/maasai-mara-budget-tour',
      keywords: ['maasai mara', 'budget camping', '5 day safari', 'kenya'],
    },
  }
}

export const tsavoBudgetTour: (args: TourImageArgs) => any = ({
  featuredImage,
}) => {
  return {
    slug: 'tsavo-budget-tour',
    _status: 'published',
    title: 'Tsavo Budget Tour',
    shortDescription: '3-day budget safari to Tsavo East and West — red elephants and vast wilderness.',
    fullDescription: {
      root: {
        type: 'root',
        direction: null,
        format: '',
        indent: 0,
        version: 1,
        children: [
          {
            type: 'heading',
            children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Tsavo Budget Safari', version: 1 }],
          },
          {
            type: 'paragraph',
            children: [
              {
                type: 'text',
                text: 'Visit Tsavo, one of Kenya\u2019s largest parks, famous for red-dust elephants, lava flows, and wide-open wilderness.',
              },
            ],
          },
        ],
      },
    },
    featuredImage: featuredImage.id,
    gallery: [],
    destinations: [],
    tourCategory: 'budget',
    tourStatus: 'published',
    featured: false,
    durationDays: 3,
    durationNights: 2,
    startingPoint: 'Nairobi or Mombasa',
    endingPoint: 'Nairobi or Mombasa',
    transportType: 'Safari minivan or 4x4',
    accommodationType: 'Budget lodge or campsite',
    minTravellers: 2,
    maxTravellers: 6,
    suitableTravellerTypes: [{ type: 'Budget travellers' }, { type: 'Families' }],
    startingPrice: 780,
    currency: 'USD',
    pricePerPerson: 780,
    childPricing: 390,
    singleSupplement: 130,
    depositConfiguration: 30,
    paymentDeadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    itinerary: [
      {
        dayNumber: 1,
        title: 'To Tsavo East',
        description: 'Drive to Tsavo East, afternoon game drive for red elephants.',
        activities: ['Afternoon game drive'],
        meals: 'Lunch, Dinner',
        accommodation: 'Budget lodge or campsite',
        transport: 'Safari vehicle',
      },
      {
        dayNumber: 2,
        title: 'Tsavo East to Tsavo West',
        description: 'Cross to Tsavo West, visit Mzima Springs and Shetani lava flows.',
        activities: ['Game drive', 'Mzima Springs visit'],
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Budget lodge or campsite',
        transport: 'Safari vehicle',
      },
      {
        dayNumber: 3,
        title: 'Tsavo West to Nairobi/Mombasa',
        description: 'Morning game drive, then return to your starting point.',
        activities: ['Morning game drive'],
        meals: 'Breakfast',
        accommodation: 'None',
        transport: 'Safari vehicle',
      },
    ],
    includedItems: ['Park fees', 'Accommodation', 'Meals', 'Guide', 'Transport'],
    excludedItems: ['Flights', 'Visas', 'Insurance', 'Tips'],
    parkFees: 70,
    includedAccommodation: 'Budget lodge or tented camp',
    includedMeals: 'As per itinerary',
    includedTransport: 'Safari vehicle',
    guideServices: 'Driver-guide',
    optionalExtras: [{ extra: 'Guided nature walk', price: 30 }],
    bookingDeadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    capacity: 6,
    departureStatus: 'open',
    faqs: [
      { question: 'Can I start from Mombasa?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Yes, this tour can start from Nairobi or Mombasa.' }] }] } } },
      { question: 'Are red elephants real?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Tsavo elephants appear red due to the iron-rich volcanic soil they dust-bathe in.' }] }] } } },
    ],
    meta: {
      title: 'Tsavo Budget Tour 3 Days | Red Elephants Kenya',
      metaDescription: '3-day Tsavo budget safari from $780. Red elephants and vast wilderness.',
      canonical: 'https://joininsafaris.com/budget-tours/tsavo-budget-tour',
      keywords: ['tsavo', 'budget tour', 'red elephants', 'kenya safari'],
    },
  }
}

export const samburuBudgetTour: (args: TourImageArgs) => any = ({
  featuredImage,
}) => {
  return {
    slug: 'samburu-budget-tour',
    _status: 'published',
    title: 'Samburu Budget Tour',
    shortDescription: '3-day budget safari to Samburu — home of the Samburu Special Five.',
    fullDescription: {
      root: {
        type: 'root',
        direction: null,
        format: '',
        indent: 0,
        version: 1,
        children: [
          {
            type: 'heading',
            children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Samburu Budget Safari', version: 1 }],
          },
          {
            type: 'paragraph',
            children: [
              {
                type: 'text',
                text: 'Head north to Samburu National Reserve for a 3-day budget safari. Spot the Samburu Special Five: Grevy\u2019s zebra, reticulated giraffe, Somali ostrich, beisa oryx, and gerenuk.',
              },
            ],
          },
        ],
      },
    },
    featuredImage: featuredImage.id,
    gallery: [],
    destinations: [],
    tourCategory: 'budget',
    tourStatus: 'published',
    featured: false,
    durationDays: 3,
    durationNights: 2,
    startingPoint: 'Nairobi',
    endingPoint: 'Nairobi',
    transportType: 'Safari minivan',
    accommodationType: 'Budget lodge or campsite',
    minTravellers: 2,
    maxTravellers: 6,
    suitableTravellerTypes: [{ type: 'Wildlife enthusiasts' }, { type: 'Budget travellers' }],
    startingPrice: 820,
    currency: 'USD',
    pricePerPerson: 820,
    childPricing: 410,
    singleSupplement: 140,
    depositConfiguration: 30,
    paymentDeadline: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString(),
    itinerary: [
      {
        dayNumber: 1,
        title: 'Nairobi to Samburu',
        description: 'Drive north through the equator to Samburu. Afternoon game drive along the Ewaso Ng\u2019iro River.',
        activities: ['Afternoon game drive'],
        meals: 'Lunch, Dinner',
        accommodation: 'Budget lodge or campsite',
        transport: 'Safari vehicle',
      },
      {
        dayNumber: 2,
        title: 'Full Day Samburu',
        description: 'Morning and afternoon game drives searching for the Samburu Special Five.',
        activities: ['Morning and afternoon game drives'],
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Budget lodge or campsite',
        transport: 'Safari vehicle',
      },
      {
        dayNumber: 3,
        title: 'Samburu to Nairobi',
        description: 'Early morning game drive, then return to Nairobi.',
        activities: ['Morning game drive'],
        meals: 'Breakfast',
        accommodation: 'None',
        transport: 'Safari vehicle',
      },
    ],
    includedItems: ['Park fees', 'Accommodation', 'Meals', 'Guide', 'Transport'],
    excludedItems: ['Flights', 'Visas', 'Insurance', 'Tips'],
    parkFees: 65,
    includedAccommodation: 'Budget lodge or campsite',
    includedMeals: 'As per itinerary',
    includedTransport: 'Safari vehicle',
    guideServices: 'Driver-guide',
    optionalExtras: [{ extra: 'Samburu cultural village visit', price: 30 }],
    bookingDeadline: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
    capacity: 6,
    departureStatus: 'open',
    faqs: [
      { question: 'What are the Special Five?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Grevy\\u2019s zebra, reticulated giraffe, Somali ostrich, beisa oryx, and gerenuk.' }] }] } } },
      { question: 'Is Samburu good for birding?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Yes, Samburu has excellent birdlife along the river.' }] }] } } },
    ],
    meta: {
      title: 'Samburu Budget Tour 3 Days | Special Five Safari',
      metaDescription: '3-day Samburu budget safari from $820. Spot the Samburu Special Five.',
      canonical: 'https://joininsafaris.com/budget-tours/samburu-budget-tour',
      keywords: ['samburu', 'budget tour', 'special five', 'northern kenya'],
    },
  }
}

export const nairobiNationalParkJoinTour: (args: TourImageArgs) => any = ({
  featuredImage,
}) => {
  return {
    slug: 'nairobi-national-park-join-tour',
    _status: 'published',
    title: 'Nairobi National Park Join Tour',
    shortDescription: 'Half-day join-in tour to Nairobi National Park — wildlife within sight of the city skyline.',
    fullDescription: {
      root: {
        type: 'root',
        direction: null,
        format: '',
        indent: 0,
        version: 1,
        children: [
          {
            type: 'heading',
            children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Nairobi National Park Day Join Tour', version: 1 }],
          },
          {
            type: 'paragraph',
            children: [
              {
                type: 'text',
                text: 'Experience a unique half-day join-in tour to Nairobi National Park, where you can see lions, giraffes, zebras, and rhinos with the Nairobi city skyline in the background.',
              },
            ],
          },
        ],
      },
    },
    featuredImage: featuredImage.id,
    gallery: [],
    destinations: [],
    durationDays: 1,
    durationNights: 0,
    startingLocation: 'Nairobi',
    endingLocation: 'Nairobi',
    transport: 'Safari minivan',
    accommodation: 'None',
    groupMin: 3,
    groupMax: 6,
    startingPrice: 120,
    currency: 'USD',
    singleSupplement: 0,
    includedServices: [
      { item: 'Park entry fees' },
      { item: 'Professional guide' },
      { item: 'Transport' },
    ],
    excludedServices: [
      { item: 'Meals and drinks' },
      { item: 'Tips' },
      { item: 'Personal expenses' },
    ],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Nairobi National Park',
        description: 'Morning or afternoon game drive in Nairobi National Park. Return to Nairobi.',
        activities: ['Game drive'],
        meals: 'None',
        accommodation: 'None',
        transport: 'Safari minivan',
      },
    ],
    faqs: [
      { question: 'How long is the tour?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Approximately 4-5 hours including park entry.' }] }] } } },
      { question: 'Can I see lions?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Yes, Nairobi National Park has a resident lion population.' }] }] } } },
    ],
    featured: false,
    published: true,
    meta: {
      title: 'Nairobi National Park Join Tour | Half-Day Safari',
      metaDescription: 'Half-day join-in tour to Nairobi National Park from $120. Wildlife near the city.',
      canonical: 'https://joininsafaris.com/join-tours/nairobi-national-park-join-tour',
      keywords: ['nairobi national park', 'join tour', 'half-day safari', 'kenya'],
    },
  }
}

export const lakeNaivashaJoinTour: (args: TourImageArgs) => any = ({
  featuredImage,
}) => {
  return {
    slug: 'lake-naivasha-join-tour',
    _status: 'published',
    title: 'Lake Naivasha Join Tour',
    shortDescription: '1-day join-in tour to Lake Naivasha — hippos, birds, and Crescent Island.',
    fullDescription: {
      root: {
        type: 'root',
        direction: null,
        format: '',
        indent: 0,
        version: 1,
        children: [
          {
            type: 'heading',
            children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Lake Naivasha Day Join Tour', version: 1 }],
          },
          {
            type: 'paragraph',
            children: [
              {
                type: 'text',
                text: 'A scenic 1-day join-in tour from Nairobi to Lake Naivasha. See hippos, abundant birdlife, and take a boat ride to Crescent Island for a walking safari among zebras and giraffes.',
              },
            ],
          },
        ],
      },
    },
    featuredImage: featuredImage.id,
    gallery: [],
    destinations: [],
    durationDays: 1,
    durationNights: 0,
    startingLocation: 'Nairobi',
    endingLocation: 'Nairobi',
    transport: 'Safari minivan',
    accommodation: 'None',
    groupMin: 3,
    groupMax: 6,
    startingPrice: 150,
    currency: 'USD',
    singleSupplement: 0,
    includedServices: [
      { item: 'Park entry fees' },
      { item: 'Boat ride to Crescent Island' },
      { item: 'Professional guide' },
      { item: 'Transport' },
      { item: 'Lunch' },
    ],
    excludedServices: [
      { item: 'Drinks and snacks' },
      { item: 'Tips' },
      { item: 'Personal expenses' },
    ],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Nairobi to Lake Naivasha',
        description: 'Morning departure to Lake Naivasha. Boat ride to Crescent Island walking safari. Return to Nairobi in the evening.',
        activities: ['Boat ride', 'Walking safari', 'Game viewing'],
        meals: 'Lunch',
        accommodation: 'None',
        transport: 'Safari minivan',
      },
    ],
    faqs: [
      { question: 'Is lunch included?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Yes, lunch is included.' }] }] } } },
      { question: 'Is Crescent Island safe for walking?', answer: { root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'Yes, Crescent Island has no predators — it is safe for guided walking safaris.' }] }] } } },
    ],
    featured: false,
    published: true,
    meta: {
      title: 'Lake Naivasha Join Tour | Hippos & Crescent Island',
      metaDescription: '1-day join-in tour to Lake Naivasha from $150. Hippos, birds, and Crescent Island walking safari.',
      canonical: 'https://joininsafaris.com/join-tours/lake-naivasha-join-tour',
      keywords: ['lake naivasha', 'join tour', 'crescent island', 'kenya'],
    },
  }
}

export async function seedDestinationsAndTours({
  payload,
  media,
}: {
  payload: any
  media: {
    hero1: any
    maasaiMara: any
    amboseli: any
    lakeNakuru: any
    tsavo: any
    samburu: any
    lakeNaivasha: any
    kenyaBudget: any
    masaiMaraJoin: any
    amboseliBudget: any
    lakeNakuruJoin: any
    maasaiMaraBudget: any
    tsavoBudget: any
    samburuBudget: any
  }
}) {
  const getMediaId = (doc: any, fallbackId: string) => (doc?.id || fallbackId)

  const defaultMediaId = media.hero1.id

  // ── Destinations ──────────────────────────────────────────────
  const destinationData = [
    {
      name: 'Maasai Mara',
      slug: 'maasai-mara',
      country: 'Kenya',
      region: 'Southwest Kenya',
      description: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [{ type: 'text', text: 'World-famous reserve known for the Great Migration and Big Five.' }],
            },
          ],
        },
      },
      featuredImage: getMediaId(media.maasaiMara, defaultMediaId),
      attractions: [{ name: 'Great Migration', description: 'Wildebeest migration crossing the Mara River' }],
      bestTravelPeriod: 'July to October',
      published: true,
      meta: {
        title: 'Maasai Mara National Reserve | Kenya Safari Destination',
        metaDescription: 'Visit Maasai Mara — Kenya premier safari destination for Big Five and Great Migration.',
        keywords: ['maasai mara', 'kenya safari', 'big five', 'great migration'],
      },
    },
    {
      name: 'Amboseli',
      slug: 'amboseli',
      country: 'Kenya',
      region: 'South Kenya',
      description: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [{ type: 'text', text: 'Elephant herds with Mount Kilimanjaro as a backdrop.' }],
            },
          ],
        },
      },
      featuredImage: getMediaId(media.amboseli, defaultMediaId),
      attractions: [{ name: 'Mount Kilimanjaro Views', description: 'Best views of Africa highest peak' }],
      bestTravelPeriod: 'June to October',
      published: true,
      meta: {
        title: 'Amboseli National Park | Kenya Safari Destination',
        metaDescription: 'Visit Amboseli — elephant herds and Mount Kilimanjaro views.',
        keywords: ['amboseli', 'kilimanjaro', 'elephants', 'kenya safari'],
      },
    },
    {
      name: 'Lake Nakuru',
      slug: 'lake-nakuru',
      country: 'Kenya',
      region: 'Rift Valley',
      description: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [{ type: 'text', text: 'Flamingos, rhinos, and diverse birdlife in the Rift Valley.' }],
            },
          ],
        },
      },
      featuredImage: getMediaId(media.lakeNakuru, defaultMediaId),
      attractions: [{ name: 'Flamingo flocks', description: 'Millions of flamingos along the shoreline' }],
      bestTravelPeriod: 'January to March',
      published: true,
      meta: {
        title: 'Lake Nakuru National Park | Kenya Safari Destination',
        metaDescription: 'Visit Lake Nakuru — flamingos, rhinos, and birdlife in the Rift Valley.',
        keywords: ['lake nakuru', 'flamingos', 'rhinos', 'kenya safari'],
      },
    },
    {
      name: 'Tsavo',
      slug: 'tsavo',
      country: 'Kenya',
      region: 'Southeast Kenya',
      description: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [{ type: 'text', text: 'Red-dust elephants and vast wilderness in Kenya largest park.' }],
            },
          ],
        },
      },
      featuredImage: getMediaId(media.tsavo, defaultMediaId),
      attractions: [{ name: 'Red Elephants', description: 'Elephants dusted in red volcanic soil' }],
      bestTravelPeriod: 'June to October',
      published: true,
      meta: {
        title: 'Tsavo National Park | Kenya Safari Destination',
        metaDescription: 'Visit Tsavo — red elephants and vast Kenyan wilderness.',
        keywords: ['tsavo', 'red elephants', 'kenya safari'],
      },
    },
    {
      name: 'Samburu',
      slug: 'samburu',
      country: 'Kenya',
      region: 'Northern Kenya',
      description: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [{ type: 'text', text: 'Home of the Samburu Special Five and unique northern wildlife.' }],
            },
          ],
        },
      },
      featuredImage: getMediaId(media.samburu, defaultMediaId),
      attractions: [{ name: 'Samburu Special Five', description: "Grevy's zebra, reticulated giraffe, Somali ostrich, beisa oryx, gerenuk" }],
      bestTravelPeriod: 'June to October',
      published: true,
      meta: {
        title: 'Samburu National Reserve | Kenya Safari Destination',
        metaDescription: 'Visit Samburu — home of the Samburu Special Five.',
        keywords: ['samburu', 'special five', 'northern kenya', 'kenya safari'],
      },
    },
    {
      name: 'Lake Naivasha',
      slug: 'lake-naivasha',
      country: 'Kenya',
      region: 'Rift Valley',
      description: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [{ type: 'text', text: 'Freshwater lake with hippos, birds, and nearby Crescent Island.' }],
            },
          ],
        },
      },
      featuredImage: getMediaId(media.lakeNaivasha, defaultMediaId),
      attractions: [{ name: 'Hippos and birds', description: 'Freshwater lake ecosystem' }],
      bestTravelPeriod: 'June to March',
      published: true,
      meta: {
        title: 'Lake Naivasha | Kenya Safari Destination',
        metaDescription: 'Visit Lake Naivasha — hippos, birds, and Crescent Island.',
        keywords: ['lake naivasha', 'hippos', 'birds', 'kenya safari'],
      },
    },
  ]

  const destinationDocs: Record<string, any> = {}
  for (const d of destinationData) {
    try {
      const existing = (await withRetry(() =>
        payload.find({ collection: 'destinations', where: { slug: { equals: d.slug } }, limit: 1, overrideAccess: true }),
      )) as any
      let doc: any
      if (existing.docs.length > 0) {
        doc = await withRetry(() =>
          payload.update({ collection: 'destinations', id: existing.docs[0].id, data: d }),
        )
        payload.logger.info(`  Destination updated: ${d.name}`)
      } else {
        doc = await withRetry(() =>
          payload.create({ collection: 'destinations', data: d }),
        )
        payload.logger.info(`  Destination created: ${d.name}`)
      }
      destinationDocs[d.slug] = doc
    } catch (e: any) {
      payload.logger.error(`  Failed to seed destination ${d.name}: ${e.message}`)
      throw e
    }
  }

  // ── Join-in Tours ─────────────────────────────────────────────
  const joinInTours = [
    masaiMaraJoinTour({ featuredImage: media.hero1 }),
    lakeNakuruJoinTour({ featuredImage: media.hero1 }),
    nairobiNationalParkJoinTour({ featuredImage: media.hero1 }),
    lakeNaivashaJoinTour({ featuredImage: media.hero1 }),
  ]

  const joinInTourDocs: Record<string, any> = {}
  for (const tour of joinInTours) {
    try {
      const tourWithDest = {
        ...tour,
        destinations: [destinationDocs['maasai-mara'].id, destinationDocs['lake-nakuru'].id],
      }
      const created = (await withRetry(() =>
        payload.create({ collection: 'join-in-tours', data: tourWithDest }),
      )) as any
      joinInTourDocs[created.slug] = created
      payload.logger.info(`  Join-in tour created: ${created.title}`)
    } catch (e: any) {
      payload.logger.error(`  Failed to create join-in tour: ${e.message}`)
      throw e
    }
  }

  // ── Budget Tours ──────────────────────────────────────────────
  const budgetTours = [
    amboseliBudgetTour({ featuredImage: media.hero1 }),
    maasaiMaraBudgetTour({ featuredImage: media.hero1 }),
    tsavoBudgetTour({ featuredImage: media.hero1 }),
    samburuBudgetTour({ featuredImage: media.hero1 }),
  ]

  const budgetTourDocs: Record<string, any> = {}
  for (const tour of budgetTours) {
    try {
      const tourWithDest = {
        ...tour,
        destinations: [destinationDocs.amboseli.id, destinationDocs.tsavo.id],
      }
      const created = (await withRetry(() =>
        payload.create({ collection: 'budget-tours', data: tourWithDest }),
      )) as any
      budgetTourDocs[created.slug] = created
      payload.logger.info(`  Budget tour created: ${created.title}`)
    } catch (e: any) {
      payload.logger.error(`  Failed to create budget tour: ${e.message}`)
      throw e
    }
  }

  // ── Departures (2 per tour) ───────────────────────────────────
  const now = new Date()
  const addDays = (d: Date, days: number) => new Date(d.getTime() + days * 24 * 60 * 60 * 1000)

  const departureTemplates = [
    { daysOffset: 14, capacity: 8, confirmedSeats: 2, heldSeats: 0, status: 'open' },
    { daysOffset: 30, capacity: 8, confirmedSeats: 5, heldSeats: 1, status: 'filling-fast' },
  ]

  // Join-in tour departures
  for (const [slug, tour] of Object.entries(joinInTourDocs)) {
    for (const tmpl of departureTemplates) {
      const depDate = addDays(now, tmpl.daysOffset)
      const retDate = addDays(depDate, tour.durationDays || 3)
      await withRetry(() =>
        payload.create({
          collection: 'departures',
          data: {
            tourType: 'join-in',
            joinInTour: tour.id,
            departureDate: depDate.toISOString(),
            returnDate: retDate.toISOString(),
            bookingDeadline: addDays(depDate, -3).toISOString(),
            capacity: tmpl.capacity,
            confirmedSeats: tmpl.confirmedSeats,
            heldSeats: tmpl.heldSeats,
            departureStatus: tmpl.status,
          },
        }),
      )
    }
  }

  // Budget tour departures
  for (const [slug, tour] of Object.entries(budgetTourDocs)) {
    for (const tmpl of departureTemplates) {
      const depDate = addDays(now, tmpl.daysOffset)
      const retDate = addDays(depDate, tour.durationDays || 3)
      await withRetry(() =>
        payload.create({
          collection: 'departures',
          data: {
            tourType: 'budget',
            budgetTour: tour.id,
            departureDate: depDate.toISOString(),
            returnDate: retDate.toISOString(),
            bookingDeadline: addDays(depDate, -3).toISOString(),
            capacity: tmpl.capacity,
            confirmedSeats: tmpl.confirmedSeats,
            heldSeats: tmpl.heldSeats,
            departureStatus: tmpl.status,
          },
        }),
      )
    }
  }

  return {
    destinations: destinationDocs,
    joinInTours: joinInTourDocs,
    budgetTours: budgetTourDocs,
  }
}

export async function withRetry<T>(fn: () => Promise<T>, maxRetries = 5): Promise<T> {
  let lastError: unknown
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn()
    } catch (e: any) {
      lastError = e
      const isTransient =
        e?.code === 112 ||
        e?.code === 251 ||
        e?.errorLabels?.includes('TransientTransactionError') ||
        e?.message?.includes('Transaction with') ||
        e?.message?.includes('has been aborted') ||
        e?.message?.includes('There was a problem while uploading')
      if (!isTransient || attempt === maxRetries - 1) {
        throw e
      }
      const delay = Math.pow(2, attempt + 1) * 1500
      await new Promise((resolve) => setTimeout(resolve, delay))
    }
  }
  throw lastError
}
