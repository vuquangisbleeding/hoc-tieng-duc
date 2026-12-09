/* Bộ từ vựng A1 – mỗi từ:
   a: mạo từ (der/die/das) · w: từ · pl: số nhiều · f: dạng chia (động từ) · t: loại từ
   m: nghĩa · i: IPA · ex: câu ví dụ, [..] = chỗ điền · exv: dịch câu · n: ghi chú phát âm / trọng âm */
window.VOCAB_SETS = [
{ id:"chao-hoi", title:"Greetings & introductions", level:"A1", words:[
 {t:"phr",w:"Hallo",m:"hello",i:"haˈloː",ex:"[Hallo], wie geht's?",exv:"Hi, how are you?",n:"Thường nhấn âm cuối “ha-<b>LÔ</b>”, cũng có người nhấn đầu “<b>HA</b>-lo” — cả hai đều đúng."},
 {t:"phr",w:"Tschüss",m:"bye",i:"tʃʏs",ex:"[Tschüss], bis morgen!",exv:"Goodbye, see you tomorrow!",n:"<b>tsch</b> = “ch” bật mạnh; <b>ü</b> ngắn, môi tròn."},
 {t:"phr",w:"Guten Tag",m:"good day (formal)",i:"ˈɡuːtn̩ ˈtaːk",ex:"[Guten Tag], Frau Müller!",exv:"Hello, Mrs Müller!",n:"<b>g</b> cuối từ đọc thành <b>[k]</b>: Tag = “tak”. <b>-en</b> đọc lướt [n̩]."},
 {t:"phr",w:"danke",m:"thank you",i:"ˈdaŋkə",ex:"[Danke] für die Hilfe!",exv:"Thanks for helping!",n:"<b>nk</b> đọc [ŋk] như “ng-k”: “đang-kơ”."},
 {t:"phr",w:"bitte",m:"please; you're welcome",i:"ˈbɪtə",ex:"Einen Kaffee, [bitte].",exv:"A coffee, please.",n:"<b>-e</b> cuối đọc nhẹ [ə] “ơ”, không bỏ đi."},
 {t:"phr",w:"Entschuldigung",m:"sorry",i:"ɛntˈʃʊldɪɡʊŋ",ex:"[Entschuldigung], wo ist der Bahnhof?",exv:"Excuse me, where is the station?",n:"Tiền tố <b>ent-</b> không nhận trọng âm → nhấn <b>schul</b>. Đuôi <b>-ung</b> đọc [ʊŋ]."},
 {t:"v",w:"heißen",f:"heißt – hat geheißen",m:"to be called",i:"ˈhaɪ̯sn̩",ex:"Ich [heiße] Lan.",exv:"My name is Lan.",n:"<b>ei</b> = “ai”; <b>ß</b> = “s” mạnh (không rung)."},
 {t:"v",w:"kommen",f:"kommt – ist gekommen",m:"to come; to come from",i:"ˈkɔmən",ex:"Ich [komme] aus Vietnam.",exv:"I come from Vietnam.",n:"Phụ âm đôi <b>mm</b> → <b>o</b> trước nó đọc ngắn [ɔ]."},
 {t:"v",w:"wohnen",f:"wohnt – hat gewohnt",m:"to live",i:"ˈvoːnən",ex:"Wir [wohnen] in Berlin.",exv:"We live in Berlin.",n:"<b>W</b> = “v”. <b>h</b> sau nguyên âm là câm, chỉ báo hiệu <b>o</b> dài."},
 {t:"v",w:"sprechen",f:"spricht – hat gesprochen",m:"to speak, to say",i:"ˈʃpʁɛçn̩",ex:"[Sprechen] Sie Deutsch?",exv:"Do you speak German?",n:"<b>sp</b> đầu từ = “schp”. Ngôi du/er đổi e → i: du sprichst, er spricht."},
 {t:"n",a:"der",w:"Name",pl:"die Namen",m:"name",i:"ˈnaːmə",ex:"Wie ist Ihr [Name]?",exv:"What is your name?",n:"Một nguyên âm + một phụ âm → <b>a</b> dài."},
 {t:"n",a:"das",w:"Land",pl:"die Länder",m:"country",i:"lant",ex:"Vietnam ist ein schönes [Land].",exv:"Vietnam is a beautiful country.",n:"<b>d</b> cuối từ đọc thành <b>[t]</b>: “lant”. Số nhiều Länder lại đọc [d]."},
 {t:"n",a:"die",w:"Sprache",pl:"die Sprachen",m:"language",i:"ˈʃpʁaːxə",ex:"Deutsch ist eine schwere [Sprache].",exv:"German is a difficult language.",n:"<b>ch</b> sau <b>a</b> đọc khàn [x] như “kh”."},
 {t:"adv",w:"ja",m:"yes",i:"jaː",ex:"[Ja], das stimmt.",exv:"Yes, that's right.",n:"<b>j</b> tiếng Đức đọc như “d” mềm/“y” [j], không phải “j” tiếng Anh."},
 {t:"adv",w:"nein",m:"not",i:"naɪ̯n",ex:"[Nein], danke.",exv:"No, thank you.",n:"<b>ei</b> luôn đọc “ai”."},
 {t:"n",a:"der",w:"Herr",pl:"die Herren",m:"man; Mr",i:"hɛʁ",ex:"Guten Morgen, [Herr] Schmidt!",exv:"Good morning, Mr Schmidt!",n:"<b>r</b> cuối sau nguyên âm ngắn vẫn hơi nghe thấy [ʁ] nhẹ ở họng."},
 {t:"n",a:"die",w:"Frau",pl:"die Frauen",m:"woman; wife; Mrs",i:"fʁaʊ̯",ex:"Das ist meine [Frau].",exv:"This is my wife.",n:"<b>au</b> = “ao”; <b>Fr</b>: r họng ngay sau f."}
]},
{ id:"gia-dinh", title:"Family", level:"A1", words:[
 {t:"n",a:"die",w:"Familie",pl:"die Familien",m:"family",i:"faˈmiːli̯ə",ex:"Meine [Familie] wohnt in Hanoi.",exv:"My family lives in Hanoi.",n:"Trọng âm ở <b>mi</b>. Đuôi <b>-ie</b> ở đây đọc [i̯ə] “i-ơ” (khác Bier, nơi ie = “i” dài)."},
 {t:"n",a:"die",w:"Mutter",pl:"die Mütter",m:"mother",i:"ˈmʊtɐ",ex:"Meine [Mutter] ist Lehrerin.",exv:"My mother is a teacher.",n:"<b>-er</b> cuối đọc [ɐ] (“a” nhẹ), không cuốn r."},
 {t:"n",a:"der",w:"Vater",pl:"die Väter",m:"father",i:"ˈfaːtɐ",ex:"Mein [Vater] arbeitet viel.",exv:"My father works a lot.",n:"<b>V</b> trong từ gốc Đức đọc “ph” [f]. <b>-er</b> cuối = [ɐ]."},
 {t:"n",a:"die",w:"Eltern",pl:"(plural only)",m:"parents",i:"ˈɛltɐn",ex:"Meine [Eltern] sind sehr nett.",exv:"My parents are very kind.",n:"Plural only, so the article is <b>die</b>. <b>-ern</b> đọc [ɐn]."},
 {t:"n",a:"der",w:"Bruder",pl:"die Brüder",m:"anh/em trai",i:"ˈbʁuːdɐ",ex:"Ich habe einen [Bruder].",exv:"I have a brother.",n:"<b>u</b> dài; số nhiều đổi thành <b>ü</b>: Brüder."},
 {t:"n",a:"die",w:"Schwester",pl:"die Schwestern",m:"sister",i:"ˈʃvɛstɐ",ex:"Meine [Schwester] ist zehn.",exv:"My sister is ten years old.",n:"<b>schw</b> = “schv”. <b>st</b> ở giữa từ đọc bình thường “s-t” (chỉ đầu âm tiết mới là “scht”)."},
 {t:"n",a:"das",w:"Kind",pl:"die Kinder",m:"child",i:"kɪnt",ex:"Das [Kind] spielt im Garten.",exv:"The child is playing in the garden.",n:"<b>d</b> cuối từ đọc [t]: “kint”. Số nhiều Kinder đọc [d]."},
 {t:"n",a:"der",w:"Sohn",pl:"die Söhne",m:"con trai",i:"zoːn",ex:"Ihr [Sohn] heißt Felix.",exv:"Her son is called Felix.",n:"<b>s</b> đầu từ trước nguyên âm đọc rung [z]. <b>h</b> câm → o dài."},
 {t:"n",a:"die",w:"Tochter",pl:"die Töchter",m:"daughter",i:"ˈtɔxtɐ",ex:"Unsere [Tochter] geht zur Schule.",exv:"Our daughter goes to school.",n:"<b>ch</b> sau <b>o</b> = khàn [x]; số nhiều Töchter: <b>ch</b> sau <b>ö</b> thành xì [ç]."},
 {t:"n",a:"der",w:"Großvater",pl:"die Großväter",m:"grandfather",i:"ˈɡʁoːsˌfaːtɐ",ex:"Mein [Großvater] ist 80 Jahre alt.",exv:"My grandfather is 80 years old.",n:"Compound → stress on the first part <b>Groß</b>. Gender follows the last part (der Vater)."},
 {t:"n",a:"die",w:"Großmutter",pl:"die Großmütter",m:"grandmother",i:"ˈɡʁoːsˌmʊtɐ",ex:"Meine [Großmutter] kocht gut.",exv:"My grandmother cooks well.",n:"Compound → stress on <b>Groß</b>. <b>ß</b> sau o dài."},
 {t:"n",a:"der",w:"Mann",pl:"die Männer",m:"man; husband",i:"man",ex:"Ihr [Mann] kommt aus Deutschland.",exv:"Her husband comes from Germany.",n:"<b>nn</b> đôi → <b>a</b> ngắn. Đừng nhầm với <i>man</i> (người ta)."},
 {t:"adj",w:"verheiratet",m:"married",i:"fɛɐ̯ˈhaɪ̯ʁaːtət",ex:"Sind Sie [verheiratet]?",exv:"Are you married?",n:"Tiền tố <b>ver-</b> không nhận trọng âm, đọc [fɛɐ̯] “phe-a”. Nhấn <b>hei</b>."},
 {t:"n",a:"das",w:"Baby",pl:"die Babys",m:"baby",i:"ˈbeːbi",ex:"Das [Baby] schläft.",exv:"The baby is sleeping.",n:"English loanword, đọc “bê-bi”. Plural adds <b>-s</b> (the y does not change to ies)."},
 {t:"n",a:"der",w:"Onkel",pl:"die Onkel",m:"uncle",i:"ˈɔŋkl̩",ex:"Mein [Onkel] wohnt in Hamburg.",exv:"My uncle lives in Hamburg.",n:"<b>nk</b> = [ŋk]; <b>-el</b> cuối đọc lướt [l̩]."},
 {t:"n",a:"die",w:"Tante",pl:"die Tanten",m:"aunt",i:"ˈtantə",ex:"Meine [Tante] hat zwei Kinder.",exv:"My aunt has two children.",n:"<b>-e</b> cuối đọc nhẹ [ə]."}
]},
{ id:"do-an", title:"Food & drink", level:"A1", words:[
 {t:"n",a:"das",w:"Brot",pl:"die Brote",m:"loaf of bread",i:"bʁoːt",ex:"Ich kaufe ein [Brot].",exv:"I buy a loaf of bread.",n:"<b>o</b> dài, môi tròn chặt; <b>t</b> cuối bật rõ."},
 {t:"n",a:"das",w:"Brötchen",pl:"die Brötchen",m:"bread roll",i:"ˈbʁøːtçən",ex:"Zum Frühstück esse ich ein [Brötchen].",exv:"For breakfast I eat a bread roll.",n:"Ending <b>-chen</b> is always <b>das</b>, plural unchanged; ch xì nhẹ [ç]. <b>ö</b> dài."},
 {t:"n",a:"der",w:"Käse",pl:"die Käse",m:"cheese",i:"ˈkɛːzə",ex:"Der [Käse] ist sehr lecker.",exv:"The cheese is very tasty.",n:"<b>s</b> giữa hai nguyên âm đọc rung [z]: “kê-zơ”."},
 {t:"n",a:"die",w:"Milch",pl:"—",m:"milk",i:"mɪlç",ex:"Ich trinke [Milch] mit Honig.",exv:"I drink milk with honey.",n:"<b>ch</b> sau <b>l</b> đọc xì [ç], không phải “kh”."},
 {t:"n",a:"das",w:"Wasser",pl:"die Wasser",m:"water",i:"ˈvasɐ",ex:"Ein Glas [Wasser], bitte.",exv:"A glass of water, please.",n:"<b>W</b> = “v”; <b>ss</b> đôi → a ngắn; <b>-er</b> = [ɐ]."},
 {t:"n",a:"der",w:"Kaffee",pl:"die Kaffees",m:"coffee",i:"ˈkafe",ex:"Trinkst du gern [Kaffee]?",exv:"Do you like drinking coffee?",n:"Ở Đức thường nhấn <b>đầu</b> “<b>KA</b>-phê”; ở Áo nhấn cuối “ka-<b>PHÊ</b>”."},
 {t:"n",a:"der",w:"Tee",pl:"die Tees",m:"tea",i:"teː",ex:"Möchtest du einen [Tee]?",exv:"Would you like some tea?",n:"<b>ee</b> = “ê” dài, không biến thành “ây”."},
 {t:"n",a:"das",w:"Ei",pl:"die Eier",m:"egg",i:"aɪ̯",ex:"Ich esse ein [Ei] zum Frühstück.",exv:"I eat an egg for breakfast.",n:"<b>ei</b> = “ai”. Số nhiều Eier đọc “ai-ơ” [ˈaɪ̯ɐ]."},
 {t:"n",a:"der",w:"Apfel",pl:"die Äpfel",m:"apple",i:"ˈapfl̩",ex:"Der [Apfel] ist rot.",exv:"The apple is red.",n:"<b>pf</b> đọc liền một hơi “p+ph”. Số nhiều đổi a → <b>ä</b>."},
 {t:"n",a:"die",w:"Kartoffel",pl:"die Kartoffeln",m:"potato",i:"kaʁˈtɔfl̩",ex:"Wir essen [Kartoffeln] mit Fleisch.",exv:"We eat potatoes with meat.",n:"Stress exception: nhấn <b>tof</b> (not the first syllable)."},
 {t:"n",a:"das",w:"Fleisch",pl:"—",m:"meat",i:"flaɪ̯ʃ",ex:"Ich esse kein [Fleisch].",exv:"I don't eat meat.",n:"<b>ei</b> = “ai”; <b>sch</b> cuối kéo nhẹ."},
 {t:"n",a:"der",w:"Fisch",pl:"die Fische",m:"fish",i:"fɪʃ",ex:"Der [Fisch] ist frisch.",exv:"The fish is still fresh.",n:"<b>i</b> ngắn [ɪ] vì sau nó là <b>sch</b>."},
 {t:"n",a:"das",w:"Gemüse",pl:"—",m:"rau",i:"ɡəˈmyːzə",ex:"[Gemüse] ist gesund.",exv:"Vegetables are good for your health.",n:"Tiền tố <b>ge-</b> không nhận trọng âm → nhấn <b>mü</b>. <b>s</b> giữa nguyên âm = [z]."},
 {t:"n",a:"das",w:"Obst",pl:"—",m:"fruit",i:"oːpst",ex:"Ich kaufe [Obst] auf dem Markt.",exv:"I buy fruit at the market.",n:"Bất quy tắc: <b>o</b> đọc <b>dài</b> dù có nhiều phụ âm theo sau. <b>b</b> trước s đọc [p]."},
 {t:"v",w:"essen",f:"isst – hat gegessen",m:"to eat",i:"ˈɛsn̩",ex:"Was [isst] du gern?",exv:"What do you like to eat?",n:"du/er change e → i: du isst, er isst. The past participle <i>gegessen</i> has an extra <b>-g-</b>."},
 {t:"v",w:"trinken",f:"trinkt – hat getrunken",m:"to drink",i:"ˈtʁɪŋkn̩",ex:"Ich [trinke] gern Tee.",exv:"I like drinking tea.",n:"<b>nk</b> = [ŋk]. Bất quy tắc: trinken – trank – getrunken."},
 {t:"n",a:"das",w:"Frühstück",pl:"die Frühstücke",m:"breakfast",i:"ˈfʁyːʃtʏk",ex:"Das [Frühstück] ist um sieben Uhr.",exv:"Breakfast is at seven o'clock.",n:"Từ ghép (früh + Stück) → nhấn <b>Früh</b>. <b>st</b> đầu âm tiết = “scht”."},
 {t:"adj",w:"lecker",m:"ngon",i:"ˈlɛkɐ",ex:"Die Suppe ist sehr [lecker].",exv:"The soup is very tasty.",n:"<b>ck</b> = k, làm e trước nó ngắn. <b>-er</b> = [ɐ]."}
]},
{ id:"nha-o", title:"Home", level:"A1", words:[
 {t:"n",a:"die",w:"Wohnung",pl:"die Wohnungen",m:"flat",i:"ˈvoːnʊŋ",ex:"Meine [Wohnung] ist klein.",exv:"My flat is small.",n:"Ending <b>-ung</b> is always <b>die</b>; đọc [ʊŋ]. <b>h</b> câm → o dài."},
 {t:"n",a:"das",w:"Haus",pl:"die Häuser",m:"house",i:"haʊ̯s",ex:"Das [Haus] hat einen Garten.",exv:"The house has a garden.",n:"<b>au</b> = “ao”. Số nhiều Häuser: <b>äu</b> = “oi”, s thành [z]."},
 {t:"n",a:"das",w:"Zimmer",pl:"die Zimmer",m:"room",i:"ˈtsɪmɐ",ex:"Die Wohnung hat drei [Zimmer].",exv:"The flat has three rooms.",n:"<b>Z</b> = “ts”. Số nhiều không đổi."},
 {t:"n",a:"die",w:"Küche",pl:"die Küchen",m:"kitchen",i:"ˈkʏçə",ex:"Wir kochen in der [Küche].",exv:"We cook in the kitchen.",n:"<b>ü</b> ngắn + <b>ch</b> xì [ç]. Đừng nhầm với <i>Kuchen</i> (bánh ngọt, ch khàn)."},
 {t:"n",a:"das",w:"Bad",pl:"die Bäder",m:"bathroom",i:"baːt",ex:"Das [Bad] ist neben der Küche.",exv:"The bathroom is next to the kitchen.",n:"<b>a</b> dài; <b>d</b> cuối = [t]: “bát”."},
 {t:"n",a:"das",w:"Schlafzimmer",pl:"die Schlafzimmer",m:"bedroom",i:"ˈʃlaːfˌtsɪmɐ",ex:"Das [Schlafzimmer] ist sehr hell.",exv:"The bedroom is very bright.",n:"Compound → stress on <b>Schlaf</b>; gender follows the last part (das Zimmer)."},
 {t:"n",a:"der",w:"Tisch",pl:"die Tische",m:"table",i:"tɪʃ",ex:"Das Buch liegt auf dem [Tisch].",exv:"The book is lying on the table.",n:"<b>i</b> ngắn trước <b>sch</b>."},
 {t:"n",a:"der",w:"Stuhl",pl:"die Stühle",m:"chair",i:"ʃtuːl",ex:"Der [Stuhl] ist bequem.",exv:"The chair is comfortable.",n:"<b>St</b> đầu từ = “scht”. <b>h</b> câm → u dài."},
 {t:"n",a:"das",w:"Bett",pl:"die Betten",m:"bed",i:"bɛt",ex:"Ich gehe ins [Bett].",exv:"I go to bed.",n:"<b>tt</b> đôi → e ngắn, mở [ɛ]."},
 {t:"n",a:"das",w:"Fenster",pl:"die Fenster",m:"window",i:"ˈfɛnstɐ",ex:"Mach bitte das [Fenster] auf!",exv:"Please open the window!",n:"<b>st</b> giữa từ đọc “s-t”. <b>-er</b> = [ɐ]."},
 {t:"n",a:"die",w:"Tür",pl:"die Türen",m:"front door",i:"tyːɐ̯",ex:"Die [Tür] ist offen.",exv:"The door is open.",n:"<b>ü</b> dài; <b>r</b> cuối gần như “a” nhẹ [ɐ̯]."},
 {t:"n",a:"die",w:"Miete",pl:"die Mieten",m:"rent",i:"ˈmiːtə",ex:"Die [Miete] ist zu hoch.",exv:"The rent is too high.",n:"<b>ie</b> = “i” dài."},
 {t:"adj",w:"groß",m:"big",i:"ɡʁoːs",ex:"Das Zimmer ist [groß].",exv:"The room is spacious.",n:"<b>ß</b> chỉ đứng sau nguyên âm dài hoặc nguyên âm đôi."},
 {t:"adj",w:"klein",m:"small",i:"klaɪ̯n",ex:"Die Küche ist [klein].",exv:"The kitchen is small.",n:"<b>ei</b> = “ai”."},
 {t:"adj",w:"dunkel",m:"dark",i:"ˈdʊŋkl̩",ex:"Das Bad ist ein bisschen [dunkel].",exv:"The bathroom is a bit dark.",n:"<b>nk</b> = [ŋk]; <b>-el</b> đọc lướt [l̩]."},
 {t:"n",a:"der",w:"Balkon",pl:"die Balkone",m:"balcony",i:"balˈkɔŋ",ex:"Wir frühstücken auf dem [Balkon].",exv:"We have breakfast on the balcony.",n:"Từ mượn tiếng Pháp → nhấn cuối “bal-<b>KONG</b>” (miền Nam Đức: “bal-<b>KÔN</b>”)."}
]},
{ id:"thoi-gian", title:"Time", level:"A1", words:[
 {t:"n",a:"der",w:"Tag",pl:"die Tage",m:"day",i:"taːk",ex:"Ich lerne jeden [Tag] Deutsch.",exv:"I learn German every day.",n:"<b>g</b> cuối đọc [k]: “tak”. Số nhiều Tage lại đọc [g]."},
 {t:"n",a:"die",w:"Woche",pl:"die Wochen",m:"week",i:"ˈvɔxə",ex:"Die [Woche] hat sieben Tage.",exv:"A week has seven days.",n:"<b>W</b> = “v”; <b>ch</b> sau o = khàn [x]."},
 {t:"n",a:"der",w:"Monat",pl:"die Monate",m:"month",i:"ˈmoːnat",ex:"Ich bin seit einem [Monat] hier.",exv:"I have been here for one month.",n:"Nhấn <b>âm đầu</b> “<b>MÔ</b>-nat”; a cuối ngắn."},
 {t:"n",a:"das",w:"Jahr",pl:"die Jahre",m:"five",i:"jaːɐ̯",ex:"Ich bin 25 [Jahre] alt.",exv:"I am 25 years old.",n:"<b>J</b> = [j] “d/y” mềm; <b>ahr</b>: a dài, r cuối gần như mất."},
 {t:"adv",w:"heute",m:"today",i:"ˈhɔʏ̯tə",ex:"[Heute] ist Montag.",exv:"Today is Monday.",n:"<b>eu</b> = “oi”: “hoi-tơ”."},
 {t:"adv",w:"morgen",m:"tomorrow",i:"ˈmɔʁɡn̩",ex:"[Morgen] habe ich frei.",exv:"Tomorrow I have the day off.",n:"Lower case = <b>tomorrow</b>; capitalised <i>der Morgen</i> = morning. The <b>-en</b> is read quickly."},
 {t:"adv",w:"gestern",m:"yesterday",i:"ˈɡɛstɐn",ex:"[Gestern] war ich im Kino.",exv:"Yesterday I went to the cinema.",n:"<b>g</b> luôn cứng “g”, không thành “gi”. <b>-ern</b> = [ɐn]."},
 {t:"n",a:"die",w:"Uhr",pl:"die Uhren",m:"clock; o'clock",i:"uːɐ̯",ex:"Es ist acht [Uhr].",exv:"It is eight o'clock now.",n:"<b>h</b> câm → u dài. Dùng “Uhr” khi nói giờ đồng hồ."},
 {t:"n",a:"die",w:"Stunde",pl:"die Stunden",m:"hour",i:"ˈʃtʊndə",ex:"Der Kurs dauert zwei [Stunden].",exv:"The course lasts two hours.",n:"<b>St</b> đầu từ = “scht”. Khác <i>Uhr</i>: Stunde = khoảng thời gian."},
 {t:"n",a:"die",w:"Minute",pl:"die Minuten",m:"minute",i:"miˈnuːtə",ex:"Warte bitte fünf [Minuten].",exv:"Wait five minutes, please.",n:"Latin word → nhấn <b>nu</b>: “mi-<b>NU</b>-tơ”."},
 {t:"n",a:"der",w:"Montag",pl:"die Montage",m:"Monday",i:"ˈmoːnˌtaːk",ex:"Am [Montag] arbeite ich.",exv:"On Monday I go to work.",n:"Weekdays are all <b>der</b>, nhấn âm đầu; <b>g</b> cuối = [k]."},
 {t:"n",a:"der",w:"Mittwoch",pl:"die Mittwoche",m:"Wednesday",i:"ˈmɪtˌvɔx",ex:"Am [Mittwoch] habe ich Deutschkurs.",exv:"On Wednesday I have a German class.",n:"The only day without the <b>-tag</b> ending; final <b>ch</b> = khàn [x]."},
 {t:"n",a:"das",w:"Wochenende",pl:"die Wochenenden",m:"weekend",i:"ˈvɔxn̩ˌʔɛndə",ex:"Schönes [Wochenende]!",exv:"Have a nice weekend!",n:"Từ ghép → nhấn <b>Wo</b>; ngắt nhẹ [ʔ] trước <b>Ende</b>."},
 {t:"adj",w:"spät",m:"late",i:"ʃpɛːt",ex:"Es ist schon [spät].",exv:"It's already late.",n:"<b>sp</b> đầu = “schp”; <b>ä</b> dài [ɛː]."},
 {t:"adj",w:"früh",m:"early",i:"fʁyː",ex:"Ich stehe [früh] auf.",exv:"I get up early.",n:"<b>h</b> câm → ü dài."},
 {t:"n",a:"der",w:"Geburtstag",pl:"die Geburtstage",m:"birthday",i:"ɡəˈbuːɐ̯tsˌtaːk",ex:"Alles Gute zum [Geburtstag]!",exv:"Happy birthday!",n:"<b>ge-</b> không nhận trọng âm → nhấn <b>burts</b>. <b>g</b> cuối = [k]."}
]},
{ id:"dong-tu", title:"Common verbs", level:"A1", words:[
 {t:"v",w:"sein",f:"ich bin, du bist, er ist – ist gewesen",m:"to be",i:"zaɪ̯n",ex:"Ich [bin] Studentin.",exv:"I am a student.",n:"Completely irregular — learn the whole table by heart. Initial <b>s</b> = [z]."},
 {t:"v",w:"haben",f:"hat – hat gehabt",m:"to have",i:"ˈhaːbn̩",ex:"Ich [habe] keine Zeit.",exv:"I don't have time.",n:"Irregular: du <b>hast</b>, er <b>hat</b> (the b is dropped)."},
 {t:"v",w:"machen",f:"macht – hat gemacht",m:"to do, to make",i:"ˈmaxn̩",ex:"Was [machst] du heute?",exv:"What are you doing today?",n:"<b>ch</b> sau a = khàn [x]. Động từ có quy tắc."},
 {t:"v",w:"gehen",f:"geht – ist gegangen",m:"to go (on foot)",i:"ˈɡeːən",ex:"Wir [gehen] ins Kino.",exv:"We go to the cinema.",n:"<b>h</b> câm: “ghê-ơn”. Phân từ bất quy tắc <b>gegangen</b>, dùng với <b>sein</b>."},
 {t:"v",w:"fahren",f:"fährt – ist gefahren",m:"to go (by vehicle), to drive",i:"ˈfaːʁən",ex:"Ich [fahre] mit dem Bus.",exv:"I go by bus.",n:"du/er change a → <b>ä</b>: du fährst, er fährt."},
 {t:"v",w:"lernen",f:"lernt – hat gelernt",m:"to learn",i:"ˈlɛʁnən",ex:"Ich [lerne] Deutsch.",exv:"I'm learning German.",n:"<b>er</b> trước phụ âm: r rất nhẹ."},
 {t:"v",w:"arbeiten",f:"arbeitet – hat gearbeitet",m:"to work",i:"ˈaʁbaɪ̯tn̩",ex:"Er [arbeitet] in einem Hotel.",exv:"He works in a hotel.",n:"Stems ending in <b>t</b> add <b>-e-</b>: du arbeit<b>e</b>st, er arbeit<b>e</b>t."},
 {t:"v",w:"sehen",f:"sieht – hat gesehen",m:"to look, to see",i:"ˈzeːən",ex:"[Siehst] du das Auto?",exv:"Can you see the car?",n:"<b>h</b> câm. du/er đổi e → <b>ie</b>: du siehst, er sieht."},
 {t:"v",w:"lesen",f:"liest – hat gelesen",m:"to read",i:"ˈleːzn̩",ex:"Sie [liest] ein Buch.",exv:"She is reading a book.",n:"<b>s</b> giữa nguyên âm = [z]. du/er: <b>liest</b>."},
 {t:"v",w:"schreiben",f:"schreibt – hat geschrieben",m:"to write",i:"ˈʃʁaɪ̯bn̩",ex:"Ich [schreibe] eine E-Mail.",exv:"I write an email.",n:"<b>ei</b> = “ai”, nhưng phân từ <b>geschrieben</b> có <b>ie</b> = “i” dài."},
 {t:"v",w:"verstehen",f:"versteht – hat verstanden",m:"to understand",i:"fɛɐ̯ˈʃteːən",ex:"Ich [verstehe] das nicht.",exv:"I don't understand that.",n:"<b>ver-</b> không nhận trọng âm (nhấn <b>ste</b>) và phân từ <b>không thêm ge-</b>."},
 {t:"v",w:"aufstehen",f:"steht auf – ist aufgestanden",m:"to get up",i:"ˈaʊ̯fˌʃteːən",ex:"Ich [stehe] um sieben Uhr [auf].",exv:"I get up at seven o'clock.",n:"Separable verb: nhấn <b>auf</b>; <b>auf</b> moves to the end of the clause."},
 {t:"v",w:"kaufen",f:"kauft – hat gekauft",m:"mua",i:"ˈkaʊ̯fn̩",ex:"Ich [kaufe] Brot.",exv:"I buy bread.",n:"<b>au</b> = “ao”. Động từ có quy tắc."},
 {t:"v",w:"können",f:"kann – hat gekonnt",m:"can, to be able to",i:"ˈkœnən",ex:"[Kannst] du schwimmen?",exv:"Can you swim?",n:"<b>ö</b> ngắn [œ]. Động từ khuyết thiếu: ich/er <b>kann</b> (không có -t)."},
 {t:"v",w:"möchten",f:"möchte – (none)",m:"would like",i:"ˈmœçtn̩",ex:"Ich [möchte] einen Kaffee.",exv:"I would like a cup of coffee.",n:"<b>ö</b> ngắn + <b>ch</b> xì [ç]. ich/er đều là <b>möchte</b>."},
 {t:"v",w:"studieren",f:"studiert – hat studiert",m:"to study (at university)",i:"ʃtuˈdiːʁən",ex:"Sie [studiert] Medizin.",exv:"She is studying medicine.",n:"Verbs ending in <b>-ieren</b>: nhấn <b>ie</b>; the past participle takes no <b>ge-</b>. Initial <b>st</b> = “scht”."}
]},
{ id:"thanh-pho", title:"City & getting around", level:"A1", words:[
 {t:"n",a:"der",w:"Bahnhof",pl:"die Bahnhöfe",m:"station",i:"ˈbaːnhoːf",ex:"Wo ist der [Bahnhof]?",exv:"Where is the station?",n:"Từ ghép (Bahn + Hof) → nhấn <b>Bahn</b>. <b>h</b> trong Bahn câm, h trong hof đọc."},
 {t:"n",a:"der",w:"Zug",pl:"die Züge",m:"train",i:"tsuːk",ex:"Der [Zug] kommt um zehn Uhr.",exv:"The train arrives at ten o'clock.",n:"<b>Z</b> = “ts”; <b>g</b> cuối = [k]: “tsuk”."},
 {t:"n",a:"der",w:"Bus",pl:"die Busse",m:"bus",i:"bʊs",ex:"Ich nehme den [Bus].",exv:"I take the bus.",n:"<b>u</b> ngắn; số nhiều gấp đôi s: Bu<b>ss</b>e."},
 {t:"n",a:"das",w:"Auto",pl:"die Autos",m:"car",i:"ˈaʊ̯to",ex:"Das [Auto] ist neu.",exv:"The car is still new.",n:"<b>au</b> = “ao”, nhấn âm đầu. Số nhiều thêm <b>-s</b>."},
 {t:"n",a:"die",w:"Straße",pl:"die Straßen",m:"street",i:"ˈʃtʁaːsə",ex:"Ich wohne in dieser [Straße].",exv:"I live on this street.",n:"<b>St</b> = “scht”; <b>ß</b> sau a dài."},
 {t:"n",a:"die",w:"Stadt",pl:"die Städte",m:"city",i:"ʃtat",ex:"Berlin ist eine große [Stadt].",exv:"Berlin is a big city.",n:"<b>dt</b> đọc [t]; <b>a</b> ngắn: “schtat”."},
 {t:"n",a:"der",w:"Supermarkt",pl:"die Supermärkte",m:"supermarket",i:"ˈzuːpɐˌmaʁkt",ex:"Ich gehe in den [Supermarkt].",exv:"I go to the supermarket.",n:"Từ ghép → nhấn <b>Su</b>. <b>S</b> đầu = [z] “du-pơ”."},
 {t:"n",a:"die",w:"Apotheke",pl:"die Apotheken",m:"pharmacy",i:"apoˈteːkə",ex:"Die [Apotheke] ist um die Ecke.",exv:"The pharmacy is on the corner.",n:"<b>th</b> = [t] (không phải “th” tiếng Anh). Nhấn <b>te</b>."},
 {t:"n",a:"das",w:"Restaurant",pl:"die Restaurants",m:"restaurant",i:"ʁɛstoˈʁɑ̃ː",ex:"Wir essen heute im [Restaurant].",exv:"Today we are eating at a restaurant.",n:"Từ mượn tiếng Pháp: <b>au</b> = “ô”, nhấn cuối, <b>-ant</b> đọc mũi [ɑ̃ː], không đọc t."},
 {t:"n",a:"die",w:"Bank",pl:"die Banken",m:"bank",i:"baŋk",ex:"Ich muss zur [Bank].",exv:"I have to go to the bank.",n:"<b>nk</b> = [ŋk]. Nghĩa “ghế dài” thì số nhiều là <i>die Bänke</i>."},
 {t:"adv",w:"links",m:"left",i:"lɪŋks",ex:"Gehen Sie hier [links].",exv:"Turn left here.",n:"<b>nk</b> = [ŋk] “ling-ks”."},
 {t:"adv",w:"rechts",m:"right",i:"ʁɛçts",ex:"Die Bank ist [rechts].",exv:"The bank is on the right.",n:"<b>ch</b> sau e = xì [ç], rồi “ts”."},
 {t:"adv",w:"geradeaus",m:"straight ahead",i:"ɡəʁaːdəˈʔaʊ̯s",ex:"Gehen Sie immer [geradeaus].",exv:"Just keep going straight ahead.",n:"Bất ngờ: trọng âm ở cuối <b>aus</b>, ngắt nhẹ [ʔ] trước nó."},
 {t:"n",a:"die",w:"Haltestelle",pl:"die Haltestellen",m:"bus stop",i:"ˈhaltəˌʃtɛlə",ex:"Die [Haltestelle] ist dort.",exv:"The bus stop is over there.",n:"Compound (halten + Stelle) → stress on <b>Hal</b>; gender follows the last part (die Stelle)."},
 {t:"n",a:"das",w:"Ticket",pl:"die Tickets",m:"ticket",i:"ˈtɪkət",ex:"Ich brauche ein [Ticket].",exv:"I need a ticket.",n:"English loanword, đọc gần như tiếng Anh. Also <i>die Fahrkarte</i>."},
 {t:"n",a:"der",w:"Flughafen",pl:"die Flughäfen",m:"airport",i:"ˈfluːkˌhaːfn̩",ex:"Wie komme ich zum [Flughafen]?",exv:"How do I get to the airport?",n:"Compound → stress on <b>Flug</b>; <b>g</b> cuối âm tiết = [k]."},
 {t:"n",a:"die",w:"Polizei",pl:"—",m:"police",i:"poliˈtsaɪ̯",ex:"Rufen Sie die [Polizei]!",exv:"Call the police!",n:"Đuôi <b>-ei</b> luôn nhận trọng âm; <b>z</b> = “ts”."}
]}
];

