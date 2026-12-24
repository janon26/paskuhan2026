// The thirty windows, in walking order.
// x is the centre, y the top edge, both in street units (the street is 640 units tall).
// kind decides the frame and how it opens:
//   capiz, wood: panels slide apart    awning, blind: rolls up    stall, arch, belfry, jeep, gate: see art.js
export const WINDOWS = [
  // 1. The bahay na bato
  { x: 140, y: 214, w: 94, h: 100, kind: 'capiz', story: 'Lola lights the first candle, as she does every year.' },
  { x: 150, y: 384, w: 92, h: 96, kind: 'wood', story: 'Lolo untangles the lights and finds one dead bulb.' },
  { x: 300, y: 214, w: 94, h: 100, kind: 'capiz', story: 'Ate hangs the parol a little crooked. Nobody minds.' },
  { x: 460, y: 214, w: 94, h: 100, kind: 'capiz', story: 'Ninong tucks a crisp bill into every ang pao, then counts again.' },
  { x: 545, y: 384, w: 92, h: 96, kind: 'wood', story: 'Bunso presses the button on the singing lights again.' },
  { x: 620, y: 214, w: 94, h: 100, kind: 'capiz', story: 'Nanay counts the plates, then adds two more.' },
  { x: 780, y: 214, w: 94, h: 100, kind: 'capiz', story: 'Tatay is on the ladder. Everyone has advice.' },
  { x: 740, y: 384, w: 92, h: 96, kind: 'wood', story: 'The old family photo gets its own string of lights.' },
  // 2. Kitchens and backyard
  { x: 1020, y: 392, w: 176, h: 104, kind: 'blind', story: 'Tito has been turning the lechon since before sunrise.' },
  { x: 1020, y: 254, w: 100, h: 82, kind: 'awning', story: 'These two found salmon belly at the escalator. It tastes funny.' },
  { x: 1255, y: 222, w: 90, h: 98, kind: 'wood', story: 'Tita says the sauce needs more liver. Again.' },
  { x: 1285, y: 404, w: 126, h: 90, kind: 'stall', story: 'Bibingka comes off the coals, smelling of banana leaf.' },
  { x: 1462, y: 404, w: 126, h: 90, kind: 'stall', story: 'Puto bumbong steams, purple and hot.' },
  { x: 1370, y: 222, w: 90, h: 98, kind: 'capiz', story: 'Kuya rolls lumpia and eats every third one.' },
  { x: 1485, y: 222, w: 90, h: 98, kind: 'wood', story: 'The pancit is cut long, for long life.' },
  { x: 1705, y: 232, w: 96, h: 98, kind: 'capiz', story: 'Somebody hides the leche flan behind the pitcher.' },
  // 3. Church and plaza
  { x: 1930, y: 188, w: 74, h: 102, kind: 'belfry', story: 'The church bells call the neighbourhood in.' },
  { x: 2145, y: 238, w: 88, h: 104, kind: 'arch', story: 'A child falls asleep on Tatay’s shoulder during Mass.' },
  { x: 2145, y: 388, w: 132, h: 132, kind: 'door', story: 'Carolers sing with a tambourine made of bottle caps.' },
  { x: 2700, y: 222, w: 94, h: 98, kind: 'capiz', story: 'Ninang pretends not to see her godchildren. Then she does.' },
  { x: 2545, y: 398, w: 128, h: 96, kind: 'stall', story: 'The parol seller has one star left.' },
  { x: 2722, y: 462, w: 132, h: 50, kind: 'jeep', story: 'A jeepney rolls past, blinking from bumper to roof.' },
  { x: 2890, y: 222, w: 94, h: 98, kind: 'capiz', story: 'A video call: Mama in Dubai waves at everyone at once.' },
  { x: 2925, y: 398, w: 104, h: 122, kind: 'gate', story: 'At the gate, a suitcase. Kuya Jun made it home after all.' },
  // 4. The family table
  { x: 3140, y: 218, w: 92, h: 98, kind: 'capiz', story: 'The queso de bola is unwrapped from its red coat.' },
  { x: 3296, y: 218, w: 118, h: 98, kind: 'capiz', story: 'Tita takes the karaoke mic, one hand in the air. She scores 100.' },
  { x: 3140, y: 384, w: 92, h: 96, kind: 'wood', story: 'Pocho has the best seat on the street, and he knows it.' },
  { x: 3455, y: 218, w: 92, h: 98, kind: 'capiz', story: 'Lolo says grace, and takes his time.' },
  { x: 3610, y: 218, w: 92, h: 98, kind: 'capiz', story: 'Nobody starts until Lola sits down.' },
  { x: 3395, y: 380, w: 260, h: 108, kind: 'wood', story: 'Everyone is home. Maligayang Pasko.' },
];
