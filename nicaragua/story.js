/* How each page reads as a magazine page. Photos lead with the place.
   x, y, w, h are % of the collage box; r is rotation in degrees; stop links a photo to that stop's details;
   pos sets the focal point so the crop keeps the subject. Photo ids are keys of PHOTOS in data.js. */
const STORY={
 sun:{kicker:'ARRIVAL',tile:'Land & León',cover:'leonpark',line:'Off the red-eye, two hours north, find the group.',pieces:[
  {img:'leonpark',x:0,y:0,w:100,h:42,kind:'cut',stop:3,time:'AFTERNOON',label:'León',lp:'big'},
  {img:'leonfruit',x:1,y:40,w:46,h:27,r:-3,kind:'border',stop:2,label:'Lunch',pos:'center 60%'},
  {img:'penitassunset',x:49,y:41,w:51,h:28,r:2.5,kind:'border tape',stop:4,label:'Peñitas · maybe',lp:'blue'},
  {img:'viaviaband2',x:30,y:68,w:44,h:20,r:-1.5,kind:'border',stop:5,time:'EVENING',label:'A social bar',lp:'right'},
  {note:'Land 08:40. Car north. Nothing planned till you’ve slept.',x:2,y:71,w:27,r:-1.5,kind:'sticker'},
  {note:'Ask where the group is staying first.',x:76,y:73,w:23,r:1.5,kind:'hand'},
  {note:'Peñitas only if the sunset earns the drive.',x:2,y:90,w:60,r:-1,kind:'handl'}]},
 mon:{kicker:'THE BIG ONE',tile:'Cerro Negro',cover:'boarding',line:'Slide down a volcano on a board. Then a slow León evening.',pieces:[
  {img:'boarding',x:0,y:0,w:100,h:44,kind:'cut',stop:1,time:'THE TOUR',label:'Cerro Negro',lp:'big'},
  {img:'leonmural',x:1,y:42,w:48,h:26,r:-2.5,kind:'border',stop:2,label:'Back in León',lp:'right'},
  {img:'tona',x:62,y:43,w:36,h:30,r:3,kind:'border tape',stop:3,label:'Evening',pos:'center 40%'},
  {note:'Join the group’s tour. Don’t double-book.',x:2,y:70,w:46,r:-1.5,kind:'sticker'},
  {note:'Half a day. The rest is yours.',x:52,y:76,w:46,r:1.5,kind:'handl'},
  {note:'Boarding, listings $40–84<small>park fee $5–10, sometimes included · ask the group</small>',x:3,y:87,w:94,r:-1,kind:'ticket'}]},
 tue:{kicker:'THE LONG ONE',tile:'To Ometepe',cover:'ferry',line:'León to the lake, a ferry across, a bed on the island.',pieces:[
  {img:'ferry',x:0,y:0,w:100,h:44,kind:'cut',stop:3,time:'EARLY PM',label:'The ferry',lp:'big'},
  {img:'sunset',x:1,y:42,w:49,h:29,r:-2.5,kind:'border tape',stop:5,time:'SUNSET',label:'Concepción',lp:'blue'},
  {note:'Shuttle at 07:00. Be at the pier by 15:00 at the latest.',x:52,y:45,w:46,r:2,kind:'sticker'},
  {note:'Stay near Santa Cruz or Balgüe, not the ferry.',x:52,y:62,w:46,r:-1,kind:'handl'},
  {note:'The big travel day<small>3½–5 h by road · ferry about 70 min · taxi 45 min</small>',x:3,y:75,w:94,r:-1,kind:'ticket'},
  {note:'No strenuous hike today.',x:3,y:90,w:60,r:1,kind:'hand'}]},
 wed:{kicker:'THE HIGHLIGHT',tile:'Wet Wednesday',cover:'lake',line:'One nature morning, then the pool party from 3pm.',pieces:[
  {img:'lake',x:0,y:0,w:100,h:40,kind:'cut',stop:3,time:'3 PM',label:'Wet Wednesday',lp:'big'},
  {img:'omeview',x:1,y:38,w:46,h:30,r:-2.5,kind:'border',stop:1,time:'MORNING',label:'Kayak · maybe',lp:'blue'},
  {img:'sanramon',x:54,y:40,w:44,h:30,r:2.5,kind:'border tape',cap:'San Ramón, if you pick the hike'},
  {note:'Pick one big thing. Not three.',x:2,y:71,w:46,r:-1.5,kind:'sticker'},
  {note:'No moped after the party.',x:52,y:75,w:46,r:1.5,kind:'handl'},
  {note:'Free for Raindance guests<small>$12.99 advance · $12.50–15 door · fire show 19:40, bar shuts at 1</small>',x:3,y:88,w:94,r:-1,kind:'ticket'}]},
 thu:{kicker:'LAST NIGHT',tile:'Back to Granada',cover:'calzada_day',line:'Back over the lake. One night on your own.',pieces:[
  {img:'calzada_day',x:0,y:0,w:100,h:42,kind:'cut',stop:5,time:'AFTERNOON',label:'Granada',lp:'big'},
  {img:'ferry',x:1,y:40,w:46,h:28,r:-2.5,kind:'border',stop:2,time:'MIDDAY',label:'The ferry',lp:'right'},
  {img:'calzada',x:52,y:42,w:47,h:29,r:2.5,kind:'border tape',stop:6,time:'EVENING',label:'La Calzada',lp:'blue'},
  {note:'The group leaves today. No early ferry after the party.',x:2,y:70,w:46,r:-1.5,kind:'sticker'},
  {note:'Salsa lesson listed Thursdays at 5. Ask first.',x:52,y:76,w:46,r:1,kind:'handl'},
  {note:'Allow 3–4½ hours door to door.',x:3,y:89,w:94,r:-1,kind:'hand'}]},
 fri:{kicker:'HOMEWARD',tile:'Granada & home',cover:'merced',line:'A short morning, then the airport. Fly at 15:40.',pieces:[
  {img:'merced',x:0,y:0,w:100,h:44,kind:'cut',stop:1,time:'MORNING',label:'Granada',lp:'big',pos:'center 30%'},
  {img:'isletas',x:1,y:42,w:50,h:30,r:-2.5,kind:'border',cap:'Las Isletas · only if the boat is certain'},
  {note:'Shuttle out by 10:30–11. About 75 minutes.',x:54,y:46,w:44,r:1.5,kind:'sticker'},
  {note:'No big excursion today.',x:54,y:62,w:44,r:-1,kind:'handl'},
  {note:'MGA 15:40 → San Salvador<small>18:25 → JFK, lands 00:10 Saturday · booked</small>',x:3,y:80,w:94,r:-1,kind:'ticket'}]},
 choices:{pieces:[
  {img:'omeview',x:0,y:0,w:100,h:33,kind:'cut',label:'Wednesday morning',lp:'big'},
  {img:'sanramon',x:1,y:31,w:34,h:31,r:-2.5,kind:'border',label:'Waterfall',lp:'right'},
  {img:'ojo',x:35,y:33,w:34,h:26,r:2,kind:'border tape',label:'Ojo de Agua',lp:'blue'},
  {img:'sunset',x:69,y:31,w:30,h:31,r:-2,kind:'border',label:'Summit',lp:'blue'},
  {note:'Kayaking leads. About $33 for two hours.',x:2,y:64,w:46,r:-1.5,kind:'sticker'},
  {note:'Pick one. A big hike would wreck the party.',x:52,y:65,w:46,r:1.5,kind:'handl'},
  {note:'Moped: licence, insurance and helmet, or take a taxi.<small>Never after the party.</small>',x:3,y:80,w:94,r:-1,kind:'ticket'}]},
 stays:{pieces:[
  {img:'lake',x:0,y:0,w:100,h:36,kind:'cut',label:'Ometepe · Tue & Wed',lp:'big'},
  {img:'fields',x:1,y:34,w:38,h:27,r:-2.5,kind:'border',label:'Balgüe',lp:'blue'},
  {img:'calzada_day',x:41,y:36,w:58,h:30,r:2,kind:'border tape',label:'Granada · Thu',lp:'right'},
  {note:'Raindance: free Wet Wednesday for guests.',x:2,y:66,w:46,r:-1.5,kind:'sticker'},
  {note:'El Zopilote and El Pital: nature, quieter.',x:50,y:70,w:48,r:1.5,kind:'handl'},
  {note:'Granada: Hostal Azul or De Boca en Boca. Ask about Thursday.<small>Nothing is booked. Beds first, then ferries.</small>',x:3,y:86,w:94,r:-1,kind:'ticket'}]}
};
/* Short rundown labels: [time tag, name] */
const SHORT={
 'Land in Managua':['08:40','Land in Managua'],'Car or shuttle to León':['LATE AM','Car to León'],'Find the group, drop bags, eat':['LUNCH','Find the group'],'Walk central León':['AFTERNOON','Walk central León'],'Las Peñitas for sunset':['MAYBE','Las Peñitas'],'A social hostel, a few drinks':['EVENING','A few drinks'],
 'Breakfast and pickup':['MORNING','Breakfast and pickup'],'Cerro Negro boarding':['THE TOUR','Cerro Negro'],'Back in León, food and a rest':['AFTERNOON','Back in León'],'Social hostel and local bars':['EVENING','Social hostel'],
 'Breakfast and checkout':['06:30','Breakfast, checkout'],'Shuttle León → San Jorge':['07:00','Shuttle to the lake'],'San Jorge, tickets, wait':['NOON','San Jorge'],'The ferry to Moyogalpa':['EARLY PM','Ferry to Ometepe'],'Taxi to Santa Cruz, check in':['14:00','Taxi, check in'],'Sunset and a swim':['SUNSET','Sunset, a swim'],'Hostel dinner and drinks':['EVENING','Hostel dinner'],
 'Breakfast':['MORNING','Breakfast'],'Río Istián kayaking (leading choice)':['MORNING','Kayaking'],'Lunch, shower, rest':['MIDDAY','Lunch, shower'],'Wet Wednesday at Raindance':['3 PM','Wet Wednesday'],'The fire performance':['19:40','Fire show'],'Music and dancing':['LATE','Music till 1am'],
 'Breakfast, recover, check out':['MORNING','Recover, check out'],'Taxi to Moyogalpa':['LATE AM','Taxi to the pier'],'Ferry back to San Jorge':['MIDDAY','Ferry to the mainland'],'San Jorge → Granada':['EARLY PM','Shuttle to Granada'],'Check in, Granada':['3 PM','Check in'],'Explore colonial Granada':['AFTERNOON','Explore Granada'],'La Calzada and a social hostel':['EVENING','La Calzada'],
 'A short walk in Granada':['MORNING','A short walk'],'Collect bags':['10:00','Collect bags'],'Shuttle to Managua airport':['10:30','Shuttle to the airport'],'At Managua airport':['~NOON','At the airport'],'Fly to San Salvador':['15:40','Fly → JFK']
};