/* Bảng chia động từ: p = hiện tại (ich; du; er/sie/es; wir; ihr; sie/Sie), prt = quá khứ Präteritum (ngôi er),
   pf = hoàn thành Perfekt (ngôi er). Mỗi dạng "từ|IPA"; dấu * = dạng bất quy tắc (đổi gốc/khác quy tắc). */
window.VERB_CONJ = {
 "heißen":{p:"heiße|ˈhaɪ̯sə;heißt|haɪ̯st;heißt|haɪ̯st;heißen|ˈhaɪ̯sn̩;heißt|haɪ̯st;heißen|ˈhaɪ̯sn̩",prt:"*hieß|hiːs",pf:"hat geheißen|hat ɡəˈhaɪ̯sn̩"},
 "kommen":{p:"komme|ˈkɔmə;kommst|kɔmst;kommt|kɔmt;kommen|ˈkɔmən;kommt|kɔmt;kommen|ˈkɔmən",prt:"*kam|kaːm",pf:"ist gekommen|ɪst ɡəˈkɔmən"},
 "wohnen":{p:"wohne|ˈvoːnə;wohnst|voːnst;wohnt|voːnt;wohnen|ˈvoːnən;wohnt|voːnt;wohnen|ˈvoːnən",prt:"wohnte|ˈvoːntə",pf:"hat gewohnt|hat ɡəˈvoːnt"},
 "sprechen":{p:"spreche|ˈʃpʁɛçə;*sprichst|ʃpʁɪçst;*spricht|ʃpʁɪçt;sprechen|ˈʃpʁɛçn̩;sprecht|ʃpʁɛçt;sprechen|ˈʃpʁɛçn̩",prt:"*sprach|ʃpʁaːx",pf:"hat gesprochen|hat ɡəˈʃpʁɔxn̩"},
 "essen":{p:"esse|ˈɛsə;*isst|ɪst;*isst|ɪst;essen|ˈɛsn̩;esst|ɛst;essen|ˈɛsn̩",prt:"*aß|aːs",pf:"hat gegessen|hat ɡəˈɡɛsn̩"},
 "trinken":{p:"trinke|ˈtʁɪŋkə;trinkst|tʁɪŋkst;trinkt|tʁɪŋkt;trinken|ˈtʁɪŋkn̩;trinkt|tʁɪŋkt;trinken|ˈtʁɪŋkn̩",prt:"*trank|tʁaŋk",pf:"hat getrunken|hat ɡəˈtʁʊŋkn̩"},
 "sein":{p:"*bin|bɪn;*bist|bɪst;*ist|ɪst;*sind|zɪnt;*seid|zaɪ̯t;*sind|zɪnt",prt:"*war|vaːɐ̯",pf:"ist gewesen|ɪst ɡəˈveːzn̩"},
 "haben":{p:"habe|ˈhaːbə;*hast|hast;*hat|hat;haben|ˈhaːbn̩;habt|haːpt;haben|ˈhaːbn̩",prt:"*hatte|ˈhatə",pf:"hat gehabt|hat ɡəˈhaːpt"},
 "machen":{p:"mache|ˈmaxə;machst|maxst;macht|maxt;machen|ˈmaxn̩;macht|maxt;machen|ˈmaxn̩",prt:"machte|ˈmaxtə",pf:"hat gemacht|hat ɡəˈmaxt"},
 "gehen":{p:"gehe|ˈɡeːə;gehst|ɡeːst;geht|ɡeːt;gehen|ˈɡeːən;geht|ɡeːt;gehen|ˈɡeːən",prt:"*ging|ɡɪŋ",pf:"ist gegangen|ɪst ɡəˈɡaŋən"},
 "fahren":{p:"fahre|ˈfaːʁə;*fährst|fɛːɐ̯st;*fährt|fɛːɐ̯t;fahren|ˈfaːʁən;fahrt|faːɐ̯t;fahren|ˈfaːʁən",prt:"*fuhr|fuːɐ̯",pf:"ist gefahren|ɪst ɡəˈfaːʁən"},
 "lernen":{p:"lerne|ˈlɛʁnə;lernst|lɛʁnst;lernt|lɛʁnt;lernen|ˈlɛʁnən;lernt|lɛʁnt;lernen|ˈlɛʁnən",prt:"lernte|ˈlɛʁntə",pf:"hat gelernt|hat ɡəˈlɛʁnt"},
 "arbeiten":{p:"arbeite|ˈaʁbaɪ̯tə;arbeitest|ˈaʁbaɪ̯təst;arbeitet|ˈaʁbaɪ̯tət;arbeiten|ˈaʁbaɪ̯tn̩;arbeitet|ˈaʁbaɪ̯tət;arbeiten|ˈaʁbaɪ̯tn̩",prt:"arbeitete|ˈaʁbaɪ̯tətə",pf:"hat gearbeitet|hat ɡəˈʔaʁbaɪ̯tət"},
 "sehen":{p:"sehe|ˈzeːə;*siehst|ziːst;*sieht|ziːt;sehen|ˈzeːən;seht|zeːt;sehen|ˈzeːən",prt:"*sah|zaː",pf:"hat gesehen|hat ɡəˈzeːən"},
 "lesen":{p:"lese|ˈleːzə;*liest|liːst;*liest|liːst;lesen|ˈleːzn̩;lest|leːst;lesen|ˈleːzn̩",prt:"*las|laːs",pf:"hat gelesen|hat ɡəˈleːzn̩"},
 "schreiben":{p:"schreibe|ˈʃʁaɪ̯bə;schreibst|ʃʁaɪ̯pst;schreibt|ʃʁaɪ̯pt;schreiben|ˈʃʁaɪ̯bn̩;schreibt|ʃʁaɪ̯pt;schreiben|ˈʃʁaɪ̯bn̩",prt:"*schrieb|ʃʁiːp",pf:"hat geschrieben|hat ɡəˈʃʁiːbn̩"},
 "verstehen":{p:"verstehe|fɛɐ̯ˈʃteːə;verstehst|fɛɐ̯ˈʃteːst;versteht|fɛɐ̯ˈʃteːt;verstehen|fɛɐ̯ˈʃteːən;versteht|fɛɐ̯ˈʃteːt;verstehen|fɛɐ̯ˈʃteːən",prt:"*verstand|fɛɐ̯ˈʃtant",pf:"hat verstanden|hat fɛɐ̯ˈʃtandn̩"},
 "aufstehen":{p:"stehe auf|ˈʃteːə ˈʔaʊ̯f;stehst auf|ˈʃteːst ˈʔaʊ̯f;steht auf|ˈʃteːt ˈʔaʊ̯f;stehen auf|ˈʃteːən ˈʔaʊ̯f;steht auf|ˈʃteːt ˈʔaʊ̯f;stehen auf|ˈʃteːən ˈʔaʊ̯f",prt:"*stand auf|ˈʃtant ˈʔaʊ̯f",pf:"ist aufgestanden|ɪst ˈʔaʊ̯fɡəˌʃtandn̩"},
 "kaufen":{p:"kaufe|ˈkaʊ̯fə;kaufst|kaʊ̯fst;kauft|kaʊ̯ft;kaufen|ˈkaʊ̯fn̩;kauft|kaʊ̯ft;kaufen|ˈkaʊ̯fn̩",prt:"kaufte|ˈkaʊ̯ftə",pf:"hat gekauft|hat ɡəˈkaʊ̯ft"},
 "können":{p:"*kann|kan;*kannst|kanst;*kann|kan;können|ˈkœnən;könnt|kœnt;können|ˈkœnən",prt:"*konnte|ˈkɔntə",pf:"hat gekonnt|hat ɡəˈkɔnt"},
 "möchten":{p:"möchte|ˈmœçtə;möchtest|ˈmœçtəst;*möchte|ˈmœçtə;möchten|ˈmœçtn̩;möchtet|ˈmœçtət;möchten|ˈmœçtn̩",prt:"*wollte (from wollen)|ˈvɔltə",pf:"hat gewollt (from wollen)|hat ɡəˈvɔlt"},
 "studieren":{p:"studiere|ʃtuˈdiːʁə;studierst|ʃtuˈdiːɐ̯st;studiert|ʃtuˈdiːɐ̯t;studieren|ʃtuˈdiːʁən;studiert|ʃtuˈdiːɐ̯t;studieren|ʃtuˈdiːʁən",prt:"studierte|ʃtuˈdiːɐ̯tə",pf:"hat studiert|hat ʃtuˈdiːɐ̯t"}
};

