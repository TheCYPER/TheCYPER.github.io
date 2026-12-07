// English mirror of content.mjs. Tree nodes are listed in depth-first order.
export const TREE_EN = [
  {
    root: "Turkic", note: "About 200 million speakers today, from the Balkans to north-east Siberia.",
    nodes: [
      ["Old Turkic", "Language of the 8th-century Orkhon inscriptions, also used by the Uyghur khaganate"],
      ["Oghur branch", "Also called Bulgar Turkic; the first branch to split off"],
      ["Bulgars; Khazars (most scholars think)", ""],
      ["Chuvash", "Middle Volga, Russia; the branch's only living language"],
      ["Oghuz branch", "South-western"],
      ["Oghuz, Seljuks, Ottomans; Pechenegs (possibly)", ""],
      ["Turkish · Azerbaijani · Turkmen · Gagauz", ""],
      ["Salar", "Xunhua, Qinghai; arrived from Central Asia in Yuan–Ming times"],
      ["Kipchak branch", "North-western"],
      ["Kipchaks / Cumans; common language of the Golden Horde", ""],
      ["Kazakh · Kyrgyz · Nogai · Karakalpak", ""],
      ["Tatar (Kazan) · Bashkir · Crimean Tatar · Karachay-Balkar", ""],
      ["Karluk branch", "South-eastern"],
      ["Karluks, Karakhanids, Chagatai (literary language of the Timurid age)", ""],
      ["Uzbek · modern Uyghur", ""],
      ["Siberian branch", "North-eastern"],
      ["Old Uyghur, Yenisei Kyrgyz (close to Old Turkic)", ""],
      ["Yakut (Sakha) · Tuvan · Altai · Khakas · Western Yugur", ""]
    ]
  },
  {
    root: "Mongolic", note: "Six to seven million speakers, mainly in Mongolia, northern China and Russia.",
    nodes: [
      ["Para-Mongolic", "Related to Mongolian but split off earlier; all extinct"],
      ["Xianbei (probably) · Tuoba · Tuyuhun (possibly)", ""],
      ["Khitan", "Left two scripts, still only partly deciphered"],
      ["Middle Mongol", "13th–16th c.; the Secret History, 'Phags-pa texts"],
      ["Khalkha · Inner Mongolian dialects · Buryat", "Eastern"],
      ["Oirat · Kalmyk", "Western; the Kalmyks moved to the lower Volga in the 17th c."],
      ["Daur", "Some scholars see Khitan traces in it"],
      ["Dongxiang · Bonan · Monguor", "Gansu and Qinghai, largely descended from Yuan garrisons"],
      ["Moghol", "Afghanistan, from Mongol garrisons; almost extinct"]
    ]
  },
  {
    root: "Tungusic", note: "Few speakers; most languages are endangered.",
    nodes: [
      ["Sushen · Yilou · Wuji · Mohe", "Ancient north-eastern peoples in Chinese sources; no direct record of their speech, usually assumed Tungusic"],
      ["Southern branch", ""],
      ["Jurchen", "Written in the Jurchen script created under the Jin"],
      ["Manchu", "Official language of the Qing; very few native speakers today"],
      ["Xibe", "Qapqal, Xinjiang; still spoken by descendants of garrison troops sent west in 1764"],
      ["Hezhen · Nanai", ""],
      ["Northern branch", ""],
      ["Evenki · Oroqen · Even", "From the Greater Khingan in China to Siberia"]
    ]
  },
  {
    root: "Unknown / other", note: "These peoples left only scattered names, titles or a sentence or two; their languages can only be guessed.",
    nodes: [
      ["Xiongnu", "Proposals: Yeniseian, early Turkic, Mongolic, or a multilingual confederation"],
      ["Huns (Europe)", "Only personal names survive; many can be read as Turkic, but the evidence is thin"],
      ["Jie", "The Jin History records one Jie sentence; some scholars read it as Yeniseian"],
      ["Rouran · Avars", "The Rouran may have spoken a Mongolic language; the Avars are unknown"],
      ["Yeniseian family", "Today only Ket survives in Siberia, with fewer than a hundred speakers"],
      ["Di · Qiang → Tanguts", "Sino-Tibetan; the Tanguts founded Xi Xia, and Tangut is a Tibeto-Burman language"]
    ]
  }
];

