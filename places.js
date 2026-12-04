/* Map pins for the New York map page (map.html), keyed by stop name in data.js.
   Coordinates are approximate, placed by hand to the address or landmark.
   LEGS labels the arrow that arrives at a stop, where the way there is worth saying. */
const PLACES={
 'The Ear Inn':[40.7262,-74.0105],
 'Bushwick Collective & coffee':[40.7071,-73.9226],
 'Ridgewood and Rudy’s Bakery':[40.7028,-73.9065],
 'Sideshow NYC':[40.7133,-73.8985],
 'Neir’s Tavern':[40.6907,-73.8616],
 'Jackson Heights, on foot':[40.7471,-73.8916],
 'Terraza 7':[40.7438,-73.8789],
 'La Noche de las Velitas':[40.7563,-73.8735],
 'A and V at One Station Plaza':[40.7615,-73.7700],
 'Russ & Daughters':[40.7224,-73.9882],
 'Essex Market & Orchard Street':[40.7187,-73.9878],
 'Tenement Museum':[40.7188,-73.9900],
 'The record, zine and punk cluster':[40.7289,-73.9851],
 'Wild Horses':[40.7254,-73.9918],
 'Washington Square Park tree lighting':[40.7312,-73.9971],
 'Lucinda’s bluegrass':[40.7287,-73.9817],
 'Mona’s hot-jazz jam':[40.7305,-73.9784],
 'Mother of Junk & Williamsburg':[40.7170,-73.9585],
 'The NutWAACKer at the Guggenheim':[40.7830,-73.9590],
 'Burp Castle':[40.7280,-73.9882],
 'Please Don’t Tell':[40.7270,-73.9837],
 'Brooklyn Heights breakfast & the Promenade':[40.6960,-73.9978],
 'New York Transit Museum':[40.6905,-73.9900],
 'Atlantic Avenue & Sahadi’s':[40.6904,-73.9947],
 'Gowanus holiday market':[40.6795,-73.9858],
 'Lucky 13 Saloon':[40.6800,-73.9836],
 'City Reliquary':[40.7141,-73.9546],
 'Williamsburg vintage and independent shops':[40.7166,-73.9541],
 'Williamsburg dive bars and live music':[40.7160,-73.9615],
 'Queens Museum: the Panorama':[40.7458,-73.8467],
 'K’s performance':[40.7676,-73.9656],
 'John Wick’s Continental exterior':[40.7050,-74.0081],
 'The Charging Bull':[40.7056,-74.0134],
 'Chinatown with A and V':[40.7144,-73.9981],
 'A lift to JFK for Nicaragua':[40.6413,-73.7781],
 'Land at JFK, taxi to Bayside':[40.6413,-73.7781],
 'Museum of the Moving Image':[40.7563,-73.9240],
 'The Met Cloisters':[40.8649,-73.9319],
 'Taxi to JFK for home':[40.6413,-73.7781]
};
PLACES['Back to Bayside for the bag']=[40.7686,-73.7774];
/* Where Google Maps should search for a stop that has no address of its own. */
const QUERY={'Back to Bayside for the bag':'Bayside, Queens, NY','Land at JFK, taxi to Bayside':'JFK Airport'};
const BAYSIDE={name:'Bayside',ll:[40.7686,-73.7774],q:'Bayside, Queens, NY'};
/* How you get to each stop from the one before. lines: subway or rail bullets. how: the instruction.
   from: where the leg starts when it isn't the previous stop. All suggestions; Directions gives live times. */