/* Tách âm tiết: "chính tả|chính tả=IPA|IPA". Âm tiết có ˈ là âm tiết nhấn.
   "#id" sau âm tiết = chọn sẵn âm chính để giải thích (khi tự nhận diện không đủ). */
window.VOCAB_SYL = {
 "Hallo":"Hal|lo=ha|ˈloː","Tschüss":"Tschüss=tʃʏs","Guten Tag":"Gu|ten Tag=ˈɡuː|tn̩ ˈtaːk","danke":"dan|ke=ˈdaŋ|kə","bitte":"bit|te=ˈbɪ|tə",
 "Entschuldigung":"Ent|schul|di|gung=ɛnt|ˈʃʊl|dɪ|ɡʊŋ","heißen":"hei|ßen=ˈhaɪ̯|sn̩","kommen":"kom|men=ˈkɔ|mən","wohnen":"woh|nen=ˈvoː|nən",
 "sprechen":"spre|chen=ˈʃpʁɛ|çn̩","Name":"Na|me=ˈnaː|mə","Land":"Land=lant","Sprache":"Spra|che=ˈʃpʁaː|xə","ja":"ja=jaː","nein":"nein=naɪ̯n",
 "Herr":"Herr=hɛʁ","Frau":"Frau=fʁaʊ̯",
 "Familie":"Fa|mi|lie=fa|ˈmiː|li̯ə","Mutter":"Mut|ter=ˈmʊ|tɐ","Vater":"Va|ter=ˈfaː|tɐ","Eltern":"El|tern=ˈɛl|tɐn","Bruder":"Bru|der=ˈbʁuː|dɐ",
 "Schwester":"Schwes|ter=ˈʃvɛs|tɐ","Kind":"Kind=kɪnt","Sohn":"Sohn=zoːn","Tochter":"Toch|ter=ˈtɔx|tɐ","Großvater":"Groß|va|ter=ˈɡʁoːs|ˌfaː|tɐ",
 "Großmutter":"Groß|mut|ter=ˈɡʁoːs|ˌmʊ|tɐ","Mann":"Mann=man","verheiratet":"ver|hei|ra|tet=fɛɐ̯|ˈhaɪ̯|ʁaː|tət","Baby":"Ba|by=ˈbeː|bi",
 "Onkel":"On|kel=ˈɔŋ|kl̩","Tante":"Tan|te=ˈtan|tə",
 "Brot":"Brot=bʁoːt","Brötchen":"Bröt|chen=ˈbʁøːt|çən","Käse":"Kä|se=ˈkɛː|zə","Milch":"Milch=mɪlç","Wasser":"Was|ser=ˈva|sɐ","Kaffee":"Kaf|fee=ˈka|fe",
 "Tee":"Tee=teː","Ei":"Ei=aɪ̯","Apfel":"Ap|fel#pf=ˈap|fl̩","Kartoffel":"Kar|tof|fel=kaʁ|ˈtɔ|fl̩","Fleisch":"Fleisch=flaɪ̯ʃ","Fisch":"Fisch=fɪʃ",
 "Gemüse":"Ge|mü|se=ɡə|ˈmyː|zə","Obst":"Obst#o-long=oːpst","essen":"es|sen=ˈɛ|sn̩","trinken":"trin|ken=ˈtʁɪŋ|kn̩","Frühstück":"Früh|stück=ˈfʁyː|ʃtʏk",
 "lecker":"le|cker=ˈlɛ|kɐ",
 "Wohnung":"Woh|nung=ˈvoː|nʊŋ","Haus":"Haus=haʊ̯s","Zimmer":"Zim|mer=ˈtsɪ|mɐ","Küche":"Kü|che=ˈkʏ|çə","Bad":"Bad=baːt",
 "Schlafzimmer":"Schlaf|zim|mer=ˈʃlaːf|ˌtsɪ|mɐ","Tisch":"Tisch=tɪʃ","Stuhl":"Stuhl=ʃtuːl","Bett":"Bett=bɛt","Fenster":"Fens|ter=ˈfɛns|tɐ",
 "Tür":"Tür=tyːɐ̯","Miete":"Mie|te=ˈmiː|tə","groß":"groß=ɡʁoːs","klein":"klein=klaɪ̯n","dunkel":"dun|kel=ˈdʊŋ|kl̩","Balkon":"Bal|kon=bal|ˈkɔŋ",
 "Tag":"Tag=taːk","Woche":"Wo|che=ˈvɔ|xə","Monat":"Mo|nat=ˈmoː|nat","Jahr":"Jahr=jaːɐ̯","heute":"heu|te=ˈhɔʏ̯|tə","morgen":"mor|gen=ˈmɔʁ|ɡn̩",
 "gestern":"ges|tern=ˈɡɛs|tɐn","Uhr":"Uhr=uːɐ̯","Stunde":"Stun|de=ˈʃtʊn|də","Minute":"Mi|nu|te=mi|ˈnuː|tə","Montag":"Mon|tag=ˈmoːn|ˌtaːk",
 "Mittwoch":"Mitt|woch=ˈmɪt|ˌvɔx","Wochenende":"Wo|chen|en|de=ˈvɔ|xn̩|ˌʔɛn|də","spät":"spät=ʃpɛːt","früh":"früh=fʁyː",
 "Geburtstag":"Ge|burts|tag=ɡə|ˈbuːɐ̯ts|ˌtaːk",
 "sein":"sein=zaɪ̯n","haben":"ha|ben=ˈhaː|bn̩","machen":"ma|chen=ˈma|xn̩","gehen":"ge|hen=ˈɡeː|ən","fahren":"fah|ren=ˈfaː|ʁən",
 "lernen":"ler|nen=ˈlɛʁ|nən","arbeiten":"ar|bei|ten=ˈaʁ|baɪ̯|tn̩","sehen":"se|hen=ˈzeː|ən","lesen":"le|sen=ˈleː|zn̩","schreiben":"schrei|ben=ˈʃʁaɪ̯|bn̩",
 "verstehen":"ver|ste|hen=fɛɐ̯|ˈʃteː|ən","aufstehen":"auf|ste|hen=ˈaʊ̯f|ˌʃteː|ən","kaufen":"kau|fen=ˈkaʊ̯|fn̩","können":"kön|nen=ˈkœ|nən",
 "möchten":"möch|ten=ˈmœç|tn̩","studieren":"stu|die|ren=ʃtu|ˈdiː|ʁən",
 "Bahnhof":"Bahn|hof=ˈbaːn|hoːf","Zug":"Zug=tsuːk","Bus":"Bus=bʊs","Auto":"Au|to=ˈaʊ̯|to","Straße":"Stra|ße=ˈʃtʁaː|sə","Stadt":"Stadt=ʃtat",
 "Supermarkt":"Su|per|markt=ˈzuː|pɐ|ˌmaʁkt","Apotheke":"A|po|the|ke=a|po|ˈteː|kə","Restaurant":"Res|tau|rant=ʁɛs|to|ˈʁɑ̃ː","Bank":"Bank=baŋk",
 "links":"links=lɪŋks","rechts":"rechts=ʁɛçts","geradeaus":"ge|ra|de|aus=ɡə|ʁaː|də|ˈʔaʊ̯s","Haltestelle":"Hal|te|stel|le=ˈhal|tə|ˌʃtɛ|lə",
 "Ticket":"Ti|cket=ˈtɪ|kət","Flughafen":"Flug|ha|fen=ˈfluːk|ˌhaː|fn̩","Polizei":"Po|li|zei=po|li|ˈtsaɪ̯"
};

