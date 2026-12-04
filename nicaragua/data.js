/* Nicaragua, 13–18 December 2026: León, Ometepe, Granada.
   Route from the revised plan agreed with the group (supersedes the earlier El Hoyo / Las Peñitas plan).
   Only the flights are booked. Prices are for one person, in USD, with pounds at a fixed rate.
   Facts were checked on 4 December 2026 from public listings; anything I could not confirm says so. */
const PHOTOS = {
  leon: {src: 'leon', alt: 'León’s rooftops and cathedral domes seen from the cathedral roof', caption: 'León from the cathedral roof'},
  leonpark: {src: 'leonpark', alt: 'Parque Central in León at night, lit up', caption: 'Parque Central, León, at night'},
  leonnight: {src: 'leonnight', alt: 'A León street in the evening, with old colonial walls', caption: 'Evening in León'},
  leonfruit: {src: 'leonfruit', alt: 'A fruit stall in León', caption: 'Fruit stall in León'},
  leonmural: {src: 'leonmural', alt: 'A wall painting beside Bar el Mirador in León', caption: 'Bar el Mirador and its mural, León'},
  tona: {src: 'tona', alt: 'A bottle of Toña, the local beer', caption: 'Toña, the local beer'},
  viaviaband: {src: 'viaviaband', alt: 'A band playing at ViaVia in León', caption: 'A band at ViaVia, León'},
  viaviaband2: {src: 'viaviaband2', alt: 'A band playing at ViaVia in León', caption: 'A band at ViaVia, León'},
  boarding: {src: 'boarding', alt: 'Someone sliding down Cerro Negro’s black slope on a board', caption: 'Volcano boarding on Cerro Negro'},
  ferry: {src: 'ferry', alt: 'A red, blue and yellow ferry at the pier with Ometepe’s volcano behind it', caption: 'The ferry pier, with Ometepe behind'},
  lake: {src: 'lake', alt: 'Ometepe seen across Lake Nicaragua, with sun on the water', caption: 'Ometepe across the lake'},
  fields: {src: 'fields', alt: 'Green fields below Concepción volcano', caption: 'Concepción above the fields'},
  omeview: {src: 'omeview', alt: 'Concepción volcano through trees on the lakeshore', caption: 'Concepción from the shore'},
  sunset: {src: 'sunset', alt: 'Concepción volcano as a black shape against an orange sunset', caption: 'Concepción at sunset'},
  ojo: {src: 'ojo', alt: 'A clear spring-fed pool surrounded by trees at Ojo de Agua', caption: 'Ojo de Agua'},
  sanramon: {src: 'sanramon', alt: 'San Ramón waterfall falling down a green rock face', caption: 'San Ramón waterfall'},
  plaza: {src: 'plaza', alt: 'Granada’s Parque Central with the yellow cathedral and a Nicaraguan flag', caption: 'Parque Central, Granada'},
  cathedral: {src: 'cathedral', alt: 'Granada cathedral, yellow with red domes', caption: 'Granada cathedral'},
  calzada: {src: 'calzada', alt: 'Tables spilling onto La Calzada, Granada, at night', caption: 'La Calzada at night'},
  calzada_day: {src: 'calzada_day', alt: 'La Calzada, Granada, by day, a pedestrian street lined with cafés', caption: 'La Calzada by day'},
  merced: {src: 'merced', alt: 'La Merced church and bell tower in Granada', caption: 'La Merced, Granada'},
  street: {src: 'street', alt: 'A horse-drawn carriage on a yellow-walled Granada street', caption: 'A Granada street'},
  mombacho: {src: 'mombacho', alt: 'Granada rooftops with Mombacho volcano behind', caption: 'Granada, with Mombacho behind'},
  isletas: {src: 'isletas', alt: 'Calm water and green banks among the Isletas de Granada', caption: 'Las Isletas'},
  penitasbeach: {src: 'penitasbeach', alt: 'Waves on the beach at Las Peñitas', caption: 'Las Peñitas beach'},
  penitassunset: {src: 'penitassunset', alt: 'Sunset over a Las Peñitas beach bar', caption: 'Sunset at a Las Peñitas beach bar'}
};

