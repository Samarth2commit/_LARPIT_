// All numbers, lies and endings live here, so balance and jokes can change without touching game code.
export const RULES = {
  total: 360, secPerMin: 12,              // 10:30 -> 11:00, one game minute = 12 real seconds
  perfect: { sus: -10, cut: 0 },
  risky: { sus: 20, cut: 0.15 },
  critical: { sus: 25, cut: 0.25, cost: 12 },
  truth: { cost: 24, quiet: 2 },
  caught: { cost: 36, quiet: 1, cut: 0.25 },
  timeout: 12, ignore: 5,                 // ignore = suspicion for not answering a pop-up
  extraAt: [40, 70],                      // suspicion levels that add an interruption
};

// limit = seconds for the task, par = seconds a quick player needs (used for the colour of the clock)
export const TASKS = [
  { id: 'brush', verb: 'BRUSH', hint: 'Hold Space, let go in the green', limit: 32, par: 18 },
  { id: 'room', verb: 'FIND YOUR KIT', hint: 'Move: arrows or click · Search: Space · Look: drag', limit: 85, par: 48 },
  { id: 'shoes', verb: 'CLEAN AND LACE', hint: 'Rub off the mud, then click 1 to 6', limit: 32, par: 20 },
  { id: 'road', verb: 'CROSS THE ROAD', hint: 'Arrows or WASD. Reach the bus stop', limit: 55, par: 26 },
  { id: 'photo', verb: 'FAKE THE PHOTO', hint: 'Drag or ← → to turn · Space to click', limit: 32, par: 15 },
  { id: 'run', verb: 'RUN!', hint: 'Hold → · Space jump · ↓ slide · C camera', limit: 75, par: 48 },
];

// k: p = perfect, r = risky, c = critical. claim = what Sam will remember.
export const BEATS = [
  { kind: 'Phone call', facts: ["Sam is standing at the ground", "Everyone else has already reached", "The session started at 10:30"], ask: ['Tune bola "on the way". Kidhar hai exactly?'], replies: [
    { k: 'p', t: 'Just got in an auto. Traffic looks bad.', claim: 'in an auto, bad traffic', sam: 'Hmm. Okay. Come fast.' },
    { k: 'r', t: 'In the auto, 5 minutes!', claim: 'in an auto, 5 minutes away', sam: '5 minutes. I am counting.' },
    { k: 'c', t: "I'm at the ground. Where are YOU?", sam: 'I am standing at the ground, genius.' } ] },
  { kind: 'Voice note', facts: ["Sam can hear running water on the call", "The sky is clear and sunny", "Lalit said he was travelling"], ask: ['Why can I hear water behind you?'], replies: [
    { k: 'p', t: "We stopped at a tea stall. He's washing glasses.", claim: 'auto stopped at a tea stall', sam: 'Bring me one also.' },
    { k: 'r', t: "It's raining here.", claim: 'it is raining where he is', sam: 'Raining? I am in full sun, bro.' },
    { k: 'c', t: "I'm just washing my face.", sam: 'In an AUTO?' } ] },
  { kind: 'Roommate alert', facts: ["Sam is on a call with Lalit's roommate right now", "The roommate says Lalit is in the room"], ask: ['Your roommate says you are in the room.'], replies: [
    { k: 'p', t: 'He saw my old kit bag. I took the new one.', claim: 'took the new kit bag', sam: 'He is half asleep anyway. Fine.' },
    { k: 'r', t: "Ignore him, he's half asleep.", claim: 'roommate is asleep', sam: 'He sounded very awake.' },
    { k: 'c', t: 'Impossible. He went home yesterday.', sam: 'I am on a call with him RIGHT NOW.' } ] },
  { kind: 'Live location', facts: ["Sam is asking for a live location pin", "Lalit's real pin would show the Boys' Hostel"], ask: ['Send live location. Now.'], replies: [
    { k: 'p', t: 'Battery is 4%. It will die. Just call me.', claim: 'battery is 4%', sam: 'Always 4% with you.' },
    { k: 'r', t: "GPS isn't working, bro.", claim: 'GPS is broken', sam: 'Very convenient.' },
    { k: 'c', t: '📍 Sharing live location', sam: 'The pin says BOYS\' HOSTEL.' } ] },
  { kind: 'Video call', facts: ["Sam wants to see the auto on a video call", "Sam is standing at the ground and Lalit is not there"], ask: ['Pick up! Show me the auto.'], replies: [
    { k: 'p', t: 'Answer, show the auto for 2 seconds, "battery!"', claim: 'showed the auto on video', sam: 'Okay okay, I saw an auto. Send a photo of where you are.',
      evidence: 'brush', evidenceSam: 'Why is there TOOTHPASTE on your face? Send a photo of where you are.' },
    { k: 'r', t: 'Reject the call. "Network issue."', claim: 'network is bad', sam: 'Then send a photo.' },
    { k: 'c', t: "I'm already inside the ground, look!", sam: 'That is an auto seat behind you.' } ] },
  { kind: 'Message', facts: ["The toss is done", "Sam is at the ground and cannot see Lalit"], ask: ['Toss is done. Where EXACTLY?'], replies: [
    { k: 'p', t: "Stuck in a jam near the ground. I'm running!", claim: 'running from the jam', sam: 'Finally something I believe.' },
    { k: 'r', t: '2 minutes!', claim: '2 minutes away', sam: 'Your 2 minutes or real 2 minutes?' },
    { k: 'c', t: 'Just parking my bike.', sam: 'WHAT bike? You were in an auto.' } ] },
];