/* Từ mượn: [nguồn gốc, ghi chú] */
window.VOCAB_ORIGIN = {
 "Tschüss":["Spanish / French","From the farewell “adiós” / “adieu”, entered German via northern dialects."],
 "Familie":["Latin","From “familia”: keep the stress on “mi”; the ending -ie is read “i-ơ”."],
 "Baby":["Anh","Read almost like English “bê-bi”; plural just adds -s (die Babys)."],
 "Kaffee":["French (from Arabic)","Via French “café”; in Germany usually stressed on the first syllable, in Austria on the last."],
 "Kartoffel":["Italian","From “tartufolo” (truffle), which is why the stress does not fall on the first syllable."],
 "Balkon":["French","From “balcon”: stressed on the last syllable, -on read almost like “ong”."],
 "Minute":["Latin","From “minuta”: nhấn âm “nu”."],
 "Restaurant":["French","Keeps the French pronunciation: au = “ô”, -ant nasal and without a t; stressed on the last syllable."],
 "Ticket":["Anh","Read like English. The German equivalent is die Fahrkarte."],
 "Apotheke":["Greek","From “apothḗkē” (storehouse): th read as t, stressed on “te”."],
 "Polizei":["Greek / Latin","From “politeia” (city administration); the ending -ei takes the stress."],
 "Auto":["Greek + Latin","Shortened from “das Automobil” (self + moving), which is why it is das."],
 "Bus":["Latin","Shortened from “Omnibus” (“for everyone”)."],
 "Bank":["Italian","The meaning “bank” comes from Italian “banca” (the table of money changers)."],
 "studieren":["Latin","From “studere”; all -ieren verbs stress “ie” and take no ge- in the Perfekt."],
 "Supermarkt":["Latin + German","“super” (Latin: above, over) + der Markt."]
};

