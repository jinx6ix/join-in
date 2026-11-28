import { lexicalDoc, lexicalFromParagraphs as paras } from '../../src/utilities/lexical'

const p = (text: string) => ({ type: 'p' as const, text })
const h = (text: string) => ({ type: 'h3' as const, text })
const rc = (anchorId: string, heading: string, lead: string, blocks: any[]) => ({ blockType: 'richContent', anchorId, heading, headingLevel: 'h2', lead, body: lexicalDoc(blocks), showInContents: true, published: true })
const faq = (category: string, heading: string) => ({ blockType: 'faq', heading, faqLimit: 8, category, published: true })
const qa = (heading: string, items: [string, string][]) => ({ blockType: 'shortAnswers', heading, items: items.map(([question, a]) => ({ question, answer: paras([a]) })), published: true })
const cta = (heading: string, intro: string) => ({ blockType: 'ctaSection', heading, introduction: paras([intro]), cta1Label: 'Explore Join Tours', cta1Url: '/join-tours', cta2Label: 'Explore Budget Tours', cta2Url: '/budget-tours', published: true })

const mk = (slug: string, title: string, answer: string, focus: string, kws: string[], metaTitle: string, metaDesc: string, layout: any[]) => ({
  slug, title, hero: { type: 'none' }, layout,
  meta: { title: metaTitle, description: metaDesc },
  seoExtras: { focusKeyword: focus, keywords: kws.map((keyword) => ({ keyword })), answerSummary: answer },
})

