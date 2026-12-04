/* How each day reads as one magazine page. Photos lead with the destination.
   x, y, w, h are % of the collage box; r is rotation in degrees; stop links a photo to that stop's details. */
const STORY={
 sun:{kicker:'ARRIVAL',tile:'Touch down, find jazz',cover:'ear',line:'Off the plane and into one of the oldest bars in town.',pieces:[
  {img:'ear',x:0,y:0,w:100,h:50,kind:'cut',stop:2,time:'8 PM',label:'The Ear Inn',lp:'big'},
  {img:'earinside',x:47,y:45,w:53,h:35,r:2.5,kind:'border',stop:2,label:'The EarRegulars',lp:'right'},
  {img:'ear_ext',fb:{img:'ear',pos:'center 85%'},x:2,y:47,w:44,h:31,r:-3,kind:'border tape',cap:'326 Spring Street'},
  {note:'One of the oldest bars in the city. Proper old school.',x:3,y:82,w:44,r:-1.5,kind:'hand'},
  {note:'Land 2pm. Dinner nearby, nothing long.',x:52,y:84,w:46,r:1.5,kind:'sticker'}]},
 mon:{kicker:'BUSHWICK TO BAYSIDE',tile:'Bushwick & the candles',cover:'bushwick',line:'Murals, a tavern from 1829, Colombian candles. A and V at 8.',pieces:[
  {img:'bushwick',x:0,y:0,w:62,h:30,r:-1.5,kind:'border',stop:0,time:'9 AM',label:'Bushwick walls',lp:'right'},
  {img:'neirs',x:63,y:2,w:36,h:27,r:2.5,kind:'border tape',stop:3,time:'2 PM',label:'Neir’s, 1829',lp:'blue'},
  {img:'ridgewood',x:1,y:32,w:45,h:22,r:-2,kind:'border',stop:1,time:'11 AM',label:'Ridgewood',lp:'right'},
  {img:'jhfood',x:49,y:33,w:50,h:23,r:1.5,kind:'border tape',stop:4,time:'3:40',label:'Jackson Heights',lp:'blue'},
  {note:'5:25 · La Noche de las Velitas<small>34th Ave, 93rd–94th. Candles, hot chocolate. Free.</small>',x:3,y:59,w:94,r:-1,kind:'ticket'},
  {note:'Sideshow and Terraza 7 are optional. Drop them if the trains fight you.',x:3,y:72,w:60,r:1,kind:'sticker'},
  {note:'8 PM · A and V at One Station Plaza<small>Leave Jackson Heights by 6:25. The 7, then the LIRR.</small>',x:3,y:85,w:94,r:-1,kind:'ticket'}]},
 tue:{kicker:'LIVE MUSIC',tile:'Bagels, bluegrass, jazz',cover:'washsq',line:'Bagels and records by day. Bluegrass, then a jazz jam.',pieces:[
  {img:'washsq',x:0,y:0,w:100,h:33,kind:'cut',stop:7,time:'6 PM',label:'Washington Square',lp:'big'},
  {img:'russ',x:1,y:34,w:47,h:22,r:-2,kind:'border',stop:0,time:'9 AM',label:'Russ & Daughters',lp:'right'},
  {img:'bowery',x:52,y:35,w:46,h:21,r:2,kind:'border tape',stop:6,time:'4 PM',label:'Wild Horses',lp:'blue'},
  {note:'Records, punk and zines: Limited to One, Generation, Village Works.',x:2,y:59,w:46,r:-1,kind:'handl'},
  {note:'Tree lighting at 6, if it’s on. Check the page first.',x:52,y:60,w:46,r:1.5,kind:'sticker'},
  {note:'8 PM · Lucinda’s<small>Live bluegrass, Avenue A. Check the door.</small>',x:3,y:75,w:94,r:-1,kind:'ticket'},
  {note:'Late · Mona’s hot-jazz jam. Band 9, jam from 10:30.',x:3,y:89,w:94,r:1,kind:'handl'}]},
 wed:{kicker:'DAY OFF',tile:'Junk, dancing & a quiet beer',cover:'burp',line:'An antiques barn, a street-dance Nutcracker, a very quiet beer.',pieces:[
  {img:'burp',x:0,y:0,w:100,h:38,kind:'cut',stop:4,time:'7 PM',label:'Burp Castle',lp:'big'},
  {note:'Morning · Mother of Junk, Williamsburg. 45–90 minutes of Americana.',x:2,y:40,w:46,r:-1.5,kind:'sticker'},
  {img:'guggenheim',x:49,y:40,w:50,h:23,r:2.5,kind:'border tape',stop:3,label:'NutWAACKer · maybe',lp:'blue'},
  {note:'Street-dance Nutcracker, 7pm. One listing only. Check tickets.',x:3,y:62,w:44,r:1,kind:'handl'},
  {img:'pdt',x:50,y:66,w:48,h:22,r:-2,kind:'border',stop:5,label:'PDT · maybe',lp:'blue'},
  {note:'Moving Image and the Cloisters are shut on Wednesdays.',x:2,y:82,w:46,r:-1.5,kind:'hand'},
  {note:'Monk murals, Belgian beer, everyone whispering.',x:52,y:90,w:46,r:1,kind:'hand'}]},
 thu:{kicker:'BROOKLYN',tile:'Old trains & dive bars',cover:'transit',line:'Old trains, a metal bar, Williamsburg at night.',pieces:[
  {img:'transit',x:0,y:0,w:100,h:34,kind:'cut',stop:1,time:'10:30 AM',label:'Transit Museum',lp:'big'},
  {img:'promenade',x:1,y:35,w:47,h:17,r:-2,kind:'border',stop:0,time:'8:30',label:'The Promenade',lp:'right'},
  {note:'Then Sahadi’s on Atlantic Ave, and the Gowanus artists’ market.',x:50,y:37,w:48,r:2,kind:'sticker'},
  {note:'2 PM · Lucky 13 Saloon<small>Metal dive on Sackett St. Ring ahead about afternoon entry.</small>',x:3,y:54,w:94,r:-1,kind:'ticket'},
  {img:'reliquary',x:1,y:68,w:44,h:20,r:-2.5,kind:'border',stop:6,label:'Reliquary · maybe',lp:'blue'},
  {note:'Then Williamsburg for good: vintage, dinner, bars.',x:49,y:68,w:49,r:1.5,kind:'handl'},
  {note:'Skinny Dennis, Rocka Rolla, the Levee. Stay where it’s best.',x:3,y:90,w:94,r:-1,kind:'hand'}]},
 fri:{kicker:'BIG NIGHT',tile:'Tiny city, big night',cover:'bee_gods',line:'A tiny city by day. The big one at night.',pieces:[
  {img:'panorama',x:0,y:0,w:60,h:27,r:-1,kind:'border',stop:1,time:'NOON',label:'The Panorama'},
  {img:'panoramadetail',x:58,y:1,w:42,h:19,r:3,kind:'border tape',stop:1,cap:'Tiny streets at the Queens Museum'},
  {note:'Nearly every building in the five boroughs.',x:61,y:21,w:38,r:1,kind:'handl'},
  {img:'bee_def',x:0,y:32,w:100,h:36,kind:'cut',stop:2,time:'7 PM',label:'Balkan Erotic Epic',lp:'big blue top',pos:'center 60%'},
  {note:'The Def dance.',x:70,y:58,w:28,r:-2,kind:'sticker'},
  {img:'bee_knives',x:0,y:67,w:34,h:21,r:-2.5,kind:'border',stop:2},
  {img:'bee_black',x:33,y:68.5,w:34,h:20,r:1.5,kind:'border tape',stop:2},
  {img:'bee_gods',x:66,y:67,w:34,h:21,r:-1.5,kind:'border',stop:2},
  {note:'Park Avenue Armory · 7pm · four hours · eat before',x:3,y:90,w:94,r:-1,kind:'ticket slim'}]},
 sat:{kicker:'NICARAGUA NIGHT',tile:'Wick, the Bull & Chinatown',cover:'chinatown',line:'Downtown with A and V, then a nap before the flight.',pieces:[
  {img:'continental',x:0,y:0,w:47,h:42,r:-1.5,kind:'border',stop:0,time:'MORNING',label:'The Continental'},
  {img:'bull',fb:{img:null,note:'The Charging Bull’s five minutes down Broadway. Bare tourists, worth it anyway.',kind:'hand',h:null,y:6},x:49,y:2,w:51,h:26,r:2.5,kind:'border tape',stop:1,label:'The Bull',lp:'right'},
  {note:'A and V, all day.',x:52,y:29,w:46,r:-2,kind:'sticker'},
  {img:'chinatown',x:0,y:44,w:100,h:34,kind:'cut',stop:2,time:'LUNCH',label:'Chinatown',lp:'big'},
  {img:'ct_2025',fb:{img:null,note:'Dumplings, the bend on Doyers, bakeries on Mott. The fun bit.',kind:'handl',h:null,w:52,y:80},x:0,y:75,w:34,h:20,r:-2.5,kind:'border',stop:2},
  {img:'doyers',fb:{skip:true},x:33,y:76,w:32,h:19,r:2,kind:'border tape',stop:2,cap:'Doyers Street'},
  {note:'Night: JFK, then Nicaragua<small>1:40am flight. Nap, pack, friends drive you.</small>',x:56,y:80,w:44,r:1.5,kind:'ticket'}]},
 return:{kicker:'BACK IN NYC',tile:'Back for one more',cover:'hensongallery',line:'Off the Nicaragua flight. Muppets, if K’s in.',pieces:[
  {img:'hensongallery',x:0,y:0,w:100,h:40,kind:'cut',stop:1,time:'AFTERNOON',label:'Jim Henson',lp:'big'},
  {img:'henson',x:1,y:38,w:50,h:27,r:-2.5,kind:'border',stop:1,label:'Kermit & co'},
  {img:'momi_a',fb:{img:'movingimage'},x:50,y:40,w:50,h:25,r:2,kind:'border tape',cap:'Museum of the Moving Image, Astoria'},
  {img:'reliquary',x:52,y:67,w:47,h:21,r:-1.5,kind:'border',stop:2,label:'Reliquary · maybe',lp:'blue'},
  {note:'JFK 00:10. Taxi, bed, no alarm.',x:2,y:69,w:46,r:-2,kind:'sticker'},
  {note:'Muppets and puppets. K, you in?',x:2,y:83,w:48,r:1,kind:'hand'}]},
 home:{kicker:'LAST DAY',tile:'Cloisters & home',cover:'cloisters',line:'Medieval gardens, then the flight home.',pieces:[
  {img:'cloisters',x:0,y:0,w:100,h:44,kind:'cut',stop:0,time:'10 AM',label:'The Met Cloisters',lp:'big'},
  {img:'cloister_h',x:1,y:42,w:56,h:28,r:-2,kind:'border tape',stop:0,cap:'Up on the hill over the Hudson'},
  {note:'Unicorn tapestries inside. Gardens out back. K’s pick.',x:59,y:46,w:40,r:1.5,kind:'handl'},
  {note:'Leave by 1:30. Bayside for 3.',x:55,y:71,w:43,r:1.5,kind:'sticker'},
  {note:'Flight home · 19:25 → Dublin<small>Taxi from Bayside about 4:15. Manchester 9:15 Monday.</small>',x:3,y:81,w:94,r:-1,kind:'ticket'}]}
};

const PHOTOS=new Set(['russ','bowery','neirs','ridgewood','jhfood','promenade','amnh','bee_black','bee_cast','bee_def','bee_gods','bee_hero','bee_knives','bee_rehearse','bluenote','burp','bushwick','chinatown','cityisland','cloisters','cold','coldantiques','coldriver','continental','dream','ear','earinside','grandcentral','guggenheim','henson','hensongallery','illustrators','illustratorsgallery','loveday','movingimage','panorama','panoramadetail','pdt','reliquary','cloister_h','sunny','tomi','transit','washsq']);