/* Mẹo nhớ giống riêng cho từng danh từ (ngoài các quy tắc đuôi từ tự động) */
window.GENDER_TRICK = (()=>{
 const t={},put=(ws,txt)=>ws.forEach(w=>t[w]=txt);
 put(["Vater","Bruder","Sohn","Mann","Herr","Onkel"],"Male people → <b>der</b> (der Vater, der Bruder, der Onkel…).");
 put(["Mutter","Schwester","Tochter","Frau","Tante"],"Female people → <b>die</b> (die Mutter, die Tante…). Notable exception: das Mädchen (because of the -chen ending).");
 put(["Brötchen","Mädchen"],"The ending <b>-chen</b> (meaning “small”) is always <b>das</b> – including das Mädchen (girl): the ending decides the gender, not the sex.");
 t["Großvater"]="Compounds take the gender of their <b>last part</b>: der Vater → <b>der</b> Großvater.";
 t["Großmutter"]="Compounds take the gender of their <b>last part</b>: die Mutter → <b>die</b> Großmutter.";
 t["Schlafzimmer"]="Compounds take the gender of the last part: das Zimmer → <b>das</b> Schlafzimmer.";
 t["Wochenende"]="Compounds take the gender of the last part: das Ende → <b>das</b> Wochenende (even though die Woche).";
 t["Frühstück"]="Compounds take the gender of the last part: das Stück → <b>das</b> Frühstück.";
 t["Bahnhof"]="Compounds take the gender of the last part: der Hof → <b>der</b> Bahnhof (even though die Bahn).";
 t["Supermarkt"]="Compounds take the gender of the last part: der Markt → <b>der</b> Supermarkt.";
 t["Flughafen"]="Compounds take the gender of the last part: der Hafen → <b>der</b> Flughafen.";
 t["Haltestelle"]="Compounds take the gender of the last part: die Stelle → <b>die</b> Haltestelle.";
 t["Geburtstag"]="Compounds take the gender of the last part: der Tag → <b>der</b> Geburtstag (even though die Geburt).";
 put(["Montag","Mittwoch","Tag","Monat"],"Days, weekdays, months and seasons are all <b>der</b> (der Montag, der Januar, der Sommer).");
 t["Käse"]="Exception: most nouns ending in -e are die, but <b>der</b> Käse is not.";
 t["Name"]="Exception with -e: <b>der</b> Name (same group as der Junge, der Kunde).";
 put(["Kind","Baby"],"Children and young animals are usually <b>das</b>: das Kind, das Baby.");
 t["Auto"]="<b>das</b> Auto because it is a shortened form of das Automobil.";
 put(["Bus","Zug"],"Many means of transport are <b>der</b>: der Bus, der Zug, der Wagen – but das Auto, die Bahn.");
 put(["Kaffee","Tee"],"Hot drinks are usually <b>der</b>: der Kaffee, der Tee (but die Milch, das Wasser).");
 t["Gemüse"]="Collective nouns with the prefix <b>Ge-</b> are usually <b>das</b>: das Gemüse, das Gebäck, das Geschirr.";
 t["Apfel"]="Many nouns ending in <b>-el</b> are <b>der</b>: der Apfel, der Löffel, der Onkel – exception: die Kartoffel.";
 t["Kartoffel"]="Exception to the “-el is usually der” rule: <b>die</b> Kartoffel.";
 put(["Fenster","Zimmer","Wasser"],"Endings in -er are usually der (der Lehrer), but learn these separately: <b>das</b> Fenster, <b>das</b> Zimmer, <b>das</b> Wasser.");
 t["Eltern"]="Nouns used only in the plural always take <b>die</b>: die Eltern, die Leute, die Ferien.";
 put(["Restaurant","Ticket"],"Many French/English loanwords are <b>das</b>: das Restaurant, das Hotel, das Café, das Ticket.");
 return t;
})();