// Used once Sam knows Lalit overslept.
export const CHECKIN = { kind: 'Message', facts: ["Sam already knows Lalit overslept"], ask: ['How far now? Truth only.'], replies: [
  { k: 'p', t: 'Not close yet, but moving fast. Sorry.', claim: 'honest update', sam: 'Okay. Run.' },
  { k: 'r', t: '5 minutes!', claim: '5 minutes away', sam: 'Not this again.' },
  { k: 'c', t: "I'm already there!", sam: 'We JUST talked about this.' } ] };

export const TRUTH = { t: 'Tell the truth: "I overslept. I\'m coming."', sam: ['You WHAT?!', '…okay. Thanks for saying it. Come fast, I will hold a spot.'] };
export const CAUGHT = ['STOP. You just woke up, didn\'t you?', 'Now EVERYONE is laughing. Come fast.'];
export const SPAM = ['???', 'Bro.', 'BRO.', 'Poll: Is Lalit still in bed?  Yes 9 · No 0', 'Hello?', 'Seen at 10:41. SEEN.'];

export const ENDINGS = {
  master: { title: 'Master Larper', text: 'Sam takes you into his team. Nobody suspects a thing. Then your roommate walks in: "Bro, you left your alarm ringing."' },
  honest: { title: 'Honestly Late', text: '"Next time, say it first," says Sam. He kept a batting spot for you.' },
  caught: { title: 'Caught, But Here', text: 'You get to play. Your new name on the scoreboard is "5 Minutes".' },
  late: { title: 'Umpire Lalit', text: 'They started without you. You are carrying the water bottles.' },
};

// Sam's lines when the AI is slow or switched off.
export const BACKUP = ['Hmm. That sounds made up, but okay.', 'I am writing this one down.', 'Interesting story. I will check it.', 'Sure, sure. And I am Sachin.', 'Every day a new story with you.'];

// What Sam says when Lalit reaches the ground.
export const GREET = { master: 'Aa gaya! Respect.', honest: 'Late, but honest. Batting teri.', caught: '"5 MINUTES" aa gaya!', late: 'Match started. Paani la, umpire.' };