export const TIMELINE_EN = [
  ["Xiongnu", "Northern Xiongnu go west"], ["Southern Xiongnu · Han-Zhao", ""], ["Xianbei (incl. Northern Wei, Zhou)", ""], ["Sixteen Kingdoms", ""],
  ["Huns in Europe", ""], ["Rouran", ""], ["Avar Khaganate", ""], ["Türk Khaganate", ""], ["Uyghur Khaganate", ""], ["Khazar Khaganate", ""],
  ["Pechenegs", ""], ["Liao (Khitan)", ""], ["Qara Khitai", ""], ["Xi Xia (Tangut)", ""], ["Seljuks", ""], ["Jin (Jurchen)", ""],
  ["Cumans / Kipchaks", ""], ["Mongol Empire · Yuan", ""], ["Golden Horde", "Mongol rulers, Kipchak subjects"], ["Ottoman Empire", ""],
  ["Kazan / Crimean Khanates", ""], ["Qing (Manchu)", ""]
];

export const PEOPLE_EN = {
  "p-xiongnu": {
    name: "Xiongnu", era: "3rd c. BC – 1st c. AD (Southern Xiongnu to the 4th c.)", region: "Mongolian plateau, Ordos",
    body: [
      "The first steppe empire to unite the Mongolian plateau. Its royal clan was the Luandi and its ruler bore the title chanyu. Under Modu it destroyed the Donghu, drove out the Yuezhi, controlled the land from Liaodong to the Tian Shan and forced the Han to pay tribute and send brides.",
      "The Xiongnu were not a single people but a confederation led by the royal clan and a few noble clans, ruling many conquered tribes. Their language left no texts, only a few words such as chengli ('heaven') and gutu ('son'), so its family is still unknown.",
      "After Emperor Wu's counter-offensive the Xiongnu weakened and split. The Southern Xiongnu settled inside the frontier and became the 'Xiongnu' of the Five Hu; the Northern Xiongnu went west and vanished from the record, which raises the question of their link to the European Huns."
    ]
  },
  "p-hun": {
    name: "Huns", era: "c. 370–469", region: "Volga to Pannonia",
    body: [
      "A horse people who suddenly appeared north of the Black Sea in the late 4th century. They crushed the Alans and Ostrogoths and sent the Visigoths flooding into Roman territory, the first link in the chain that brought down the Western Roman Empire.",
      "In the first half of the 5th century, ruled from Pannonia by Attila and his brother, the Huns forced the Eastern Romans to pay large amounts of gold. In 451 Attila invaded Gaul and withdrew after the battle of the Catalaunian Plains; he died in 453 and his sons' quarrels broke the empire apart.",
      "The 18th-century French scholar de Guignes first argued that the Huns were the westward-moving Northern Xiongnu. Recent ancient DNA from Hun-period graves in Hungary shows that some elite individuals did have ancestry from Xiongnu-era Mongolia, but the Huns as a whole were a mixed population of many origins."
    ]
  },
  "p-xianbei": {
    name: "Xianbei", era: "1st–6th c.", region: "Greater Khingan, Mongolian plateau, North China",
    body: [
      "Descendants of the Donghu. When the Xiongnu declined the Xianbei took over the Mongolian plateau and absorbed many of the Xiongnu left behind. In the 2nd century Tanshihuai built a short-lived confederation.",
      "The Xianbei had many branches. The Murong founded the Yan states and their offshoot, the Tuyuhun, moved to Qinghai; the Tuoba founded the Northern Wei, which ruled North China for nearly 150 years; the Yuwen founded the Northern Zhou.",
      "Emperor Xiaowen of the Northern Wei moved the capital to Luoyang and pushed sinicisation; Xianbei aristocrats intermarried with Chinese gentry and became part of the Sui and Tang elite. Both imperial houses had Xianbei ancestry. Most scholars place the Xianbei language in the Mongolic family, and the Khitans are thought to descend from the Yuwen Xianbei."
    ]
  },
  "p-wuhu": {
    name: "The Five Hu (Jie, Di, Qiang)", era: "304–439", region: "North China",
    body: [
      "'Five Hu' is the later label for the five groups that set up states in the north at the end of the Western Jin: Xiongnu, Xianbei, Jie, Di and Qiang. It is a Chinese classification, not their own name for themselves, and not a linguistic grouping.",
      "The Jie were said to be a branch of the Xiongnu, with high noses and deep-set eyes; Shi Le founded the Later Zhao. A single Jie sentence recorded in the Jin History has been read as Yeniseian. The Di lived in southern Gansu and northern Sichuan as farmers and herders; Fu Jian's Former Qin briefly united the north before collapsing after the Fei River in 383. The Qiang of the Gansu–Qinghai borderland founded the Later Qin.",
      "The Di and Qiang are generally thought to have spoken Sino-Tibetan languages, very different from the northern steppe peoples. One Qiang branch, the Tanguts, later founded Xi Xia in the 11th century."
    ]
  },
  "p-rouran": {
    name: "Rouran", era: "late 4th c. – 555", region: "Mongolian plateau",
    body: [
      "The khaganate that ruled the Mongolian plateau after the Xianbei; the Northern Wei called them 'Ruanruan', 'wriggling worms'. In 402 their leader Shelun took the title khagan, later used by the Turks, Uyghurs and Mongols.",
      "The Rouran were long at war with the Northern Wei, which built six frontier garrisons against them; mutinies in those garrisons later split the Wei. In 552 the Turks, who had been working iron for the Rouran, revolted and destroyed them. Their language may have been Mongolic."
    ]
  },
  "p-avar": {
    name: "Pannonian Avars", era: "567–c. 800", region: "Pannonian plain",
    body: [
      "They appeared in the North Caucasus in 558 and took Pannonia in 567, ruling Slavs and Gepids there; they were one of Byzantium's chief threats in the Balkans. The Byzantine army probably learned the stirrup from them.",
      "In 626 they besieged Constantinople with the Persians and failed before its walls and fleet. After Charlemagne's campaigns at the end of the 8th century they disappeared. The Turks called them fugitive Rouran, and a 2022 ancient DNA study traced their elite to north-eastern Mongolia."
    ]
  },
  "p-turk": {
    name: "Göktürks", era: "552–744", region: "Altai to the Caspian",
    body: [
      "The first state named Türk, ruled by the Ashina clan. They called themselves Kök Türk, 'Blue Turks', blue standing for heaven and the east. At their height they ruled from the Greater Khingan to the Caspian, one of the largest empires of the age.",
      "Their expansion made Turkic the main language of the Eurasian steppe; afterwards many steppe peoples, whatever their origins, gradually became Turkic. They were also the first steppe people to leave inscriptions in their own script.",
      "Their ties with Byzantium were close: from 568 the two exchanged embassies and allied against Sasanian Persia, and in the 620s Western Turkic troops joined Heraclius's war against Persia in the Caucasus."
    ]
  },
  "p-uyghur": {
    name: "Uyghurs", era: "744–840 (Qocho kingdom to 1209)", region: "Orkhon valley, Turfan, Hexi",
    body: [
      "One of the Tiele tribes, the Uyghurs overthrew the Turks in 744 and set up their khaganate in the Orkhon valley. They were close to the Tang, sending troops twice during the An Lushan rebellion to retake Chang'an and Luoyang and receiving huge amounts of silk in return. From 762 Manichaeism was their state religion.",
      "In 840 the Yenisei Kyrgyz destroyed their capital. The Uyghurs moved west and founded kingdoms at Turfan (Qocho) and in the Hexi Corridor. Their cultural influence was large: the Mongol and Manchu scripts both derive from the Uyghur alphabet.",
      "Today's Uyghurs have historical links to the medieval Uyghurs, but modern Uyghur belongs to the Karluk branch and does not descend directly from Old Uyghur; the name 'Uyghur' was revived for the modern people in the 20th century."
    ]
  },
  "p-bulgar": {
    name: "Bulgars · Khazars", era: "7th–10th c.", region: "Black Sea and Volga steppe",
    body: [
      "The Bulgars spoke an Oghur Turkic language. In the 7th century they founded Great Bulgaria north of the Black Sea; when it broke up, one group went south of the Danube and founded the state that became Bulgaria, gradually becoming Slavic but keeping the name, while another went north and founded Volga Bulgaria, which adopted Islam in 922.",
      "The Khazars controlled the lower Volga and the North Caucasus from the 7th to the 10th century and were Byzantium's key ally against the Arabs; the two royal houses intermarried several times. The Khazar elite converted to Judaism, unique among steppe peoples. Kievan Rus' destroyed them in the 960s."
    ]
  },
  "p-pecheneg": {
    name: "Pechenegs", era: "9th–11th c.", region: "Dnieper to Danube",
    body: [
      "Pushed out from east of the Volga by the Oghuz and Khazars in the late 9th century, the Pechenegs moved to the Black Sea steppe. Emperor Constantine VII told his son in his manual of government to keep the Pechenegs friendly with gifts and use them against the Rus', Magyars and Bulgars.",
      "In the 11th century they turned on Byzantium and raided the Balkans. In 1091 Alexios I and his Cuman allies nearly annihilated them at Levounion; John II destroyed the rest in 1122, and the survivors joined the Byzantine army or settled in Hungary."
    ]
  },
  "p-oghuz": {
    name: "Oghuz · Seljuks · Ottomans", era: "10th–20th c.", region: "Central Asia, Iran, Anatolia",
    body: [
      "The Oghuz were a group of tribes that moved west after the Türk Khaganate fell apart; tradition counts twenty-four of them, and the Ottoman house claimed descent from the Kayı. Muslim Oghuz were often called Turkmen.",
      "The Seljuk family led Oghuz tribesmen into Iran and took control of Baghdad in 1055. After Manzikert in 1071 Turkish tribes poured into Byzantine Anatolia and founded the Sultanate of Rum. Over the next two or three centuries Anatolia gradually became Turkish and Muslim.",
      "At the end of the 13th century the Ottomans rose on the Byzantine frontier; they took Constantinople in 1453 and their empire lasted until 1922. Turkish, Azerbaijani and Turkmen all descend from the Oghuz branch."
    ]
  },
  "p-cuman": {
    name: "Cumans · Kipchaks", era: "11th–13th c.", region: "Kipchak steppe",
    body: [
      "One people, three names: Kipchaks in the east, Cumans in Byzantine and Latin sources, Polovtsy to the Rus'. They never formed a single state, only many independent tribal unions.",
      "Their relations with their neighbours were tangled: they raided Rus' and Byzantium but also married into their ruling families and fought as their allies. They helped Byzantium destroy the Pechenegs, helped the Bulgarians win back their independence and supplied Georgia with a standing army. The Codex Cumanicus, compiled by Italian merchants and missionaries around 1300, preserves their language.",
      "After the Mongol conquest the Cumans scattered: some to Hungary; most stayed and became subjects of the Golden Horde, making Kipchak the Horde's common language; many were sold to Egypt as mamluks and founded the Mamluk Sultanate. Kazakh, Kazan Tatar, Crimean Tatar and other modern languages belong to the Kipchak branch."
    ]
  },
  "p-tatar": {
    name: "Tatars", era: "8th c. to today (meaning changed several times)", region: "Eastern Mongolia → Volga, Crimea",
    body: [
      "No name shifted meaning more. First layer: in 8th-century Turkic inscriptions 'Tatar' means tribes of the eastern Mongolian plateau; the 12th-century Tatar tribe was the strongest of them, spoke a Mongolic language and was destroyed by Chinggis Khan in 1202.",
      "Second layer: once the Mongols rose, the Song Chinese called all the steppe peoples Tatars ('Black Tatars' for the Mongols proper, 'White Tatars' for the Önggüt and others), and Europeans called the Mongols Tatars, blending the word with Tartarus, the underworld of Greek myth, to make 'Tartars'. Russian historians call the period of Mongol overlordship (c. 1240–1480) the 'Tatar yoke'.",
      "Third layer: the Ming called the eastern Mongols who had retreated to the steppe 'Tatars', as opposed to the western Oirats. Fourth layer: most subjects of the Golden Horde were Kipchak-speaking Turks, and they inherited the name; they became today's Volga (Kazan) Tatars and Crimean Tatars, both Turkic-speaking."
    ]
  },
  "p-mongol": {
    name: "Mongols", era: "12th c. to today", region: "Mongolian plateau → across Eurasia",
    body: [
      "The 'Mengwu Shiwei' of Tang sources is the earliest record of the name Mongol, one of the Shiwei tribes. In the 12th century the Mongolian plateau was divided among many tribes, including Mongols, Tatars, Keraits, Naimans and Merkits; the Keraits and Naimans may have spoken Turkic.",
      "In 1206 Temüjin united them and founded the Great Mongol State. He broke up the old tribes and reorganised people and army into units of ten, a hundred and a thousand, one reason for the empire's rapid expansion. The Mongols went on to destroy Xi Xia, the Jin, Khwarazm, the Abbasid Caliphate and the Southern Song, leaving the Yuan and three western khanates: the Golden Horde, Chagatai and the Ilkhanate.",
      "The Mongol rulers of the western khanates were few in number, and within a few generations most spoke the local Turkic and had become Muslim. Timur and Babur, founder of the Mughal Empire, were both Turkicised descendants of Mongols."
    ]
  },
  "p-khitan": {
    name: "Khitans", era: "4th–13th c.", region: "Xar Moron → North China, Central Asia",
    body: [
      "Descended from the remnants of the Yuwen Xianbei, the Khitans spoke a Para-Mongolic language, related to Mongolian but distinct. They had their own large and small scripts, still only partly read.",
      "In 916 Abaoji proclaimed himself emperor and founded the Liao. Controlling the Sixteen Prefectures, the Liao ruled both nomads and Chinese farmers and invented a dual administration to do so; the Jin, Yuan and Qing all borrowed from it.",
      "After the Liao fell, Yelü Dashi founded the Qara Khitai in Central Asia, which ruled Turkic Muslims for nearly a century. Liao fame in Central Asia and the West was such that Russian still calls China Kitai. Some scholars think the Daur are Khitan descendants."
    ]
  },
  "p-jurchen": {
    name: "Jurchens · Manchus", era: "10th c. to today", region: "Manchuria",
    body: [
      "Speakers of a Tungusic language, descended from the Mohe and, earlier, the peoples Chinese sources call Sushen, Yilou and Wuji. They lived by hunting, fishing and farming rather than pastoral nomadism, which sets them apart from the Xiongnu, Turks and Mongols.",
      "In 1115 Aguda of the Wanyan clan founded the Jin. Within ten years it destroyed the Liao and two years later the Northern Song, then faced the Southern Song across the Huai. The Jin organised the Jurchens in meng'an-mouke units and created a Jurchen script. The Mongols and Southern Song destroyed the Jin together in 1234.",
      "The Jurchens who stayed in Manchuria were divided into three groups under the Ming. Nurhaci united them, organised them into the Eight Banners and founded the Later Jin in 1616; Hong Taiji renamed the people Manchu in 1635 and the state Qing in 1636. Today's Manchus are their descendants, and the Xibe of Xinjiang still speak a language very close to Manchu."
    ]
  },
  "p-tangut": {
    name: "Tanguts · Xi Xia", era: "7th–13th c.", region: "Qinghai, Ningxia, Hexi",
    body: [
      "A branch of the Qiang, originally in south-eastern Qinghai, who moved to northern Shaanxi and Ningxia under the Tang. In 1038 Li Yuanhao declared himself emperor of the Great Xia, known as Xi Xia, which stood alongside the Song and the Liao (later the Jin).",
      "The Tanguts created an intricate script that has now largely been deciphered. Tangut is a Tibeto-Burman language, unrelated to Turkic or Mongolian. The Mongols destroyed Xi Xia in 1227; Chinggis Khan died during that campaign."
    ]
  }
};