const LEGS={
 'Ridgewood and Rudy’s Bakery':{mode:'walk',label:'Walk · 20 min',how:'Walk east into Ridgewood, about 20 minutes. Or one stop on the L to Myrtle–Wyckoff Avs.'},
 'Sideshow NYC':{mode:'car',label:'Taxi · 10 min',how:'A short taxi or Uber. Drop it if the morning runs long.'},
 'Neir’s Tavern':{mode:'car',label:'Taxi · 15 min',how:'Taxi or Uber, about 15 minutes. The trains don’t link Ridgewood and Woodhaven well.'},
 'Jackson Heights, on foot':{mode:'car',label:'Taxi · 20 min',how:'Taxi or Uber, about 20 minutes, or check the bus in Directions. Aim to arrive by 3:40.'},
 'Terraza 7':{mode:'walk',label:'Walk · 12 min',how:'Walk east along Roosevelt Avenue under the 7 train, about 12 minutes.'},
 'La Noche de las Velitas':{mode:'walk',label:'Walk · 20 min',how:'Walk up to 34th Avenue and east to 94th Street, about 20 minutes. Be there by 5:25.'},
 'A and V at One Station Plaza':{lines:['7','LIRR'],label:'7 + LIRR · 40 min',how:'7 train from Junction Blvd to Flushing–Main St, then the LIRR one stop to Bayside, or the Q13 bus. Leave by 7:10.'},
 'Essex Market & Orchard Street':{mode:'walk',label:'Walk · 5 min',how:'Walk south down Essex Street, about 5 minutes.'},
 'Tenement Museum':{mode:'walk',label:'Walk · 3 min',how:'Round the corner on Orchard Street.'},
 'The record, zine and punk cluster':{mode:'walk',label:'Walk · 20 min',how:'Walk north through the East Village, about 20 minutes. Lunch on the way.'},
 'Wild Horses':{mode:'walk',label:'Walk · 10 min',how:'Walk west to the Bowery, about 10 minutes.'},
 'Washington Square Park tree lighting':{mode:'walk',label:'Walk · 12 min',how:'Walk west along 4th Street, about 12 minutes.'},
 'Lucinda’s bluegrass':{mode:'walk',label:'Walk · 15 min',how:'Walk east to Avenue A, about 15 minutes, with dinner on the way.'},
 'Mona’s hot-jazz jam':{mode:'walk',label:'Walk · 5 min',how:'Up Avenue A and across to Avenue B, about 5 minutes.'},
 'The NutWAACKer at the Guggenheim':{lines:['L','4','5','6'],label:'L + 4/5/6 · 45 min',how:'L from Bedford Av to Union Sq, then the 4, 5 or 6 uptown to 86 St, and walk west to Fifth Avenue, about 10 minutes.'},
 'Burp Castle':{lines:['L'],label:'L · 15 min',how:'L from Bedford Av to 3 Av, then a 5-minute walk to East 7th Street. From the Guggenheim instead: the 6 from 86 St to Astor Pl.'},
 'Please Don’t Tell':{mode:'walk',label:'Walk · 5 min',how:'Walk east to St Marks Place, about 5 minutes. The phone booth is inside Crif Dogs.'},
 'New York Transit Museum':{mode:'walk',label:'Walk · 15 min',how:'Walk east through Brooklyn Heights to Boerum Place, about 15 minutes.'},
 'Atlantic Avenue & Sahadi’s':{mode:'walk',label:'Walk · 8 min',how:'Walk west down Atlantic Avenue, about 8 minutes.'},
 'Gowanus holiday market':{mode:'walk',label:'Walk · 20 min',how:'Walk south and across the canal to Third Avenue, about 20 minutes.'},
 'Lucky 13 Saloon':{mode:'walk',label:'Walk · 3 min',how:'Round the corner to Sackett Street.'},
 'City Reliquary':{lines:['G'],label:'G · 40 min',how:'Walk to Carroll St, then the G to Metropolitan Av and a 5-minute walk.'},
 'Williamsburg vintage and independent shops':{lines:['G'],label:'G · 40 min',how:'Walk to Carroll St, then the G to Metropolitan Av and walk up to North 6th Street.'},
 'Williamsburg dive bars and live music':{mode:'walk',label:'Walk · 10 min',how:'Walk south-west to Metropolitan Avenue, about 10 minutes.'},
 'K’s performance':{lines:['7','6'],label:'7 + 6 · 60 min',how:'7 train from Mets–Willets Point to Grand Central, then the 6 to 68 St–Hunter College and a 5-minute walk to Park Avenue. Be seated by 7.'},
 'The Charging Bull':{mode:'walk',label:'Walk · 5 min',how:'Walk west along Beaver Street to Bowling Green, about 5 minutes.'},
 'Chinatown with A and V':{lines:['J','Z'],label:'J/Z · 15 min',how:'J or Z from Broad St to Canal St, or a 25-minute walk up Broadway.'},
 'A lift to JFK for Nicaragua':{mode:'car',label:'Friends drive you',how:'Your friends are driving you. Agree the pickup time; the flight is 1:40am.'},
 'Museum of the Moving Image':{lines:['LIRR','M','R'],from:BAYSIDE,label:'LIRR + M/R',how:'LIRR to Woodside, then the M or R to Steinway St. Or the Q13 or Q28 to Flushing and the 7.'},
 'City Reliquary@return':{lines:['M','G'],label:'M + G · 40 min',how:'M from Steinway St to Court Sq, then the G to Metropolitan Av.'},
 'The Met Cloisters':{lines:['LIRR','A'],from:BAYSIDE,label:'LIRR + A · 1½ h',how:'LIRR to Penn Station, the A train to 190 St, then walk up through Fort Tryon Park.'},
 'Back to Bayside for the bag':{lines:['A','LIRR'],label:'A + LIRR · 1½ h',how:'A train down to Penn Station, then the LIRR to Bayside. Leave the Cloisters by 1:30.'},
 'Taxi to JFK for home':{mode:'car',label:'Taxi · 30–45 min',how:'Taxi at about 4:15 for the 7:25pm flight.'}
};
/* Photos added for the map page, beyond the zine's own. */
const STOP_PHOTOS={
 'Ridgewood and Rudy’s Bakery':['ridgewood'],'Neir’s Tavern':['neirs'],'Jackson Heights, on foot':['jhfood'],
 'Russ & Daughters':['russ'],'Essex Market & Orchard Street':['essex'],'Tenement Museum':['tenement'],
 'The record, zine and punk cluster':['evillage'],'Wild Horses':['bowery'],'Lucinda’s bluegrass':['alphabet'],
 'Brooklyn Heights breakfast & the Promenade':['promenade'],'Atlantic Avenue & Sahadi’s':['atlantic'],'Gowanus holiday market':['gowanus'],'Lucky 13 Saloon':['lucky13']
};
const PHOTO_INFO={
 ridgewood:'The Ridgewood Theatre marquee',neirs:'Neir’s Tavern, Woodhaven, since 1829',jhfood:'Samosas in Jackson Heights',
 russ:'Russ & Daughters on East Houston Street',essex:'Essex Market at night',tenement:'The Lower East Side tenements',
 evillage:'St Marks Place, East Village, in winter',bowery:'The Bowery',alphabet:'The East Village at dusk',
 promenade:'The Brooklyn Heights Promenade',atlantic:'Atlantic Avenue, Brooklyn',gowanus:'The Gowanus Canal',lucky13:'A band at Lucky 13 Saloon'
};