// ---------- the evening: a date with Ria ----------
// ignore: points lost for each message from Ria without an answer. ask in a task: [seconds after the start, her message, his answer, her face]
// 7:00 to 7:30, one game minute = secPerMin seconds. parts: [name, most points]. Below "need" points the date fails.
export const DATE = {
  total: 240, secPerMin: 8, need: 60, lateMax: 15, cobblerMin: 6, ignore: 3,
  parts: { call: ['Ria\'s call', 10], wash: ['Face wash', 5], hair: ['Hair', 5], outfit: ['Finding the shirt', 5], iron: ['Ironing', 10], perfume: ['Perfume', 10], flowers: ['Bouquet', 15], lie: ['Story for Sam', 10], dash: ['The market', 10], shoe: ['Fixing the shoe', 10], find: ['Finding Ria', 10] },
};
export const DATE_TASKS = {
  ready: { id: 'ready', verb: 'GET READY', hint: 'Move: arrows or click · Space: use what is near', limit: 140, ask: [14, 'Shirt mil gayi? Navy wali!', 'Haan haan, pehen li!', 'ria'] },
  flowers: { id: 'flowers', verb: 'BUILD A BOUQUET', hint: 'Drag flowers to the paper, or ← → and Space', limit: 50 },
  dash: { id: 'dash', verb: 'THROUGH THE MARKET', hint: 'Weave through the crowd · Space: "Side please!"', limit: 55, ask: [7, 'Main nikal gayi. Tum kahan ho?', 'Raste mein hoon!', 'riaCalm'] },
  cobbler: { id: 'cobbler', verb: 'FIX THE SOLE', hint: 'Space when the needle is in the green', limit: 35, ask: [2.5, 'Main cafe mein hoon. Akeli.', 'Bas 5 minutes!', 'riaCross'] },
  find: { id: 'find', verb: 'FIND RIA', hint: 'Move: arrows or click · Space: ask at a table · Drag: look around', limit: 95 },
};
// Building the bouquet: six stems. like = points for each stem, up to most of them. She said on the phone what she loves and what she does not want.
export const FLOWERS = [['rose', 'Red roses', { like: -3 }], ['lily', 'White lilies', { like: 2, most: 2 }], ['sunflower', 'Sunflowers', { like: 3, most: 3 }], ['leaf', 'Green leaves', { like: 2, most: 2 }], ['plastic', 'Plastic flowers', { like: -2 }]];
export const RIA_CALL = {
  lines: [['sam', 'Kahan ho?'], ['note', 'You say nothing'], ['sam', 'Hello? Aadhe ghante mein date hai. 7:30, yaad hai na?'], ['sam', 'Woh navy shirt pehenna. Aur red roses mat lana, mujhe sunflowers pasand hain.'], ['sam', 'Toh… ready ho?']],
  replies: [
    { k: 'p', n: 10, t: 'Haan, ready hoon! 7:30 pe milte hain.', a: 'Perfect. Late mat hona!' },
    { k: 'r', n: 5, t: 'Bas 5 minutes mein pahunchta hoon.', a: '5 minutes? Date toh 7:30 pe hai. Bhool gaye the na?' },
    { k: 'c', t: 'Date? Kaunsi date?', a: 'KYA?! Phir se bolo.' } ] };
export const MONEY_CALL = {
  lines: [['me', 'Bhai, ₹500 bhej de. Urgent hai.'], ['sam', 'Kis liye? Abhi toh saath mein chai pi thi.']],
  replies: [
    { k: 'p', n: 10, t: 'Hostel ka mess bill. Aaj last date hai.', a: 'Achha. Bhej diya ₹500. Kal wapas!' },
    { k: 'r', n: 5, t: 'Hostel ka fan toot gaya. Fine bharna hai.', a: 'Fan? Tune toda? …Theek hai, bhej diya.' },
    { k: 'c', t: 'Hostel ke liye… phool lene hain.', a: 'PHOOL? Hostel ke liye? Sach bol.' } ] };
export const DATE_ENDINGS = {
  win: { title: 'Date Saved', text: 'Late, sweaty, one shoe full of nails. She laughed anyway. "Next time, 7:30 means 7:30."' },
  lose: { title: 'Table for Two. Not You.', text: 'Ria waited. Then Kabir came, on time. You can keep the flowers.' },
  slap: { title: 'Empty Bouquet. Full Slap.', text: 'Six flowers left the stall. None of them reached Ria. Her hand reached you.' },
};