export const CAT_EN = { "族称": "Peoples", "称号": "Titles", "制度": "Institutions", "语言": "Language & script", "地名": "Places", "事件": "Events" };
export const GLOSS_EN = [
  ["Hu", "From the Han period mainly the Xiongnu, later any people to the north or west, including Central Asian merchants. This was the true catch-all term."],
  ["Rong, Di, Yi, Man", "Pre-Qin terms for the non-Chinese peoples of the west, north, east and south. The northern peoples as a whole were the 'Northern Di'."],
  ["Donghu", "The confederation east of the Xiongnu, destroyed by Modu; its survivors became the Wuhuan and the Xianbei."],
  ["Five Hu", "Xiongnu, Xianbei, Jie, Di and Qiang: a label for the peoples who ruled the north after the Western Jin, lumping together speakers of unrelated languages."],
  ["Sixteen Kingdoms", "The 20-odd states of North China between 304 and 439; the name comes from a history written by Cui Hong that covered sixteen of them."],
  ["Tujue / Tuerqi / Turkic", "Chinese separates three ideas: Tujue for the 6th–8th-century khaganate and its people, the Turkic language family, and Tuerqi for the modern country of Türkiye. English uses Turk / Turkic for all of them."],
  ["Kök Türk", "'Blue Turks', the Turks' own name in their inscriptions. Blue stands for heaven and for the east."],
  ["Kipchak / Cuman / Polovtsy", "Three names for one people: Kipchak in Turkic and Persian, Cuman in Latin and Byzantine sources, Polovtsy in Rus' chronicles."],
  ["Tatar / Tartar", "First a tribe of eastern Mongolia, then a general name for the Mongols, finally the name of the Turkic-speaking peoples of the Volga and Crimea."],
  ["White and Black Tatars", "A Song Chinese classification: the Black Tatars were the Mongols proper, the White Tatars mainly the Turkic-speaking Önggüt of the Yin Mountains."],
  ["Cathay / Kitai", "From 'Khitan'. After the Qara Khitai ruled Central Asia, their neighbours used the name for China; Russian still does, and English 'Cathay' comes from it."],
  ["Chanyu", "Title of the Xiongnu ruler, in full chengli gutu chanyu, roughly 'son of heaven, vast ruler'."],
  ["Yanzhi", "Title of the chanyu's chief wife and consorts."],
  ["Khagan / khan", "The khagan was the supreme ruler of the steppe, a title first used by the Xianbei and Rouran; a khan was a lesser chief. After Chinggis 'khan' became the general word for a sovereign."],
  ["Tegin, yabghu, shad", "Turkic royal and princely titles. A tegin was a prince of the blood (Kül Tegin means Prince Kül); yabghu and shad were viceroys over a region."],
  ["Sultan", "Arabic for 'power, authority'. Granted by the caliph to Tughril the Seljuk in 1055, it became the title of Muslim secular rulers."],
  ["Khaganate / khanate", "A steppe state ruled by a khagan or khan; in English the great empires are often called khaganates and the smaller states khanates."],
  ["Ordu → horde", "The ruler's tent palace. English 'horde' comes from it, which is why the Mongol khanate on the Volga is the Golden Horde."],
  ["Ulus", "Mongolian for 'people, domain'. The Golden Horde was formally the Ulus of Jochi, the realm of Chinggis's eldest son."],
  ["Kurultai", "The Mongol assembly that chose the Great Khan and decided wars. Chinggis was proclaimed at one in 1206."],
  ["Decimal organisation", "Chinggis reorganised the steppe into units of ten, a hundred, a thousand and ten thousand households, breaking old tribal lines; the units were both military and administrative."],
  ["Keshig", "The Great Khan's guard, drawn from the sons of the nobility; also a training ground for officials."],
  ["Dual administration", "The Liao system: a Northern branch ran the nomads by Khitan custom, a Southern branch ran Chinese prefectures on the Tang model."],
  ["Meng'an-mouke", "The Jin organisation of the Jurchens: a mouke of about 300 households, ten mouke to a meng'an, farming in peace and fighting in war."],
  ["Eight Banners", "Nurhaci grouped companies of about 300 men into eight banners (yellow, white, red and blue, plain and bordered); Mongol and Chinese banners were added later."],
  ["Heqin", "Han China sent imperial princesses and gifts to the chanyu in exchange for peace; the Tang made similar marriages with the Turks, Uyghurs and Tibet."],
  ["Jimi prefectures", "Tang 'loose rein' prefectures in submitted Turkic and other tribal lands, governed by hereditary chiefs with nominal imperial titles."],
  ["Mamluk", "Arabic 'owned one': a soldier of slave origin. Egypt's mamluks were mostly Kipchak Turks who took power for themselves (1250–1517)."],
  ["Turkification", "The shift of non-Turkic peoples to Turkic speech. Anatolia's Greeks and the Golden Horde's Mongols both went through it."],
  ["Altaic", "The hypothesis that Turkic, Mongolic and Tungusic (sometimes Korean and Japanese too) form one family. Most linguists think the similarities come from long contact; some still defend the idea under the name 'Transeurasian'."],
  ["Agglutinative", "Building words by adding suffixes for tense, case, person and so on, one after another. Turkic, Mongolic and Tungusic all work this way: Turkish ev-ler-im-de, 'in my houses'."],
  ["Vowel harmony", "All vowels in a word belong to one class (front or back). Turkic and Mongolic both have it, which is why the Old Turkic script has two letters for many consonants."],
  ["Old Turkic script", "The 8th-century alphabet of the Turks and Uyghurs, written right to left and resembling Norse runes, hence 'Turkic runes'. Deciphered by the Danish scholar Vilhelm Thomsen in 1893."],
  ["Orkhon inscriptions", "Monuments in the Orkhon valley of Mongolia, such as the Kül Tegin (732) and Bilge Khagan (735) steles, with Chinese and Old Turkic texts: the earliest long texts in a Turkic language."],
  ["Old Uyghur script", "A vertical script adapted from Sogdian. The Mongols adopted it as their script, and Manchu script was made from Mongolian by adding dots and circles."],
  ["Khitan scripts", "Two scripts of the Liao: the large script modelled on Chinese characters, and the small script, partly phonetic. Both are only partly deciphered."],
  ["'Phags-pa script", "An alphabet based on Tibetan, created for Kublai by the lama 'Phags-pa to write Mongolian, Chinese and other languages; abandoned after the Yuan fell."],
  ["Dasht-i Kipchak", "Persian for 'the Kipchak steppe': the grasslands from the mouth of the Danube to the Irtysh."],
  ["Rum", "The Islamic world's name for Rome (Byzantium) and its lands, hence the 'Sultanate of Rum' founded by the Seljuks in Anatolia."],
  ["Pannonia", "The plain of the middle Danube, roughly modern Hungary; the centre of the Huns, Avars and Magyars in turn."],
  ["Sixteen Prefectures", "The region of modern Beijing, northern Tianjin and northern Hebei and Shanxi, ceded to the Liao in 938, which cost China its Great Wall defences."],
  ["Yongjia disaster", "In 311 the Xiongnu Han state sacked Luoyang and captured the Jin emperor; the Western Jin collapsed and northern elites fled south."],
  ["Battle of the Fei River", "In 383 Fu Jian's invasion of the Eastern Jin ended in disaster, and the north split apart again."],
  ["Battle of Manzikert", "In 1071 the Seljuks defeated Byzantium and captured Emperor Romanos IV, opening Anatolia."],
  ["Battle of Levounion", "In 1091 a Byzantine-Cuman army nearly wiped out the Pechenegs in Thrace."],
  ["Treaty of Chanyuan", "The 1004 Song–Liao peace: the Song paid silk and silver every year and the two states kept the peace for about 120 years."],
  ["Jingkang incident", "In 1127 the Jin took Kaifeng and carried off two Song emperors, ending the Northern Song."],
  ["Tatar yoke", "Russian historians' name for the period, c. 1240–1480, when the Golden Horde ruled the Rus' principalities; it ended with the standoff on the Ugra in 1480."]
];