const TRIP = {
  fx: {gbpPerUsd: 0.764, checked: '22 November 2026', source: 'https://wise.com/gb/currency-converter/usd-to-gbp-rate/history/22-11-2026'},
  flight: {gbp: 783.8, label: 'Avianca return, already paid'},
  nights: [
    {day: 'Sun 13', where: 'León', what: 'Bed, to book (night 1 of 2)', kind: 'paid'},
    {day: 'Mon 14', where: 'León', what: 'Bed, to book (night 2 of 2)', kind: 'paid'},
    {day: 'Tue 15', where: 'Ometepe', what: 'Bed around Santa Cruz or Balgüe, to book (night 1 of 2)', kind: 'paid'},
    {day: 'Wed 16', where: 'Ometepe', what: 'Bed, to book (night 2 of 2)', kind: 'paid'},
    {day: 'Thu 17', where: 'Granada', what: 'Bed, to book (one night)', kind: 'paid'},
    {day: 'Fri 18', where: 'In the air', what: 'MGA 15:40 → JFK 00:10 Sat', kind: 'flight'}
  ],
  days: [
    {
      id: 'sun', day: 'Sunday', date: '13 December', short: '13', label: 'Land & León',
      subtitle: 'Land at 08:40, a car north to León, meet the group, drop the bag, keep the afternoon loose.',
      travel: 'Proposed: a private car or shuttle from the airport, 2–3 hours to León. The $80 whole-vehicle figure comes from an earlier check of a León operator and can be shared by up to four; a search today suggests private transfers can run less, so get a quote. Link the pickup to the real arrival, not a fixed time.',
      stops: [
        {time: '08:40', name: 'Land in Managua', text: 'The connection from San Salvador. Immigration, bags, a little cash, then out to the pickup. No sightseeing in Managua.', status: 'Booked', map: 'Augusto C. Sandino International Airport Managua', price: '$10 arrival tax, cash (reported; see Before you go)'},
        {time: '09:30–10:00', name: 'Car or shuttle to León', text: 'Leave the airport as soon as immigration allows. Aim to be in León around midday. Someone who’s on the same arrival can split the car.', status: 'To book', map: 'Parque Central León Nicaragua', url: 'https://www.leontrekkersnicaragua.com/transfers', link: 'Leontrekkers tariffs', price: '$80 for the vehicle, shareable to four (earlier check)'},
        {time: '12–2pm', name: 'Find the group, drop bags, eat', image: 'leonfruit', text: 'Find out first where the group is staying and join them if it suits you. Lunch is the market or a fritanga, chosen on the day.', status: 'Flexible', map: 'Mercado Central León Nicaragua'},
        {time: 'Afternoon', name: 'Walk central León', image: 'leonpark', text: 'You’ve flown overnight, so keep it light. Parque Central, the cathedral (its rooftop, if it’s open), the murals and the streets around them. No museum marathon.', status: 'Flexible', map: 'Parque Central León Nicaragua', url: 'https://www.mapanicaragua.com/en/municipio-de-leon/', link: 'León, tourism board'},
        {time: 'Afternoon, if it earns it', name: 'Las Peñitas for sunset', image: 'penitassunset', text: 'A Pacific beach village 30–45 minutes from León, with surf lessons, beach bars and sunsets. You weren’t impressed by the beach photos, so this is only worth the drive if the sunset, a lesson or the company makes it so. Don’t build the day around it.', status: 'Optional', map: 'Las Peñitas Nicaragua'},
        {time: 'Evening', name: 'A social hostel, a few drinks', image: 'viaviaband', text: 'Dinner somewhere local, then a hostel bar or a live-music night with the group. I found no listed event for this Sunday, so ask at the desk when you arrive.', status: 'Flexible'}
      ],
      breathing: 'Nothing here is fixed except the flight. If the afternoon turns into a long nap, that’s a good use of it.'
    },
    {
      id: 'mon', day: 'Monday', date: '14 December', short: '14', label: 'Cerro Negro',
      subtitle: 'Volcano boarding with the group, then a slow evening in León.',
      travel: 'The tour provides the transport. It’s half a day, so the rest of Monday stays open. Don’t book a second excursion on top.',
      stops: [
        {time: 'Morning', name: 'Breakfast and pickup', text: 'Ask which tour company the group has booked and join that one. Don’t double-book. Listings show starts at 07:00, 08:00, 12:30 and 14:00, so the departure time depends on what the group picked.', status: 'To confirm', map: 'León Nicaragua'},
        {time: 'Late morning–afternoon', name: 'Cerro Negro boarding', image: 'boarding', text: 'A safety briefing and gear, a hike up the black volcanic cone (roughly one to two hours, with the board on your back), then a slide down on a purpose-built board. About four to six hours in all.', status: 'To confirm', map: 'Cerro Negro Nicaragua', price: 'Listings $40–84; park fee reported $5–10, sometimes included'},
        {time: 'Afternoon', name: 'Back in León, food and a rest', image: 'leonmural', text: 'Shower, eat, and rest your legs. Leave the rest of the afternoon open.', status: 'Flexible', map: 'Parque Central León Nicaragua'},
        {time: 'Evening', name: 'Social hostel and local bars', image: 'tona', text: 'A Toña at a hostel bar or a place the group likes, and dinner. I found no dated event listing for Monday, so ask at the hostel.', status: 'Flexible'}
      ],
      breathing: 'The old El Hoyo overnight is out of the plan. If boarding finishes early, the afternoon belongs to León.'
    },
    {
      id: 'tue', day: 'Tuesday', date: '15 December', short: '15', label: 'To Ometepe',
      subtitle: 'The long travel day: León to the lake, a ferry across, and a bed on the island by late afternoon.',
      travel: 'León → San Jorge ferry terminal 3½–5 hours by road, the ferry about 70 minutes, then roughly 45 minutes by taxi to Santa Cruz. Sources disagree on the last ferry (17:30 to 18:00), so aim to be at the pier by 15:00 at the latest. One shuttle traveller paid $35 each for the direct run. Book a seat the day before, and ask for the ferry time.',
      stops: [
        {time: '06:30–07:00', name: 'Breakfast and checkout', text: 'Be packed the night before.', status: 'Flexible'},
        {time: '07:00–08:00', name: 'Shuttle León → San Jorge', text: 'A direct shuttle or a shared group transfer beats three bus connections. One operator lists a collectivo leaving León at 9:00, which would arrive around 13:00. A seven or eight o’clock start is better.', status: 'To book', map: 'San Jorge ferry terminal Rivas Nicaragua', price: '$35 a seat reported, private costs more'},
        {time: '12:00–13:00', name: 'San Jorge, tickets, wait', text: 'Buy the ferry ticket at the pier. Fares were C$35–70, about $1–2. Ferries run roughly every 30 to 60 minutes, but timetables vary by operator and weather.', status: 'To confirm', map: 'San Jorge ferry terminal Rivas Nicaragua', url: 'https://ometepeislandinfo.com/Ferry-Schedule', link: 'Ferry timetable', price: 'About $1–2'},
        {time: 'Early afternoon', name: 'The ferry to Moyogalpa', image: 'ferry', text: 'About an hour across the lake, with Concepción volcano ahead. Sit on deck.', status: 'To confirm', map: 'Moyogalpa Ometepe Nicaragua'},
        {time: '14:00–16:00', name: 'Taxi to Santa Cruz, check in', text: 'About 45 minutes across the island. Santa Cruz or Balgüe puts you close to Wednesday’s party and the social hostels. Don’t stay near the ferry just because it’s convenient.', status: 'To book', map: 'Santa Cruz Ometepe Nicaragua', price: 'Taxi about $8–25 for the car'},
        {time: 'Late afternoon', name: 'Sunset and a swim', image: 'sunset', text: 'Settle in, find the pool or the lakeshore and a good sunset spot. No strenuous hike on arrival day.', status: 'Flexible'},
        {time: 'Evening', name: 'Hostel dinner and drinks', text: 'Eat where you’re staying and meet people before the big day.', status: 'Flexible'}
      ],
      breathing: 'This is the day to protect. If you’re running late, skip León sightseeing in the morning, not the ferry.'
    },
    {
      id: 'wed', day: 'Wednesday', date: '16 December', short: '16', label: 'Wet Wednesday',
      subtitle: 'One nature morning on Ometepe, then the pool party at Raindance from 3pm.',
      travel: 'Choose one big morning activity, not three. A full volcano summit, a waterfall hike, kayaking and the party together will wreck the day. If you hire mopeds, check the licence and insurance conditions first, and never ride after drinking.',
      stops: [
        {time: '07:30', name: 'Breakfast', text: 'An early, easy breakfast.', status: 'Flexible'},
        {time: '08:00–12:30', name: 'Río Istián kayaking (leading choice)', image: 'omeview', text: 'Paddle the wetland channels between the two volcanoes. Birds and herons, and monkeys with luck. The one listing I found is two hours, a private trip meeting at Caiman’s Tours in Altagracia. Waterfall and kayak combined is a nine-hour day, which collides with the party.', status: 'To choose', map: 'Altagracia Ometepe Nicaragua', price: '$33 for two hours, listing'},
        {time: '12:30–14:00', name: 'Lunch, shower, rest', text: 'Back at the hostel before the party.', status: 'Flexible'},
        {time: '15:00', name: 'Wet Wednesday at Raindance', image: 'lake', text: 'A weekly outdoor pool party for backpackers, with DJs, games and a fire show. Hostel guests get in free; advance and door prices are listed on the hostel’s event page. It runs until the bar closes at 1am.', status: 'To confirm', map: 'Raindance Hostel Santa Cruz Ometepe Nicaragua', url: 'https://www.raindancehostel.com/wet-wednesday-ometepe', link: 'Wet Wednesday page', price: 'Free for guests; $12.99 advance; $12.50–15 at the door'},
        {time: '19:40', name: 'The fire performance', text: 'The hostel’s listed main event. One review gives 8pm, so go a little early.', status: 'To confirm'},
        {time: 'Until 1am', name: 'Music and dancing', text: 'Plan your way back before you start drinking. Sleeping at Raindance makes that easy.', status: 'Flexible'}
      ],
      breathing: 'The party is the day’s anchor. If the morning runs long, cut the activity, not the afternoon.'
    },
    {
      id: 'thu', day: 'Thursday', date: '17 December', short: '17', label: 'To Granada',
      subtitle: 'Back across the lake to Granada for a last night on your own. The group leaves today.',
      travel: 'Don’t book the earliest ferry after Wet Wednesday. Taxi to Moyogalpa about 45 minutes, ferry about 70 minutes, then a shuttle or taxi from San Jorge to Granada. The total is three to four and a half hours. The group goes separate ways today.',
      stops: [
        {time: 'Morning', name: 'Breakfast, recover, check out', text: 'Slow start. Say your goodbyes.', status: 'Flexible'},
        {time: 'Late morning', name: 'Taxi to Moyogalpa', text: 'Allow 45 minutes. Buy a ferry ticket at the pier.', status: 'To book', map: 'Moyogalpa Ometepe Nicaragua'},
        {time: 'Midday', name: 'Ferry back to San Jorge', image: 'ferry', text: 'About 70 minutes. Check the ferry timetable the day before.', status: 'To confirm', map: 'San Jorge ferry terminal Rivas Nicaragua', url: 'https://ometepeislandinfo.com/Ferry-Schedule', link: 'Ferry timetable'},
        {time: 'Early afternoon', name: 'San Jorge → Granada', text: 'A shared shuttle or a taxi. One guide says it can be done for under $5 by local transport, but it’s slower and needs bargaining. A shared transfer is listed at roughly $25–30.', status: 'To book', map: 'Granada Nicaragua', price: 'About $5–30'},
        {time: '15:00–16:00', name: 'Check in, Granada', text: 'A central, social hostel, or a private room if the price is right.', status: 'To book', map: 'Parque Central Granada Nicaragua'},
        {time: 'Late afternoon', name: 'Explore colonial Granada', image: 'calzada_day', text: 'Parque Central and the cathedral, La Calzada, La Merced’s bell tower for the view, the lakeshore for sunset.', status: 'Flexible', map: 'Parque Central Granada Nicaragua'},
        {time: 'Evening', name: 'La Calzada and a social hostel', image: 'calzada', text: 'Eat and drink on La Calzada. Hostal Azul lists free salsa lessons on Thursdays at 5pm, though the listing’s dates are inconsistent, so ask first. De Boca en Boca lists live music, with no nights given. I found no confirmed event for this exact Thursday.', status: 'Flexible', map: 'La Calzada Granada Nicaragua'}
      ],
      breathing: 'A good last evening is a walk, a meal and an easy drink. You’re up for the airport tomorrow.'
    },
    {
      id: 'fri', day: 'Friday', date: '18 December', short: '18', label: 'Granada & home',
      subtitle: 'A short morning in Granada, then the airport. Flight at 15:40.',
      travel: 'Granada to the airport is about 75 minutes by shared shuttle (some sources say less). Leave by 10:30–11:00 and be at the airport around noon. The transfer is the priority; don’t add a boat trip or a distant volcano.',
      stops: [
        {time: '07:30–08:00', name: 'Breakfast', text: 'Eat before you pack.', status: 'Flexible'},
        {time: '08:00–10:00', name: 'A short walk in Granada', image: 'merced', text: 'The market, the streets by the lake, or a coffee on the plaza. Las Isletas boat trips are tempting but only worth it if an early boat is certain.', status: 'Flexible', map: 'Parque Central Granada Nicaragua'},
        {time: '10:00–10:30', name: 'Collect bags', text: 'Check out and be ready.', status: 'Flexible'},
        {time: '10:30–11:00', name: 'Shuttle to Managua airport', text: 'A shared shuttle is listed from $22.50 and a private taxi about $65, about 75 minutes. Book the night before.', status: 'To book', map: 'Augusto C. Sandino International Airport Managua', url: 'https://espino.rezdy.com/607200/airport-shuttle-from-granada-to-managua-mga', link: 'Granada → airport shuttle', price: 'From $22.50 shared; about $65 private'},
        {time: '~Noon', name: 'At Managua airport', text: 'Leaves a long buffer for check-in and security.', status: 'Proposed'},
        {time: '15:40', name: 'Fly to San Salvador', text: 'Then the 18:25 connection, landing at JFK at 00:10 on Saturday. Recheck the airline itinerary before fixing pickups.', status: 'Booked'}
      ],
      breathing: 'Spend your córdobas before the airport.'
    }
  ],
  budget: {
    lines: [
      {id: 'leonBeds', label: 'León beds, Sun & Mon', low: 20, high: 35, kind: 'allowance', note: 'Two nights in a dorm, or your share. Nothing chosen yet.'},
      {id: 'omeBeds', label: 'Ometepe beds, Tue & Wed', low: 26, high: 45, kind: 'allowance', note: 'Two nights near Santa Cruz or Balgüe. A listing showed about $12 at El Zopilote and $40 for two at El Pital; Raindance wasn’t priced. Raindance guests get into Wet Wednesday free.'},
      {id: 'granadaBed', label: 'Granada bed, Thu', low: 10, high: 30, kind: 'allowance', note: 'A dorm, or a private room if the price is right. Not chosen.'},
      {id: 'arrive', label: 'Airport → León car, Sunday', low: 80, high: 80, kind: 'allowance', share: {capLow: 4, capHigh: 4, why: 'An earlier León tariff covers up to four'}, note: 'The earlier check of León operators. A search today suggests private transfers may cost less, so get a quote.'},
      {id: 'cerro', label: 'Cerro Negro boarding, Mon', low: 40, high: 75, kind: 'published', note: 'Listings run $40–84. Park fees $5–10 are included in some and not others. Use the group’s operator.'},
      {id: 'shuttleSJ', label: 'León → San Jorge shuttle, Tue', low: 35, high: 35, kind: 'published', note: 'One traveller’s report of a direct shuttle, 3½ hours. Unquoted.'},
      {id: 'ferry', label: 'Ferries, both ways', low: 2, high: 6, kind: 'published', note: 'C$35–70 each, about $1–2 a crossing.'},
      {id: 'islandTaxi', label: 'Moyogalpa ↔ Santa Cruz taxis', low: 8, high: 25, kind: 'allowance', share: {capLow: 4, capHigh: 3, why: 'A taxi car holds three or four'}, note: 'About 45 minutes each way, shared or private. Taxis are often cash. Unquoted.'},
      {id: 'nature', label: 'Wednesday morning activity', low: 33, high: 55, kind: 'published', note: 'Kayaking is listed at $33 for two hours. A guided waterfall hike costs more, with an entry fee on top. Not yet chosen.'},
      {id: 'wet', label: 'Wet Wednesday entry', low: 0, high: 15, kind: 'published', note: 'Free for Raindance guests. Otherwise $12.99 in advance, $12.50 at the door before 5pm, $15 after, per the hostel’s page (not checked by me). One review says free before 6pm, so ask.'},
      {id: 'toGranada', label: 'San Jorge → Granada, Thu', low: 5, high: 30, kind: 'allowance', note: 'Local transport can be under $5 but slow. A shared transfer is nearer $25–30.'},
      {id: 'depart', label: 'Granada → airport, Fri', low: 23, high: 65, kind: 'published', share: {capLow: 1, capHigh: 4, why: 'A private taxi, about $65, takes up to four; the shared shuttle is a per-seat price'}, note: 'A shared shuttle from $22.50, or a private taxi about $65.'},
      {id: 'food', label: 'Meals, coffee, water', low: 70, high: 110, kind: 'allowance', note: 'Six days. Hostel meals, markets and street food. Some dinners self-catered.'},
      {id: 'drinks', label: 'Drinks and evening entry', low: 50, high: 90, kind: 'allowance', note: 'Wet Wednesday is the big one. Personal spending, not a ticket price.'},
      {id: 'tax', label: 'Arrival tax', low: 10, high: 10, kind: 'official', note: 'Reported as $10 cash at arrival. The FCDO page I could read did not list it, so check. Departure tax is normally inside the ticket.'},
      {id: 'buffer', label: 'Contingency', low: 30, high: 50, kind: 'allowance', note: 'For a missed ferry, a taxi surprise or a card that won’t work.'}
    ],
    extras: [
      {label: 'Moped or scooter hire', range: 'Not priced', note: 'Only if licence and insurance conditions are met. Listings show deposits around $100 on a card. Check before you commit.'},
      {label: 'Las Isletas boat, Granada', range: 'Not priced', note: 'Only with a certain early departure. Skip if there’s doubt.'},
      {label: 'Departure tax, if not in the ticket', range: '$35–42', note: 'UK sources say $35 and is normally in the airfare; the US State Department lists $42. Check the ticket.'},
      {label: 'Private rooms instead of dorms', range: '+$30–60 across the trip', note: 'Unquoted.'}
    ],
    savings: [
      'Share the Sunday car with friends only if they truly travel with you. Four people under a four-person tariff makes $80 into $20.',
      'Stay at Raindance on Tuesday and Wednesday and Wet Wednesday is free, which can cover a good part of a night’s cost.',
      'Local buses and the ferry cost far less than shuttles, but they are slow and need bargaining. Tuesday is the wrong day for that.',
      'Skip the guide on the waterfall only if the group is walking together and the trail is clear. Ask the hostel first.'
    ]
  },
  options: [
    {id: 'kayak', image: 'omeview', title: 'Río Istián kayaking', tag: 'Leading choice · high interest',
      fit: 'Wildlife, water and the two volcanoes from low down. Easy on legs, so it leaves you fresh for 3pm.',
      cost: '$33 for a two-hour private trip (one listing, not a quote)', time: 'Two to four hours, plus the drive',
      gives: 'No big view from the top, and the wetland channels are better in the morning.',
      wild: 'Herons, tropical birds, and monkeys with luck.',
      note: 'A combined waterfall, kayak and sunset day exists (nine hours, about $130), which would take you past the start of the party. Don’t book it. Altagracia is on the other side of Concepción from Santa Cruz, so ask about the transfer time.',
      url: 'https://www.expedia.co.uk/things-to-do/private-kayaking-experience-in-ometepe.a4724840.activity-details', link: 'Kayak listing'},
    {id: 'ramon', image: 'sanramon', title: 'San Ramón waterfall', tag: 'The waterfall hike',
      fit: 'It’s the waterfall hike the group suggested: jungle, a big fall and the slopes of Maderas.',
      cost: 'A guide, an entry fee and transport. A packaged hike was listed from $150, though a guide alone is far less', time: 'Half a day. Sources vary from 30–40 minutes up from the parking area to 1½–2½ hours each way',
      gives: 'More effort, mud and heat, and the fall can be thin in the dry season (Wikivoyage says ask first).',
      wild: 'Birds and, with luck, monkeys in the forest.',
      note: 'Sources disagree on whether a guide is required. One says strongly recommended because trails fork and the rain changes things quickly. Ask your hostel.',
      url: 'https://www.lonelyplanet.com/points-of-interest/cascada-san-ramon/1324501', link: 'Lonely Planet'},
    {id: 'ojo', image: 'ojo', title: 'Ojo de Agua', tag: 'The easy swim',
      fit: 'Spring-fed pools in the trees. It’s a recovery morning after boarding, with no climb.',
      cost: 'An entry fee. Not checked', time: 'One to two hours',
      gives: 'No wildlife trip, no summit and no big view.',
      wild: 'Birds around the trees.',
      note: 'Could be added after kayaking if the timing works. Nothing about hours has been checked.',
      url: '', link: ''},
    {id: 'summit', image: 'sunset', title: 'A full volcano hike', tag: 'Not recommended on Wednesday',
      fit: 'The island’s defining hike, with Concepción or Maderas.',
      cost: 'A guide, a fee, a very early start', time: 'Most of a day',
      gives: 'It conflicts with a 3pm party start. You’d be wrecked for it.',
      wild: 'Cloud forest on Maderas.',
      note: 'Only if the group strongly prefers it over everything else and accepts the effect on the party. Use a reputable local guide.',
      url: '', link: ''}
  ],
  stays: [
    {id: 'raindance', image: 'lake', where: 'Ometepe · Santa Cruz', title: 'Raindance Hostel',
      text: 'A lively backpacker hostel with a pool, a social bar and restaurant, a treehouse and Wet Wednesday on its own doorstep. Resident guests get into the party free, and you can stumble home.',
      watch: 'Hostelworld and a review say it hosts the pool party every Wednesday; I couldn’t find 2026 ticket details. One review mentions a free Wednesday shuttle for the party, which suggests it’s not within walking distance of everywhere on the island.',
      price: 'Not priced', url: 'https://www.raindancehostel.com/', link: 'Raindance'},
    {id: 'zopilote', image: 'omeview', where: 'Ometepe · Balgüe', title: 'El Zopilote',
      text: 'An eco-hostel in the jungle with permaculture, rustic rooms and a backpacker culture. Dorms, private rooms, camping and hammocks.',
      watch: 'Quieter and more remote than the party hostels, and further from Wet Wednesday. Check how you’d get back afterwards.',
      price: 'A listing showed about $12 a night', url: 'https://ometepezopilote.net/', link: 'El Zopilote'},
    {id: 'pital', image: 'fields', where: 'Ometepe · Balgüe', title: 'El Pital',
      text: 'A chocolate-focused eco-hostel near Balgüe, social and set in nature. Interesting to visit even if you stay elsewhere.',
      watch: 'I found one aggregator listing only, with no dorm price.',
      price: 'A listing showed about $40 for two people', url: '', link: ''},
    {id: 'azul', image: 'calzada_day', where: 'Granada', title: 'Hostal Azul',
      text: 'A social hostel at Calle Morazán 205, central and walkable. Its listing shows free salsa lessons on Thursdays at 5pm, and trivia, rum and movie nights on other days.',
      watch: 'The listing’s “next event” dates are inconsistent, so ask whether the Thursday lesson still runs. Price and beds not checked.',
      price: 'Not priced', url: 'https://www.hostelworld.com/hostels/p/274782/hostal-azul/', link: 'Hostelworld'},
    {id: 'boca', image: 'calzada', where: 'Granada', title: 'De Boca en Boca',
      text: 'A social hostel with a lively atmosphere in guest reviews, and live music in its listed amenities.',
      watch: 'No nights are given for the music. Ask. Price and beds not checked.',
      price: 'Not priced', url: 'https://www.hostelworld.com/hostels/p/268806/de-boca-en-boca/', link: 'Hostelworld'}
  ],
  alternatives: [
    {id: 'penitas', image: 'penitasbeach', title: 'Las Peñitas on Sunday', tag: 'Optional Sunday afternoon',
      text: 'A beach village 30–45 minutes from León, with surf lessons, beach bars and a Pacific sunset. You weren’t keen on the beach photos, so it’s only worth the drive if the sunset or the lesson makes it so. It would cost you half the day, and you’re coming off the overnight flight.',
      note: 'Not priced, not booked.'},
    {id: 'bigfoot', image: 'tona', title: 'A León party hostel', tag: 'Optional Sunday or Monday night',
      text: 'León has hostels with organised drinking nights. They’re worth a look if the group is staying at one, but check the nights. Not the point of the trip, and I found no dated listing for either evening.',
      url: 'https://www.bigfoothostelleon.com/', link: 'Bigfoot León'},
    {id: 'summit2', image: 'sunset', title: 'Concepción or Maderas summit', tag: 'Only if the group insists',
      text: 'A summit hike takes most of a day and may be physically demanding. It conflicts with the party. If the group wants it, do it on Tuesday only if you arrive early, which is unlikely, or skip it.'},
    {id: 'isletas', image: 'isletas', title: 'Las Isletas boat trip', tag: 'Friday morning, only with a certain departure',
      text: 'A short boat trip among the small islands off Granada. A nice way to see the lake, but it risks the flight if the boat is late. Skip it unless the early boat is certain.'}
  ],
  bookings: [
    {id: 'group', kind: 'do', title: 'Ask where the group is staying in León', date: 'First', text: 'And which tour company they’ve chosen for Monday. Join them rather than booking separately.'},
    {id: 'insurance', kind: 'do', title: 'Insurance that covers it', date: 'Before you fly', text: 'Check for volcano boarding, kayaking, hiking on volcanoes and, if you’ll hire a moped, the vehicle and engine size. Cover for medical expenses and evacuation too.'},
    {id: 'leon', kind: 'book', title: 'León beds, Sun 13 and Mon 14', date: 'This week', text: 'Near where the group is staying. Ask if your bag can stay on Tuesday morning.', url: 'https://leon.viavia.world/home/hotel/', action: 'ViaVia León', cost: 35},
    {id: 'sunday', kind: 'book', title: 'Sunday airport → León', date: 'This week', text: 'A private car or shuttle, linked to your arrival flight. Ask for a quote. Share with anyone on the same arrival.', url: 'https://www.leontrekkersnicaragua.com/transfers', action: 'Leontrekkers', cost: 80},
    {id: 'cerro', kind: 'book', title: 'Cerro Negro boarding, Mon 14', date: 'This week', text: 'The group’s operator, time and price. Ask about gear, transport and the park fee.', cost: 75},
    {id: 'ometepe', kind: 'book', title: 'Ometepe beds, Tue 15 and Wed 16', date: 'This week', text: 'Raindance for the party, or El Zopilote or El Pital if the group wants nature. Ask where the group is staying first.', url: 'https://www.raindancehostel.com/', action: 'Raindance', cost: 45},
    {id: 'tuesday', kind: 'book', title: 'Tuesday: León → San Jorge → Ometepe', date: 'By Mon 14', text: 'A shuttle seat, the ferry time and the Santa Cruz taxi. Ask your hostel on Sunday. Don’t arrive at the pier after about 15:00.', url: 'https://ometepeislandinfo.com/Ferry-Schedule', action: 'Ferry timetable', cost: 70},
    {id: 'wet', kind: 'book', title: 'Wet Wednesday entry', date: 'Before Wed 16', text: 'Free if you sleep at Raindance. Otherwise buy in advance on the hostel’s page.', url: 'https://www.raindancehostel.com/wet-wednesday-ometepe', action: 'Wet Wednesday page', cost: 15},
    {id: 'nature', kind: 'book', title: 'Wednesday morning activity', date: 'Decide on Mon, book Tue', text: 'Kayaking is the leading choice. A two-hour private trip was listed at $33. Check the start and the transfer from Santa Cruz.', url: 'https://www.expedia.co.uk/things-to-do/private-kayaking-experience-in-ometepe.a4724840.activity-details', action: 'Kayak listing', cost: 55},
    {id: 'granada', kind: 'book', title: 'Granada bed, Thu 17', date: 'By Tue 15', text: 'Central and social. A private room could work if the price is right.', url: 'https://www.hostelworld.com/hostels/p/274782/hostal-azul/', action: 'Hostal Azul', cost: 30},
    {id: 'thu', kind: 'book', title: 'Thursday: Ometepe → Granada', date: 'By Wed 16', text: 'A taxi to Moyogalpa, the ferry, and a shuttle or taxi to Granada. Don’t book an early ferry after the party.', cost: 55},
    {id: 'friday', kind: 'book', title: 'Friday: Granada → airport', date: 'By Thu 17', text: 'A shared shuttle or a private taxi, leaving 10:30–11:00 for a 15:40 flight.', url: 'https://espino.rezdy.com/607200/airport-shuttle-from-granada-to-managua-mga', action: 'Granada shuttle', cost: 65},
    {id: 'moped', kind: 'do', title: 'Moped licence and insurance check', date: 'Before Tue 15', text: 'Only if the group wants mopeds. Confirm the licence category, the rental insurance and your travel policy. Otherwise use taxis. Never ride after the party.'},
    {id: 'cash', kind: 'do', title: 'Cash and cards', date: 'Before you fly', text: '$100 in cash is probably tight. Take small notes, and know where the ATMs are. Tell your bank you’re travelling.'},
    {id: 'flight', kind: 'do', title: 'Confirm the return flight', date: 'Before Fri 18', text: 'Open the Avianca booking and check the Managua times and terminal. 15:40 is recorded, not freshly issued.'},
    {id: 'vape', kind: 'do', title: 'Leave the vape at home', date: 'Before you pack', text: 'Nicaragua bans electronic cigarettes, including import and use. Customs can confiscate them.'}
  ],
  sources: [
    {name: 'GOV.UK: Nicaragua entry requirements', url: 'https://www.gov.uk/foreign-travel-advice/nicaragua/entry-requirements', what: 'E-cigarette ban, six months’ passport validity, visa-free stay'},
    {name: 'Ometepe ferry timetable', url: 'https://ometepeislandinfo.com/Ferry-Schedule', what: 'San Jorge–Moyogalpa; timetables vary, check at the pier'},
    {name: 'Raindance: Wet Wednesday', url: 'https://www.raindancehostel.com/wet-wednesday-ometepe', what: 'Hours and prices from the hostel’s page (not read directly)'},
    {name: 'Hostelworld: Raindance Hostel', url: 'https://www.hostelworld.com/hostels/p/323051/raindance-hostel/', what: 'Wednesday pool party confirmed, 2026 prices not'},
    {name: 'Río Istián kayak listing', url: 'https://www.expedia.co.uk/things-to-do/private-kayaking-experience-in-ometepe.a4724840.activity-details', what: 'Two hours, $33, Caiman’s Tours, Altagracia'},
    {name: 'San Ramón waterfall: Lonely Planet', url: 'https://www.lonelyplanet.com/points-of-interest/cascada-san-ramon/1324501', what: 'Trail and parking-area distances'},
    {name: 'Granada → airport shuttle', url: 'https://espino.rezdy.com/607200/airport-shuttle-from-granada-to-managua-mga', what: 'From $22.50, about 75 minutes'},
    {name: 'Welcome Pickups: airport → Granada', url: 'https://www.welcomepickups.com/managua/airport-to-granada/', what: 'Private transfer reference'},
    {name: 'Hostal Azul: free salsa lessons', url: 'https://www.salsavida.com/event/nicaragua/granada-nicaragaua/free-salsa-lessons-at-hostal-azul/', what: 'Thursdays, 5pm, per the listing'},
    {name: 'Leontrekkers transfers', url: 'https://www.leontrekkersnicaragua.com/transfers', what: '$80 León–airport, up to four (earlier check)'},
    {name: 'Wise USD/GBP, 22 Nov 2026', url: 'https://wise.com/gb/currency-converter/usd-to-gbp-rate/history/22-11-2026', what: 'Rate reference; sums use a fixed 0.764'}
  ],
  practical: [
    {head: 'Entry', text: 'No visa on a British passport for a short tourist stay (up to 90 days). Passport valid for six months after arrival. Have the return flight on your phone, since an onward flight can be asked for. A $10 arrival tax in cash is widely reported; the FCDO text I could read didn’t list it, so carry a $10 note.'},
    {head: 'No vapes', text: 'Electronic cigarettes are banned in Nicaragua, with or without nicotine. You can’t bring, use or sell them, and customs can confiscate them. Leave yours at home.'},
    {head: 'Money', text: 'Córdobas, about C$36–37 to the dollar. Dollars work in tourist places; change comes back in córdobas. $100 in cash is likely too little for ferries, taxis, shuttles, street food and some hostels. Carry small notes and know where the ATMs are, since they’re thin on Ometepe.'},
    {head: 'Insurance', text: 'Check the policy for volcano boarding, kayaking, volcano hiking and, if you hire a moped, the vehicle and engine size. Medical, evacuation and liability cover too. Don’t assume it’s all included.'},
    {head: 'Moped', text: 'Only with a licence for the vehicle’s category, rental insurance and a helmet. Listings ask for different categories for different bikes. If any of it isn’t sorted, take a taxi or an organised ride. Never ride after Wet Wednesday.'},
    {head: 'Pack light', text: 'Quick-dry shorts, T-shirts, swimwear, walking shoes for volcanic gravel, a cap, sunglasses, high-SPF sunscreen, repellent, a water bottle, a dry bag or waterproof phone pouch, a power bank, document copies and a few basic first-aid bits. Light long trousers help against insects.'},
    {head: 'Keep it low key', text: 'No drone, no photos of police or the army, give protests a wide berth. Check the FCDO page the week before you go.'}
  ]
};
