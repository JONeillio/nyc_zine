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
 'Car or shuttle to León':{label:'Car · about 2 h'},
 'Las Peñitas for sunset':{label:'Taxi · about 30 min'},
 'Cerro Negro boarding':{label:'Tour truck · about 1 h'},
 'Back in León, food and a rest':{label:'Tour truck back'},
 'Shuttle León → San Jorge':{label:'Shuttle · 3½–5 h'},
 'The ferry to Moyogalpa':{label:'Ferry · about 70 min',mode:'ferry'},
 'Taxi to Santa Cruz, check in':{label:'Taxi · about 45 min'},
 'Río Istián kayaking (leading choice)':{label:'Taxi or moped'},
 'Wet Wednesday at Raindance':{label:'Back by 3pm'},
 'Taxi to Moyogalpa':{label:'Taxi · about 45 min'},
 'Ferry back to San Jorge':{label:'Ferry · about 70 min',mode:'ferry'},
 'San Jorge → Granada':{label:'Shuttle or taxi · about 1½ h'},
 'Shuttle to Managua airport':{label:'Shuttle · about 75 min'}
};
