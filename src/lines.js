// Every spoken line. Key = the text on screen, value = [speaker, what the voice says].
// After changing a line, run: node --env-file=.env scripts/voices.mjs   (needs a Sarvam key; only new lines are made)
export const LINES = {
  // the evening before, at the chai club
  'Kal cricket? 10:30 sharp, ground pe.': ['sam', 'कल cricket? साढ़े दस बजे sharp, ground पे!'],
  'Pakka bhai! Main toh 10 baje hi aa jaunga.': ['lalit', 'पक्का भाई! मैं तो दस बजे ही आ जाऊँगा!'],
  'Tu? Last time "5 minutes" bola tha. Match khatam ho gaya tha.': ['sam', 'तू? Last time five minutes बोला था, match ख़तम हो गया था!'],
  'Arre, woh toh traffic tha yaar!': ['lalit', 'अरे, वो तो traffic था यार!'],
  'Traffic? Tu bed pe tha. Fan ki awaaz aa rahi thi.': ['sam', 'Traffic? तू bed पे था! Fan की आवाज़ आ रही थी!'],
  'Kal pakka. Chai ki kasam.': ['lalit', 'कल पक्का। चाय की क़सम!'],
  'Late aaya toh umpire banega. Samjha?': ['sam', 'Late आया, तो umpire बनेगा! समझा?'],
  // waking up
  'Lalit! Sab aa gaye. Kahan hai tu?!': ['sam', 'ललित! सब आ गए! कहाँ है तू?!'],
  "Haan haan… I'm on the way, bhai…": ['lalit', 'हाँ हाँ... I am on the way, भाई...'],
  '10:30?! Mar gaya!': ['lalit', 'साढ़े दस?! अरे, मर गया!'],
  'Brush, kapde, bat, shoes… jaldi, jaldi!': ['lalit', 'Brush, कपड़े, bat, shoes... जल्दी, जल्दी!'],
  'Aaah. Fresh!': ['lalit', 'आह! Fresh!'],
  // the room
  'Bat kahan hai? Shoes? Keys?!': ['lalit', 'Bat कहाँ है? Shoes? Keys?!'],
  'Bat mil gaya!': ['lalit', 'Bat मिल गया!'], 'Shoes! Itne gande?': ['lalit', 'Shoes! इतने गंदे?!'], 'Keys! Finally.': ['lalit', 'Keys! Finally!'],
  'Yahan kuch nahi hai.': ['lalit', 'यहाँ कुछ नहीं है।'], 'Pizza? Kab ka hai yeh?': ['lalit', 'Pizza? कब का है ये?'],
  'Sone de yaar…': ['mate', 'सोने दे यार...'], 'Blue jersey. Number 5. Kahan hai?': ['lalit', 'Blue jersey, number five... कहाँ है?'],
  'Yeh nahi.': ['lalit', 'ये नहीं!'], 'Number 5! Mil gayi!': ['lalit', 'Number five! मिल गई!'],
  // the road, the bus, the auto
  'Arre bhai, dekh ke!': ['lalit', 'अरे भाई, देख के!'], 'Madam, side please!': ['lalit', 'Madam, side please!'],
  'Bhaiya, ruko! RUKO!': ['lalit', 'भैया, रुको! रुको!'], 'Shit! Bus gayi yaar…': ['lalit', 'Shit! Bus गई यार...'], 'Koi na. Auto book karta hoon.': ['lalit', 'कोई ना, auto book करता हूँ।'],
  'Driver cancelled? Seriously?!': ['lalit', 'Driver cancelled? Seriously?!'], 'Haan bhaiya, cash ya online?': ['driver', 'हाँ भैया, cash या online?'],
  'Online? Phir rehne do.': ['driver', 'Online? फिर रहने दो।'], 'Cash! Bas jaldi aao!': ['lalit', 'Cash! बस जल्दी आओ!'], 'Theek hai, aa raha hoon.': ['driver', 'ठीक है, आ रहा हूँ।'],
  'Cricket ground? Baitho!': ['driver', 'Cricket ground? बैठो!'], 'Chalo. Ab jhooth sach ho gaya.': ['lalit', 'चलो, अब झूठ सच हो गया!'],
  'Aaj toh full jam hai, bhaiya.': ['driver', 'आज तो full jam है भैया।'], 'Kitna time lagega?': ['lalit', 'कितना time लगेगा?'], 'Bas, 5 minute.': ['driver', 'बस, पाँच minute!'],
  'Yeh toh MERA dialogue hai!': ['lalit', 'ये तो मेरा dialogue है!'], 'Rehne do. Main bhaag ke jaata hoon!': ['lalit', 'रहने दो! मैं भाग के जाता हूँ!'],
  'Side, side, side!': ['lalit', 'Side, side, side!'], 'Saans… lene do!': ['lalit', 'साँस... लेने दो!'], 'Bas, pahunch gaya!': ['lalit', 'बस, पहुँच गया!'],
  // Sam on the phone
  'Tune bola "on the way". Kidhar hai exactly?': ['sam', 'तूने बोला on the way. किधर है exactly?'], 'Hmm. Okay. Come fast.': ['sam', 'Hmm. Okay, जल्दी आ!'], '5 minutes. I am counting.': ['sam', 'Five minutes! मैं count कर रहा हूँ!'], 'I am standing at the ground, genius.': ['sam', 'मैं ground पे ही खड़ा हूँ, genius!'],
  'Why can I hear water behind you?': ['sam', 'ये पीछे पानी की आवाज़ क्यों आ रही है?'], 'Bring me one also.': ['sam', 'मेरे लिए भी एक चाय ले आना।'], 'Raining? I am in full sun, bro.': ['sam', 'बारिश? भाई, यहाँ तो full धूप है!'], 'In an AUTO?': ['sam', 'Auto में?!'],
  'Your roommate says you are in the room.': ['sam', 'तेरा roommate बोल रहा है, तू room में है!'], 'He is half asleep anyway. Fine.': ['sam', 'वो तो वैसे भी नींद में रहता है। ठीक है।'], 'He sounded very awake.': ['sam', 'बहुत जागा हुआ लग रहा था वो!'], 'I am on a call with him RIGHT NOW.': ['sam', 'मैं अभी उसी के साथ call पे हूँ!'],
  'Send live location. Now.': ['sam', 'Live location भेज! अभी!'], 'Always 4% with you.': ['sam', 'तेरा हमेशा four percent ही होता है!'], 'Very convenient.': ['sam', 'वाह! बहुत convenient है!'], "The pin says BOYS' HOSTEL.": ['sam', 'Location तो Boys Hostel दिखा रही है!'],
  'Pick up! Show me the auto.': ['sam', 'Video call उठा! Auto दिखा मुझे!'], 'Okay okay, I saw an auto. Send a photo of where you are.': ['sam', 'Okay okay, auto दिखा। अब photo भेज, कहाँ है तू!'], 'Why is there TOOTHPASTE on your face? Send a photo of where you are.': ['sam', 'तेरे मुँह पे toothpaste क्यों है?! Photo भेज, कहाँ है तू!'], 'Then send a photo.': ['sam', 'तो फिर photo भेज!'], 'That is an auto seat behind you.': ['sam', 'पीछे तो auto की seat दिख रही है!'],
  'Toss is done. Where EXACTLY?': ['sam', 'Toss हो गया! Exactly कहाँ है तू?'], 'Finally something I believe.': ['sam', 'चल, ये मान सकता हूँ!'], 'Your 2 minutes or real 2 minutes?': ['sam', 'तेरे वाले two minutes, या असली वाले?'], 'WHAT bike? You were in an auto.': ['sam', 'कौन सी bike?! तू तो auto में था!'],
  'How far now? Truth only.': ['sam', 'अब कितना दूर है? सच बोलना!'], 'Okay. Run.': ['sam', 'ठीक है, भाग!'], 'Not this again.': ['sam', 'फिर से शुरू हो गया!'], 'We JUST talked about this.': ['sam', 'अभी तो बात हुई थी इसपे!'],
  'You WHAT?!': ['sam', 'क्या?! सो रहा था?!'], '…okay. Thanks for saying it. Come fast, I will hold a spot.': ['sam', 'चल ठीक है। सच बोला, अच्छा लगा। जल्दी आ, तेरी जगह रखता हूँ।'],
  "STOP. You just woke up, didn't you?": ['sam', 'रुक! तू अभी सो के उठा है ना?!'], 'Now EVERYONE is laughing. Come fast.': ['sam', 'अब सब हँस रहे हैं। जल्दी आ!'],
  'Good. A real one for once.': ['sam', 'बढ़िया! पहली बार असली photo!'], 'Bro. It says HOSTEL in the photo.': ['sam', 'भाई! Photo में hostel लिखा है!'], 'Oh, you really are near. Hurry!': ['sam', 'अरे, तू तो सच में पास है! जल्दी आ!'], 'That could be anywhere…': ['sam', 'ये तो कहीं भी हो सकता है...'],
  // Lalit's replies
  'Just got in an auto. Traffic looks bad.': ['lalit', 'अभी auto में बैठा हूँ, traffic बहुत है!'], 'In the auto, 5 minutes!': ['lalit', 'Auto में हूँ, बस five minutes!'], "I'm at the ground. Where are YOU?": ['lalit', 'मैं तो ground पे हूँ, तू कहाँ है?'],
  "We stopped at a tea stall. He's washing glasses.": ['lalit', 'चाय की दुकान पे रुके हैं, वो glass धो रहा है!'], "It's raining here.": ['lalit', 'यहाँ बारिश हो रही है!'], "I'm just washing my face.": ['lalit', 'बस, मुँह धो रहा हूँ!'],
  'He saw my old kit bag. I took the new one.': ['lalit', 'उसने पुराना kit bag देखा होगा, मैं नया वाला लाया हूँ!'], "Ignore him, he's half asleep.": ['lalit', 'उसको छोड़, वो नींद में है!'], 'Impossible. He went home yesterday.': ['lalit', 'Impossible! वो तो कल घर चला गया!'],
  'Battery is 4%. It will die. Just call me.': ['lalit', 'Battery four percent है, बंद हो जाएगा!'], "GPS isn't working, bro.": ['lalit', 'GPS नहीं चल रहा, bro!'],
  "I'm already inside the ground, look!": ['lalit', 'मैं तो ground के अंदर हूँ, देख!'], "Stuck in a jam near the ground. I'm running!": ['lalit', 'Ground के पास jam में फँसा हूँ, भाग रहा हूँ!'], '2 minutes!': ['lalit', 'बस, two minutes!'], 'Just parking my bike.': ['lalit', 'बस, bike park कर रहा हूँ!'],
  'Not close yet, but moving fast. Sorry.': ['lalit', 'अभी थोड़ा दूर हूँ, पर जल्दी आ रहा हूँ। Sorry!'], '5 minutes!': ['lalit', 'Five minutes!'], "I'm already there!": ['lalit', 'मैं पहुँच गया!'],
  'Tell the truth: "I overslept. I\'m coming."': ['lalit', 'सच बोलूँ? मैं सो गया था यार। आ रहा हूँ।'], 'Coming bro!': ['lalit', 'आ रहा हूँ bro!'],
  // the ground
  'Aa gaya! Respect.': ['sam', 'अरे, आ गया! Respect!'], 'Late, but honest. Batting teri.': ['sam', 'Late, but honest! चल, batting तेरी!'], '"5 MINUTES" aa gaya!': ['sam', 'Five minutes आ गया! Five minutes!'], 'Match started. Paani la, umpire.': ['sam', 'Match शुरू हो गया! पानी ला, umpire!'],
  'Bro, you left your alarm ringing.': ['mate', 'Bro! तेरा alarm अभी तक बज रहा है!'],
  'Aaj toh chhakka pakka!': ['lalit', 'आज तो छक्का पक्का!'], 'Pehle ball toh dekh, 5 minutes!': ['sam', 'पहले ball तो देख, five minutes!'], 'Shot yaar! Kya maara hai!': ['sam', 'Shot यार! क्या मारा है!'], 'Isi ke liye toh bhaaga tha!': ['lalit', 'इसी के लिए तो भागा था!'],
  'Pehle… brush.': ['lalit', 'पहले... brush.'],
  'From tomorrow, no more larping.': ['lalit', 'कल से, no more larping!'], 'Tomorrow, 7 AM?': ['sam', 'कल, सुबह सात बजे?'], "I'm already awake.": ['lalit', 'मैं तो already जागा हुआ हूँ!'],
  // ---------- the evening with Ria ----------
  'Kya over tha bhai! Chai meri taraf se.': ['sam', 'क्या over था भाई! चाय मेरी तरफ़ से!'], 'Aaj ka din perfect hai. Kuch bhoola toh nahi?': ['lalit', 'आज का दिन perfect है! कुछ भूला तो नहीं?'],
  'Ria?! Arre… aaj toh DATE thi!': ['lalit', 'रिया?! अरे... आज तो date थी!'], 'Kaun hai?': ['sam', 'कौन है?'], 'Koi nahi! Woh… hostel warden.': ['lalit', 'कोई नहीं! वो... hostel warden!'],
  // Ria's call
  'Kahan ho?': ['ria', 'कहाँ हो?'], 'Hello? Aadhe ghante mein date hai. 7:30, yaad hai na?': ['ria', 'Hello? आधे घंटे में date है। साढ़े सात बजे, याद है ना?'],
  'Woh navy shirt pehenna. Aur red roses mat lana, mujhe sunflowers pasand hain.': ['ria', 'वो navy shirt पहनना। और red roses मत लाना, मुझे sunflowers पसंद हैं।'], 'Toh… ready ho?': ['ria', 'तो... ready हो?'],
  'Haan, ready hoon! 7:30 pe milte hain.': ['lalit', 'हाँ, ready हूँ! साढ़े सात बजे मिलते हैं!'], 'Perfect. Late mat hona!': ['ria', 'Perfect! Late मत होना!'],
  'Bas 5 minutes mein pahunchta hoon.': ['lalit', 'बस, five minutes में पहुँचता हूँ!'], '5 minutes? Date toh 7:30 pe hai. Bhool gaye the na?': ['ria', 'Five minutes? Date तो साढ़े सात बजे है। भूल गए थे ना?'],
  'Date? Kaunsi date?': ['lalit', 'Date? कौन सी date?'], 'KYA?! Phir se bolo.': ['ria', 'क्या?! फिर से बोलो!'],
  // getting ready
  "Bhaiya, Boys' Hostel! Jaldi!": ['lalit', 'भैया, Boys Hostel! जल्दी!'], 'Muh dhona, baal set. Ab shirt!': ['lalit', 'मुँह धोना, बाल set... अब shirt!'], 'Mil gayi! Par itni crumpled?': ['lalit', 'मिल गई! पर इतनी crumpled?!'], 'Ready! Kya lag raha hoon!': ['lalit', 'Ready! क्या लग रहा हूँ!'],
  // the flower stall and Sam's money
  'Wallet… wallet kahan hai?!': ['lalit', 'Wallet... wallet कहाँ है?!'], 'Purani pant mein! Sam se maangta hoon.': ['lalit', 'पुरानी pant में! Sam से माँगता हूँ।'],
  'Bhai, ₹500 bhej de. Urgent hai.': ['lalit', 'भाई, पाँच सौ रुपये भेज दे! Urgent है!'], 'Kis liye? Abhi toh saath mein chai pi thi.': ['sam', 'किस लिए? अभी तो साथ में चाय पी थी!'],
  'Hostel ka mess bill. Aaj last date hai.': ['lalit', 'Hostel का mess bill! आज last date है!'], 'Achha. Bhej diya ₹500. Kal wapas!': ['sam', 'अच्छा, भेज दिया पाँच सौ। कल वापस!'],
  'Hostel ka fan toot gaya. Fine bharna hai.': ['lalit', 'Hostel का fan टूट गया, fine भरना है!'], 'Fan? Tune toda? …Theek hai, bhej diya.': ['sam', 'Fan? तूने तोड़ा?! ...ठीक है, भेज दिया।'],
  'Hostel ke liye… phool lene hain.': ['lalit', 'Hostel के लिए... फूल लेने हैं।'], 'PHOOL? Hostel ke liye? Sach bol.': ['sam', 'फूल?! Hostel के लिए? सच बोल!'],
  // Ria's messages during the missions
  'Shirt mil gayi? Navy wali!': ['ria', 'Shirt मिल गई? Navy वाली!'], 'Haan haan, pehen li!': ['lalit', 'हाँ हाँ, पहन ली!'], 'Main nikal gayi. Tum kahan ho?': ['ria', 'मैं निकल गई। तुम कहाँ हो?'], 'Raste mein hoon!': ['lalit', 'रास्ते में हूँ!'],
  'Main cafe mein hoon. Akeli.': ['ria', 'मैं cafe में हूँ। अकेली।'], 'Bas 5 minutes!': ['lalit', 'बस, five minutes!'],
  // the shoe
  'Arre! Sole nikal gaya!': ['lalit', 'अरे! Sole निकल गया!'], 'Bhaiya, jaldi! Date hai!': ['lalit', 'भैया, जल्दी! Date है!'], 'Baitho. Paanch keel lagegi.': ['mochi', 'बैठो। पाँच कील लगेंगी।'],
  // the cafe
  'Pata hai kitne baje hain?': ['ria', 'पता है कितने बजे हैं?'], 'Sorry! Shoe ka sole nikal gaya. Sach mein!': ['lalit', 'Sorry! Shoe का sole निकल गया! सच में!'], 'Naya bahana hai… par shoe sach mein toota hai.': ['ria', 'नया बहाना है... पर shoe सच में टूटा है!'],
  'Yeh… tumhare liye.': ['lalit', 'ये... तुम्हारे लिए।'], 'Sunflowers! Tumhe yaad tha.': ['ria', 'Sunflowers! तुम्हें याद था!'], 'Hmm. Sunflowers bola tha. Par cute hai.': ['ria', 'Hmm. Sunflowers बोला था... पर cute है।'], 'Baitho. Agli baar 7:30 matlab 7:30.': ['ria', 'बैठो। अगली बार, साढ़े सात मतलब साढ़े सात!'],
  'Ria! Sorry, main… yeh kaun hai?': ['lalit', 'रिया! Sorry, मैं... ये कौन है?'], 'Kabir. Woh time pe aaya tha.': ['ria', 'कबीर। वो time पे आया था।'], 'Hi bro. Nice flowers.': ['kabir', 'Hi bro. Nice flowers!'], 'Bahut late ho gaye, Lalit.': ['ria', 'बहुत late हो गए, ललित।'], 'Koi na… main bas 5 minutes mein aata hoon.': ['lalit', 'कोई ना... मैं बस, five minutes में आता हूँ।'],
  // Finding Ria: the guests, the barista and Lalit
  'Ria? Main Priya hoon. Do akshar door.': ['guest1', 'रिया? मैं प्रिया हूँ। दो अक्षर दूर।'], 'Selfie chahiye? Line mein aao.': ['guest2', 'Selfie चाहिए? Line में आओ!'], 'Shhh! Meri Zoom call chal rahi hai.': ['guest3', 'श्श्श! मेरी Zoom call चल रही है!'],
  'Finally! Ek cold coffee, bina sugar.': ['guest4', 'Finally! एक cold coffee, बिना sugar।'], 'Ria nahi hoon. Par tumhara shoe awaaz kyun kar raha hai?': ['guest5', 'रिया नहीं हूँ। पर तुम्हारा shoe आवाज़ क्यों कर रहा है?'], 'Mera boyfriend gym se aa raha hai. Bhaago.': ['guest6', 'मेरा boyfriend gym से आ रहा है... भागो।'],
  'Main bhi wait kar rahi hoon. Chaalis minute se.': ['guest7', 'मैं भी wait कर रही हूँ... चालीस minute से।'], 'Beta, main tumhari maths teacher hoon. Homework?': ['guest8', 'बेटा, मैं तुम्हारी maths teacher हूँ। Homework?'], 'Kitni baar bataun? Main Ria nahi hoon!': ['guest9', 'कितनी बार बताऊँ? मैं रिया नहीं हूँ!'],
  'Yahan breakup chal raha hai. Do minute.': ['guest10', 'यहाँ breakup चल रहा है। दो minute!'], 'Startup idea sunoge? Sirf do crore chahiye.': ['guest11', 'Startup idea सुनोगे? सिर्फ़ दो करोड़ चाहिए!'], 'Ria? Woh nahi, par baith jao. Mazaak kar rahi hoon.': ['guest12', 'रिया? वो नहीं, पर बैठ जाओ! मज़ाक कर रही हूँ।'],
  'Ria? Khidki ke paas baithi hai.': ['barista', 'रिया? खिड़की के पास बैठी है।'], 'Ria? Yahin, counter ke paas.': ['barista', 'रिया? यहीं, counter के पास।'], 'Ria? Books wali side pe.': ['barista', 'रिया? Books वाली side पे।'], 'Ria? Bilkul beech mein.': ['barista', 'रिया? बिल्कुल बीच में।'], 'Ria? Darwaze ke paas hi thi!': ['barista', 'रिया? दरवाज़े के पास ही थी!'],
  'Cheesecake ₹420?! Phool saste the.': ['lalit', 'Cheesecake चार सौ बीस?! फूल सस्ते थे!'], '"Time pe kaise pahunche". Yeh book toh meri hai.': ['lalit', 'Time पे कैसे पहुँचें... ये book तो मेरी है!'], 'Bhai, ek romantic gaana. Ria ke liye!': ['lalit', 'भाई, एक romantic गाना! रिया के लिए!'],
};