/* Kho âm: t = tên âm, d = mẹo đọc, h = phần chữ cần tô trong ví dụ, ex = [từ, nghĩa] */
window.SOUND_BANK = {
 "chen":{t:"đuôi -chen [çən]",d:"Đuôi -chen nghĩa là “nhỏ, đáng yêu”: ch xì nhẹ, -en lướt. Danh từ đuôi -chen luôn là das.",h:"chen$",ex:[["Brötchen","bread roll"],["Mädchen","cô gái"],["Kätzchen","mèo con"],["Häuschen","ngôi nhà nhỏ"],["Würstchen","xúc xích nhỏ"],["Hähnchen","thịt gà"],["Märchen","truyện cổ tích"]]},
 "nasal":{t:"âm mũi [ɑ̃]",d:"Âm mũi kiểu Pháp: đọc gần “ăng” nhưng không bật rõ “ng”.",h:"an|en|on",ex:[["Restaurant","restaurant"],["Croissant","bánh sừng bò"],["Orange","orange"],["Chance","cơ hội"],["Engagement","sự cam kết"]]},
 "tsch":{t:"tsch [tʃ]",d:"Như “ch” tiếng Việt nhưng bật mạnh, môi hơi chu.",h:"tsch",ex:[["tschüss","tạm biệt"],["Deutsch","German (language)"],["Deutschland","Germany"],["Entschuldigung","sorry"],["Quatsch","vớ vẩn"],["klatschen","vỗ tay"]]},
 "oe-long":{t:"ö dài [øː]",d:"Lưỡi đặt như “ê”, môi tròn như “ô”, kéo dài.",h:"ö",ex:[["schön","beautiful"],["hören","to listen"],["böse","xấu, giận"],["Öl","dầu"],["Größe","cỡ"],["Brötchen","bread roll"],["Löwe","sư tử"]]},
 "oe-short":{t:"ö ngắn [œ]",d:"Như ö dài nhưng ngắn, miệng mở hơn.",h:"ö",ex:[["können","can, to be able to"],["möchte","to want"],["öffnen","to open"],["zwölf","twelve"],["Wörter","các từ"],["Töchter","các con gái"],["Köln","thành phố Köln"]]},
 "ue-long":{t:"ü dài [yː]",d:"Lưỡi đọc “i”, môi chu tròn như “u”, kéo dài.",h:"ü",ex:[["müde","mệt"],["Tür","cửa"],["grün","green"],["über","trên, về"],["früh","early"],["Bücher","những quyển sách"],["Gemüse","rau"]]},
 "ue-short":{t:"ü ngắn [ʏ]",d:"Như ü dài nhưng ngắn và lỏng hơn.",h:"ü",ex:[["fünf","five"],["Küche","bếp"],["Glück","may mắn"],["Brücke","cây cầu"],["Stück","miếng"],["müssen","must, to have to"],["dünn","mỏng"]]},
 "ch-front":{t:"ch xì [ç]",d:"Sau i, e, ä, ö, ü, ei, eu, l, n, r: lưỡi gần vòm miệng, thổi hơi xì như mèo phì. Không đọc “k” hay “kh”.",h:"ch",ex:[["ich","I"],["nicht","not"],["Milch","milk"],["sprechen","to speak, to say"],["Licht","ánh sáng"],["rechts","right"],["Küche","bếp"]]},
 "ch-back":{t:"ch khàn [x]",d:"Sau a, o, u, au: khàn ở cổ họng, gần như “kh” tiếng Việt.",h:"ch",ex:[["acht","eight"],["Buch","sách"],["Nacht","đêm"],["Woche","week"],["kochen","to cook"],["Kuchen","cake"],["machen","to do, to make"]]},
 "st-sp":{t:"st-/sp- đầu âm tiết [ʃt]/[ʃp]",d:"Đứng đầu từ (hoặc đầu một phần của từ ghép): st đọc “scht”, sp đọc “schp”.",h:"s[tp]",ex:[["Straße","con đường"],["Stadt","city"],["Stuhl","chair"],["sprechen","to speak, to say"],["spät","late"],["Sport","sport"],["Stunde","tiếng đồng hồ"]]},
 "sch":{t:"sch [ʃ]",d:"Như “s” uốn lưỡi, môi chu ra trước.",h:"sch",ex:[["schön","beautiful"],["Tisch","table"],["Fisch","fish"],["Schule","school"],["Tasche","cái túi"],["schreiben","to write"],["Fleisch","meat"]]},
 "er-prefix":{t:"ver-/er- [fɛɐ̯]/[ɛɐ̯]",d:"Tiền tố không bao giờ nhận trọng âm; r gần như thành “a” nhẹ; v đọc “ph”.",h:"^v?er",ex:[["verstehen","to understand"],["verkaufen","to sell"],["vergessen","to forget"],["erklären","to explain"],["erzählen","kể"],["verheiratet","married"]]},
 "s-voiced":{t:"s trước nguyên âm [z]",d:"s đứng trước nguyên âm đọc rung (như “d” nhẹ/“z”): Sohn đọc “zôn”.",h:"s(?=[aeiouäöü])",ex:[["Sohn","con trai"],["sehen","nhìn"],["sieben","seven"],["Sonne","sun"],["lesen","to read"],["Käse","cheese"],["Saft","juice"]]},
 "v-f":{t:"v đọc [f]",d:"Trong từ gốc Đức, v đọc như “ph”.",h:"v",ex:[["Vater","father"],["vier","four"],["viel","nhiều"],["Vogel","con chim"],["von","từ, của"],["voll","đầy"]]},
 "w-v":{t:"w đọc [v]",d:"w tiếng Đức đọc như “v” tiếng Việt.",h:"w",ex:[["Wasser","water"],["Wein","wine"],["wohnen","to live"],["Woche","week"],["wir","chúng tôi"],["was","what"],["wie","how"]]},
 "z":{t:"z / tz [ts]",d:"Đọc “ts” liền một hơi.",h:"tz|z",ex:[["zehn","ten"],["Zeit","time"],["Zimmer","room"],["Zug","train"],["zwei","two"],["Katze","cat"],["jetzt","now"]]},
 "ss":{t:"ß [s]",d:"ß = “s” mạnh, không rung; chỉ đứng sau nguyên âm dài hoặc nguyên âm đôi.",h:"ß",ex:[["Straße","con đường"],["groß","to"],["heißen","to be called"],["Fuß","foot"],["weiß","màu trắng"],["Größe","cỡ"],["süß","ngọt"]]},
 "th":{t:"th đọc [t]",d:"th trong tiếng Đức đọc như “t”, không phải “th” tiếng Anh.",h:"th",ex:[["Apotheke","pharmacy"],["Theater","theatre"],["Thema","chủ đề"],["Mathe","môn toán"],["Bibliothek","library"]]},
 "pf":{t:"pf [pf]",d:"Bật “p” rồi nối ngay sang “ph” trong một hơi.",h:"pf",ex:[["Apfel","apple"],["Pferd","con ngựa"],["Kopf","head"],["Pfeffer","hạt tiêu"],["Topf","cái nồi"],["Pflanze","cây trồng"]]},
 "j":{t:"j [j]",d:"j đọc như “d” mềm/“y” (gần “gi” miền Nam), không phải “j” tiếng Anh.",h:"^j",ex:[["ja","vâng"],["Jahr","five"],["jung","young"],["jetzt","now"],["Juli","July"],["Junge","cậu bé"]]},
 "g-hard":{t:"g luôn cứng [ɡ]",d:"g trước e, i vẫn đọc “g” cứng, không thành “gi”.",h:"^g",ex:[["gehen","đi"],["gestern","yesterday"],["geben","cho"],["Geld","money"],["gern","to like"],["Gemüse","rau"],["Gitarre","đàn ghi-ta"]]},
 "devoice":{t:"b/d/g cuối → [p]/[t]/[k]",d:"Ở cuối từ hoặc cuối âm tiết, b/d/g đọc thành p/t/k (không rung).",h:"[bdg]$",ex:[["Tag","day"],["Kind","đứa trẻ"],["Land","country"],["Zug","train"],["Bad","bathroom"],["gelb","màu vàng"],["Hund","dog"]]},
 "glottal":{t:"ngắt hơi [ʔ]",d:"Trước nguyên âm đầu một phần từ: ngắt nhẹ hơi rồi mới đọc, không nối âm như tiếng Anh.",h:"",ex:[["Wochenende","weekend"],["geradeaus","straight ahead"],["beantworten","to answer"],["Abendessen","dinner"],["erinnern","nhớ lại"]]},
 "ie-schwa":{t:"-ie cuối [i̯ə]",d:"Trong từ gốc Latin, -ie cuối đọc lướt “i-ơ”, không kéo dài “i”.",h:"ie(?=n?$)",ex:[["Familie","family"],["Ferien","kỳ nghỉ"],["Linie","tuyến, đường kẻ"],["Lilie","hoa loa kèn"],["Italien","nước Ý"]]},
 "r-uvular":{t:"r họng [ʁ]",d:"Rung nhẹ ở cuống họng (như súc miệng), không rung đầu lưỡi.",h:"r",ex:[["rot","màu đỏ"],["Brot","bánh mì"],["Frau","phụ nữ"],["drei","three"],["richtig","right, correct"],["grün","green"],["Reis","gạo"]]},
 "r-vocalic":{t:"r sau nguyên âm dài [ɐ̯]",d:"r sau nguyên âm dài gần như thành “a” nhẹ: Bier đọc “bi-a”.",h:"h?r$",ex:[["Bier","beer"],["Tür","cửa"],["Uhr","đồng hồ"],["Jahr","five"],["hier","here"],["vier","four"],["mehr","nhiều hơn"]]},
 "er-end":{t:"-er cuối [ɐ]",d:"-er cuối từ đọc như “a” nhẹ, không cuốn r.",h:"er(?=n?$)",ex:[["Vater","father"],["Mutter","mother"],["Wasser","water"],["Fenster","window"],["Zimmer","room"],["aber","but"],["Lehrer","giáo viên"]]},
 "r-coda":{t:"r sau nguyên âm ngắn",d:"r đứng sau nguyên âm ngắn đọc rất nhẹ ở họng, có khi gần như mất.",h:"r",ex:[["Herr","grandfather"],["morgen","tomorrow"],["lernen","to learn"],["Garten","garden"],["Karte","thẻ, vé"],["Wort","word"],["arbeiten","to work"]]},
 "ei":{t:"ei [aɪ̯]",d:"ei luôn đọc “ai” (ngược với tiếng Anh).",h:"ei",ex:[["Wein","wine"],["nein","not"],["klein","small"],["Zeit","time"],["heißen","to be called"],["drei","three"],["arbeiten","to work"]]},
 "eu":{t:"eu / äu [ɔʏ̯]",d:"eu và äu đều đọc “oi”.",h:"eu|äu",ex:[["heute","today"],["Deutsch","German (language)"],["neu","new"],["Freund","người bạn"],["Häuser","những ngôi nhà"],["teuer","expensive"],["Leute","mọi người"]]},
 "au":{t:"au [aʊ̯]",d:"au đọc “ao”.",h:"au",ex:[["Haus","house"],["Frau","phụ nữ"],["auf","trên"],["kaufen","mua"],["Auto","car"],["Baum","cái cây"],["laut","to tiếng"]]},
 "ng":{t:"ng / nk [ŋ]",d:"ng là một âm “ng” (không bật g); nk = “ng” + “k”.",h:"ng|nk",ex:[["danke","thank you"],["lang","long"],["jung","young"],["Wohnung","flat"],["trinken","to drink"],["links","left"],["Bank","bank"]]},
 "ae-long":{t:"ä dài [ɛː]",d:"ä dài đọc gần “e” mở, kéo dài.",h:"ä",ex:[["Mädchen","cô gái"],["Käse","cheese"],["spät","late"],["erklären","to explain"],["Zähne","răng"],["Bär","con gấu"],["Väter","những người bố"]]},
 "h-silent":{t:"h câm sau nguyên âm",d:"h đứng sau nguyên âm thì câm, chỉ báo nguyên âm đó đọc dài.",h:"[aeiouäöü]h",ex:[["Sohn","con trai"],["wohnen","to live"],["Uhr","đồng hồ"],["Stuhl","chair"],["früh","early"],["Jahr","five"],["zehn","ten"]]},
 "a-long":{t:"a dài [aː]",d:"a kéo dài (thường khi sau nó chỉ có 1 phụ âm, hoặc viết aa/ah).",h:"aa|ah|a",ex:[["Vater","father"],["Name","name"],["Tag","day"],["fahren","đi (bằng xe)"],["haben","to have"],["Abend","evening"],["Bahn","tàu, đường ray"]]},
 "a-short":{t:"a ngắn [a]",d:"a ngắn, gọn (thường khi sau nó có 2 phụ âm).",h:"a",ex:[["acht","eight"],["Mann","đàn ông"],["Wasser","water"],["Land","country"],["Stadt","city"],["alt","già, cũ"],["Apfel","apple"]]},
 "e-long":{t:"e dài [eː]",d:"“ê” dài, căng – không biến thành “ây”.",h:"ee|eh|e",ex:[["zehn","ten"],["Tee","tea"],["gehen","đi"],["sehen","nhìn"],["lesen","to read"],["See","lake"],["Weg","con đường"]]},
 "e-short":{t:"e / ä ngắn [ɛ]",d:"“e” ngắn, miệng mở hơn “ê”.",h:"e|ä",ex:[["Bett","bed"],["essen","to eat"],["Fenster","window"],["Mensch","human being"],["Herr","grandfather"],["Geld","money"],["Hände","đôi tay"]]},
 "i-long":{t:"i dài [iː] (ie, ih, i)",d:"“i” dài, căng, miệng hơi cười. ie luôn là i dài.",h:"ie|ih|i",ex:[["Bier","beer"],["Miete","rent"],["vier","four"],["sieben","seven"],["Liebe","tình yêu"],["hier","here"],["Kino","cinema"]]},
 "i-short":{t:"i ngắn [ɪ]",d:"“i” ngắn, lỏng hơn, hơi ngả về “ê”.",h:"i",ex:[["ich","I"],["Milch","milk"],["Fisch","fish"],["Tisch","table"],["Kind","đứa trẻ"],["bitte","làm ơn"],["Zimmer","room"]]},
 "o-long":{t:"o dài [oː]",d:"“ô” dài, môi tròn chặt.",h:"oo|oh|o",ex:[["rot","màu đỏ"],["Brot","bánh mì"],["Sohn","con trai"],["wohnen","to live"],["groß","to"],["Montag","Monday"],["Zoo","sở thú"]]},
 "o-short":{t:"o ngắn [ɔ]",d:"“o” ngắn, miệng mở.",h:"o",ex:[["kommen","đến"],["Woche","week"],["Tochter","daughter"],["morgen","tomorrow"],["Sonne","sun"],["oft","thường"],["Post","post office"]]},
 "u-long":{t:"u dài [uː]",d:"“u” dài, môi chu.",h:"uh|u",ex:[["Kuchen","cake"],["Bruder","anh/em trai"],["Stuhl","chair"],["Zug","train"],["Uhr","đồng hồ"],["gut","tốt"],["Buch","sách"]]},
 "u-short":{t:"u ngắn [ʊ]",d:"“u” ngắn, lỏng hơn.",h:"u",ex:[["Mutter","mother"],["Bus","bus"],["Stunde","tiếng đồng hồ"],["und","and"],["Hund","dog"],["dunkel","dark"],["Butter","butter"]]},
 "en":{t:"-en cuối [ən] / [n̩]",d:"-en cuối đọc lướt “(ơ)n”, nhiều khi gần như chỉ còn “n”.",h:"en$",ex:[["Kuchen","cake"],["essen","to eat"],["trinken","to drink"],["kaufen","mua"],["haben","to have"],["Garten","garden"],["morgen","tomorrow"]]},
 "el":{t:"-el cuối [l̩]",d:"-el cuối đọc lướt, gần như chỉ còn “l”.",h:"el$",ex:[["Apfel","apple"],["Onkel","chú, bác"],["dunkel","dark"],["Kartoffel","potato"],["Vogel","con chim"],["Löffel","spoon"],["Mantel","coat, jacket"]]},
 "schwa":{t:"e không nhấn [ə]",d:"e ở âm tiết không nhấn đọc “ơ” rất nhẹ – không bỏ đi, cũng không đọc “ê”.",h:"e$",ex:[["bitte","làm ơn"],["danke","thank you"],["Küche","bếp"],["müde","mệt"],["heute","today"],["Tante","aunt"],["Name","name"]]}
};