export const PAGES = [
  mk('join-tours', 'Join-in tours in Kenya', 'Join-in tours are group safaris on fixed dates. You share the vehicle and guide with other travellers, so each person pays less. Prices start from $499.', 'join in safari Kenya',
    ['join in tours Kenya', 'group safari Kenya', 'shared safari Nairobi', 'solo traveller safari'], 'Join-in Safari Tours in Kenya from $499', 'Browse join-in safari tours in Kenya. Share the vehicle and the cost, meet travellers and pay 30% to book. See fixed dates and book online.', [
      rc('how-join-in-tours-work', 'How join-in tours work', 'You pick a fixed departure, book your seat and travel with a small group.', [
        p('Every join-in tour has a set start date, route and guide. You book one or more seats on a departure. On the day, you meet your group and travel together in one safari vehicle.'),
        p('Group size is limited, so everyone gets a window seat. You split the vehicle and guide costs, which keeps your price low. Solo travellers, couples and friends are all welcome.'),
        h('What is included'), { type: 'ul', items: ['Shared safari vehicle with a pop-up roof', 'Professional driver-guide', 'Park entry fees and accommodation as listed', 'Meals as listed on each tour page'] },
        p('Each tour page shows the dates, the seats left and the exact price. You pay a 30% deposit to book and the rest on arrival.'),
      ]),
      { blockType: 'upcomingDepartures', heading: 'Next join-in departures', introduction: paras(['Pick a date and book your seat.']), departureLimit: 8, tourType: 'join-in', published: true },
      faq('join-in', 'Join-in tour FAQ'), cta('Book your join-in safari', 'Pick a departure and pay a 30% deposit to secure your seat.'),
    ]),
  mk('budget-tours', 'Budget safari tours in Kenya', 'Budget safaris keep costs low with simple lodging and shared or small-group vehicles. You choose your own dates, and prices start from $699.', 'budget safari Kenya',
    ['cheap safari Kenya', 'affordable Kenya safari', 'budget tours East Africa', 'low cost safari Nairobi'], 'Budget Safari Tours in Kenya from $699', 'Browse budget safari tours in Kenya. Choose your own dates, enjoy daily game drives and pay only 30% to book your trip online.', [
      rc('how-budget-tours-work', 'How budget tours work', 'You choose your own date and group size, and the price per person drops for bigger groups.', [
        p('Budget tours are made for travellers who want flexibility and a low price. You pick the start date, add your travellers and book. Your tour runs for your group on the day you choose.'),
        p('To keep costs down, we use simple, clean lodges and tented camps, set menus and efficient routes. You still travel in a safari vehicle with a pop-up roof and spend your days on game drives with a local guide.'),
        h('How group pricing works'), p('The more travellers in your group, the lower the price per person. The booking form shows your exact price before you pay.'),
        p('You pay a 30% deposit to book and the balance on arrival.'),
      ]),
      faq('budget', 'Budget tour FAQ'), cta('Book your budget safari', 'Choose your dates and pay a 30% deposit to secure your trip.'),
    ]),
  mk('destinations', 'Safari destinations in Kenya', 'We run join-in and budget safaris to Kenya’s best parks, including the Masai Mara, Amboseli, Lake Nakuru and Tsavo.', 'Kenya safari destinations',
    ['Masai Mara safari', 'Amboseli safari', 'Lake Nakuru safari', 'Tsavo safari'], 'Kenya Safari Destinations | Join-in & Budget', 'Explore Kenya safari destinations: Masai Mara, Amboseli, Lake Nakuru and Tsavo. Compare join-in and budget tours for every park.', [
      rc('choosing-a-destination', 'How do I choose a safari destination?', 'Pick the park that matches the wildlife and the time you have.', [
        p('The Masai Mara is best for big cats and, in season, the wildebeest migration. Amboseli is best for elephants and views of Mount Kilimanjaro. Lake Nakuru is a compact park for birdlife and rhinos, ideal for a short trip. Tsavo suits travellers who want space and fewer crowds.'),
        p('If you only have two or three days, choose a nearby park like Lake Nakuru or Amboseli. If you have four days or more, add the Masai Mara.'),
      ]),
      qa('Destination quick answers', [['Which park is best for elephants?', 'Amboseli is known for large elephant herds with Mount Kilimanjaro behind them.'], ['Which park is best for big cats?', 'The Masai Mara is Kenya’s best-known park for lions, leopards and cheetahs.'], ['Which park suits a short trip?', 'Lake Nakuru works well for a quick two-day safari from Nairobi.']]), faq('destinations', 'Destination FAQ'),
    ]),
  mk('departures', 'Upcoming safari departures', 'See the next join-in departure dates, the seats left and the price per person. Book a seat with a 30% deposit.', 'safari departures Kenya',
    ['join in safari dates', 'group safari departure dates Kenya'], 'Upcoming Join-in Safari Departures in Kenya', 'See upcoming join-in safari departure dates, seats left and prices. Pick a date and secure your seat with a 30% deposit.', [
      rc('how-departures-work', 'How do join-in departures work?', 'Each departure is a set date with a limited number of seats.', [
        p('A departure is a group trip that leaves on a fixed date. Each one has a limited number of seats in the safari vehicle. When the seats are gone, the departure shows as fully booked.'),
        p('Choose a date, add your travellers and pay a 30% deposit to secure your seats. You pay the balance on arrival.'),
      ]),
      qa('Quick answers about departures', [['How many seats are on a departure?', 'Each departure has a small number of seats in one safari vehicle. The page shows the seats left.'], ['Can I book a single seat?', 'Yes. Solo travellers can book one seat and join the group.'], ['What if a date is fully booked?', 'Choose another departure, or choose a budget tour and pick your own date.']]), faq('booking', 'Departure and booking FAQ'),
    ]),
  mk('posts', 'Safari blog and travel guides', 'Read safari tips, destination guides and advice for planning a join-in or budget trip in Kenya.', 'Kenya safari tips',
    ['safari travel guide Kenya', 'safari packing list', 'budget safari tips'], 'Kenya Safari Blog and Travel Guides', 'Safari tips, destination guides and planning advice for join-in and budget travellers in Kenya and East Africa.', [
      rc('what-you-will-find', 'What will I find on the blog?', 'Practical advice for planning a join-in or budget safari in Kenya.', [
        p('Our articles cover when to go, what to pack, how park fees work and what to expect on a game drive. We write them for first-time safari travellers.'),
      ]),
      qa('Quick answers about the blog', [['Who writes the guides?', 'Our local team writes the guides from real trips.'], ['Are the tips for first-time travellers?', 'Yes. We explain each topic in plain language.']]), faq('general', 'Safari planning FAQ'),
    ]),
  mk('about', 'About JaeTravel Join-in & Budget Safaris', 'We are the join-in and budget safari brand of JaeTravel Expeditions, a Kenya-based safari company. We run shared group tours and low-cost safaris across Kenya and East Africa.', 'about JaeTravel safaris',
    ['JaeTravel Expeditions', 'Kenya safari company', 'local safari operator'], 'About JaeTravel Join-in & Budget Safaris', 'Meet the team behind JaeTravel join-in and budget safaris. A Kenya-based operator making safaris affordable, safe and sociable.', [
      rc('who-we-are', 'Who we are', 'We are a Kenya-based safari operator that makes wildlife travel affordable.', [
        p('JaeTravel Join-in & Budget Safaris is the group and budget travel brand of JaeTravel Expeditions. We run shared departures and low-cost tours across Kenya and East Africa.'),
        p('Our aim is simple: to help more people see East Africa’s wildlife without paying private-tour prices. We work with local guides, keep our groups small and explain every price clearly.'),
        h('What we believe'), { type: 'ul', items: ['Safaris should be affordable and open to everyone.', 'Local guides and communities should benefit from tourism.', 'Prices and payment terms should be clear before you book.'] },
        p('For a premium or private safari, visit our parent company, JaeTravel Expeditions.'),
      ]),
      qa('Quick answers about us', [['Who runs these tours?', 'JaeTravel Expeditions, a Kenya-based safari company, runs these tours.'], ['Where do you operate?', 'We run tours across Kenya and East Africa, starting in Nairobi.'], ['How do I pay?', 'You pay a 30% deposit online or by card. You pay the balance on arrival.']]), faq('general', 'About our safaris: FAQ'),
      cta('Plan your safari with us', 'Choose a tour and pay a 30% deposit to secure your place.'),
    ]),
  mk('contact', 'Contact us', 'Call or WhatsApp +254 726 485 228, or email join-in@jaetravel.co.ke. For general enquiries, email info@jaetravel.co.ke.', 'contact JaeTravel safaris',
    ['safari booking help', 'join in safari enquiries'], 'Contact JaeTravel Join-in & Budget Safaris', 'Contact our team to plan a join-in or budget safari. Call or WhatsApp +254 726 485 228 or email join-in@jaetravel.co.ke.', [
      rc('how-to-reach-us', 'How can I contact you?', 'Call or WhatsApp +254 726 485 228, or email join-in@jaetravel.co.ke.', [
        p('Our team answers questions about tours, dates, prices, accessibility and payments. For bookings and join-in tours, email join-in@jaetravel.co.ke. For general enquiries, email info@jaetravel.co.ke.'),
        p('You can also call or WhatsApp us on +254 726 485 228. We reply as quickly as we can during business hours.'),
      ]),
      faq('booking', 'Booking questions'), cta('Ready to book?', 'Choose a tour and pay a 30% deposit online or by card.'),
    ]),
  mk('accessible-travel', 'Accessible safari travel', 'We offer accessible options on many tours. Tell us your needs and we will match you with a suitable safari, vehicle and route.', 'accessible safari Kenya',
    ['wheelchair accessible safari', 'accessible travel Kenya', 'inclusive safari tours'], 'Accessible Safari Travel in Kenya | JaeTravel', 'Accessible and inclusive safaris in Kenya. Tell us your needs and we will match you with a suitable join-in or budget tour.', [
      rc('accessible-options', 'What accessible options do you offer?', 'We offer accessible options on many tours and plan each trip around your needs.', [
        p('Every traveller is different. Tell us about your mobility, dietary or medical needs before you book, and we will recommend a suitable tour, vehicle and route.'),
        p('Contact us on +254 726 485 228 or join-in@jaetravel.co.ke and we will talk through your trip with you.'),
      ]),
      qa('Accessible travel quick answers', [['Do you offer accessible tours?', 'Yes. We offer accessible options on many tours.'], ['How do I plan an accessible trip?', 'Tell us your needs and we will match you with a suitable tour.']]),
      faq('general', 'Accessible travel FAQ'),
    ]),
  mk('payment-terms', 'Payment terms', 'You pay a 30% deposit online or by card to confirm your booking. You pay the remaining balance when you arrive for your tour.', 'safari payment terms',
    ['safari deposit 30%', 'pay on arrival safari', 'safari booking payment'], 'Payment Terms | 30% Deposit, Balance on Arrival', 'Our payment terms: pay a 30% deposit online or by card to book, and pay the balance on arrival. Read how booking and payments work.', [
      rc('deposit-and-balance', 'How do payments work?', 'Pay 30% online or by card to book. Pay the rest when you arrive.', [
        h('Deposit'), p('To confirm your booking, you pay a deposit of 30% of the total tour price. The deposit secures your seats or your dates.'),
        h('Balance'), p('You pay the remaining 70% when you arrive for your tour, as set out in your booking confirmation.'),
        h('Ways to pay'), p('You can pay your deposit online or by card on our secure payment page. Where available, you can also pay by mobile money.'),
        h('Questions'), p('Call or WhatsApp +254 726 485 228 or email join-in@jaetravel.co.ke for help with any payment.'),
      ]),
      qa('Payment quick answers', [['How much is the deposit?', 'The deposit is 30% of the tour price.'], ['When do I pay the balance?', 'You pay the remaining 70% when you arrive for your tour.'], ['Can I pay by card?', 'Yes. You can pay your deposit online or by card.']]), faq('payment', 'Payment FAQ'),
    ]),
  mk('privacy-policy', 'Privacy policy', 'This policy explains what personal information we collect when you book a tour or contact us, how we use it and how to ask us about it.', 'privacy policy',
    ['data protection', 'booking data'], 'Privacy Policy | JaeTravel Join-in & Budget Safaris', 'How JaeTravel collects, uses and protects your personal information when you book a join-in or budget safari or contact our team.', [
      rc('information-we-collect', 'What information do we collect?', 'We collect the details you give us to book and run your tour.', [
        p('When you book or contact us, we collect your name, email address, phone number, country, travel dates, traveller details and any needs you tell us about, such as dietary or accessibility requirements.'),
        p('Payments are handled by our payment providers. We do not store your full card number.'),
        h('How we use it'), p('We use your information to manage your booking, take payments, contact you about your trip and meet our legal duties. We do not sell your personal information.'),
        h('Your choices'), p('You can ask to see, correct or delete your information by emailing join-in@jaetravel.co.ke.'),
      ]),
      qa('Privacy quick answers', [['Do you sell my data?', 'No. We do not sell your personal information.'], ['How do I ask for my data to be deleted?', 'Email join-in@jaetravel.co.ke and we will help.']]),
    ]),
  mk('terms-and-conditions', 'Terms and conditions', 'These terms explain how bookings work with JaeTravel Join-in & Budget Safaris. Payments are covered in our payment terms.', 'safari booking terms',
    ['safari terms and conditions', 'booking terms Kenya'], 'Terms and Conditions | JaeTravel Safaris', 'The terms that apply when you book a join-in or budget safari with JaeTravel, including how bookings and payments work.', [
      rc('booking-terms', 'What terms apply to my booking?', 'Your booking is confirmed when your deposit is received.', [
        p('A booking is confirmed when we receive your deposit. Prices, dates and inclusions are shown on each tour page and in your booking confirmation.'),
        p('Payment details, including the 30% deposit and the balance on arrival, are set out in our payment terms.'),
        p('For anything not covered here, contact us on +254 726 485 228 or join-in@jaetravel.co.ke.'),
      ]),
      qa('Booking quick answers', [['When is my booking confirmed?', 'Your booking is confirmed when we receive your deposit.'], ['Where are payment rules?', 'They are in our payment terms page.']]),
    ]),
]
