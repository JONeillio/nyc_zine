/* Map pins for the Nicaragua map page (map.html), keyed by stop name in data.js.
   Coordinates are approximate, placed by hand to the town, pier or landmark, not the exact door.
   LEGS labels the arrow that arrives at a stop: how you get there and roughly how long it takes. */
const PLACES={
 'Land in Managua':[12.1415,-86.1682],
 'Car or shuttle to León':[12.4349,-86.8789],
 'Find the group, drop bags, eat':[12.4338,-86.8767],
 'Walk central León':[12.4349,-86.8789],
 'Las Peñitas for sunset':[12.3606,-87.0157],
 'Breakfast and pickup':[12.4349,-86.8789],
 'Cerro Negro boarding':[12.5063,-86.7020],
 'Back in León, food and a rest':[12.4349,-86.8789],
 'Shuttle León → San Jorge':[11.4560,-85.7968],
 'San Jorge, tickets, wait':[11.4560,-85.7968],
 'The ferry to Moyogalpa':[11.5392,-85.6968],
 'Taxi to Santa Cruz, check in':[11.4962,-85.5562],
 'Río Istián kayaking (leading choice)':[11.5165,-85.5895],
 'Wet Wednesday at Raindance':[11.4962,-85.5562],
 'Taxi to Moyogalpa':[11.5392,-85.6968],
 'Ferry back to San Jorge':[11.4560,-85.7968],
 'San Jorge → Granada':[11.9299,-85.9560],
 'Check in, Granada':[11.9299,-85.9560],
 'Explore colonial Granada':[11.9299,-85.9560],
 'La Calzada and a social hostel':[11.9302,-85.9505],
 'A short walk in Granada':[11.9296,-85.9598],
 'Shuttle to Managua airport':[12.1415,-86.1682]
};
const LEGS={
 'Car or shuttle to León':{mode:'car',label:'Car · about 2 h',how:'Private car or shuttle, 2–3 hours north. Leave as soon as immigration lets you. Not booked yet.'},
 'Las Peñitas for sunset':{mode:'car',label:'Taxi · 30 min',how:'Taxi or chicken bus to the coast, about 30 minutes. Only if the sunset earns the drive.'},
 'Cerro Negro boarding':{mode:'car',label:'Tour truck · 1 h',how:'The tour picks you up and drives out on dirt roads, about an hour.'},
 'Back in León, food and a rest':{mode:'car',label:'Tour truck back',how:'The tour drops you back in León mid-afternoon.'},
 'Shuttle León → San Jorge':{mode:'car',label:'Shuttle · 3½–5 h',how:'Direct shuttle south to the San Jorge ferry pier. Aim for a 7:00 start; be at the pier by 15:00.'},
 'The ferry to Moyogalpa':{mode:'ferry',label:'Ferry · 70 min',how:'Buy the ticket at the pier. Ferries roughly every 30–60 minutes; the last one leaves 17:30–18:00. Sit on deck.'},
 'Taxi to Santa Cruz, check in':{mode:'car',label:'Taxi · 45 min',how:'Taxi across the island from the Moyogalpa pier to Santa Cruz, about 45 minutes.'},
 'Río Istián kayaking (leading choice)':{mode:'car',label:'Taxi or moped',how:'Taxi, or a moped only with the licence and insurance sorted. Ask the hostel about the transfer.'},
 'Wet Wednesday at Raindance':{mode:'car',label:'Back by 3pm',how:'Back to the hostel for lunch and a shower before the party starts at 3.'},
 'Taxi to Moyogalpa':{mode:'car',label:'Taxi · 45 min',how:'Taxi back to the Moyogalpa pier. Not the first ferry after the party.'},
 'Ferry back to San Jorge':{mode:'ferry',label:'Ferry · 70 min',how:'The ferry back to the mainland.'},
 'San Jorge → Granada':{mode:'car',label:'Shuttle · 1½ h',how:'Shuttle or taxi north to Granada, about 1½ hours. Door to door today is 3–4½ hours.'},
 'La Calzada and a social hostel':{mode:'walk',label:'Walk · 5 min',how:'Walk east from the Parque Central down La Calzada.'},
 'A short walk in Granada':{mode:'walk',label:'Walk',how:'A slow loop of the colonial centre.'},
 'Shuttle to Managua airport':{mode:'car',label:'Shuttle · 75 min',how:'Shared or private shuttle, about 75 minutes. Leave 10:30–11:00 for the 15:40 flight.'}
};
