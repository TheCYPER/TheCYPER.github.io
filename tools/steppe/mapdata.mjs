import { S } from "./shapes.mjs";
// fam: tu 突厥 / mo 蒙古 / tg 通古斯 / st 汉藏 / ie 印欧 / un 不明 ; polity colour may also be "sed" (agrarian state)
// place:  P(zh, en, lon, lat, side, [noteZh, noteEn], [tipZh, tipEn], battle?)
// polity: Y([zh, en], [eraZh, eraEn], fam, shape, [labLon, labLat], [tipZh, tipEn], ghost?)
export const P = (zh, en, lon, lat, s, note, tip, b) => ({ n: [zh, en], ll: [lon, lat], s, note: note || ["", ""], tip: tip || ["", ""], b: !!b });
export const Y = (n, era, f, pts, lab, tip, ghost) => ({ n, era, f, pts, lab, tip, ghost: !!ghost });

export const SEAS = [
  [["黑海", "Black Sea"], 34.6, 43.4], [["里海", "Caspian"], 50.8, 42.6], [["地中海", "Mediterranean"], 17.5, 35.2], [["咸海", "Aral"], 60.0, 45.2],
  [["贝加尔湖", "Baikal"], 112.5, 54.2], [["黄海", "Yellow Sea"], 123.3, 35.6], [["波斯湾", "Persian Gulf"], 51.2, 27.6], [["红海", "Red Sea"], 38.5, 21.5], [["阿拉伯海", "Arabian Sea"], 63.5, 20.5]
];
export const REGIONS = [
  [["蒙古高原", "Mongolian Plateau"], 104, 44.8], [["钦察草原", "Kipchak Steppe"], 57, 50.3], [["河中", "Transoxiana"], 65.5, 41.6], [["安纳托利亚", "Anatolia"], 33.5, 39.4],
  [["潘诺尼亚", "Pannonia"], 18.6, 45.1], [["华北", "North China"], 115.5, 37.2], [["青藏高原", "Tibetan Plateau"], 88, 32.5], [["伊朗高原", "Iranian Plateau"], 56.5, 32.5],
  [["西伯利亚", "Siberia"], 88, 57], [["东北平原", "Manchuria"], 125.5, 47.5], [["塔里木盆地", "Tarim Basin"], 83, 39.5], [["罗斯", "Rus'"], 36, 54.5]
];
export const RIVERS = [
  [["伏尔加河", "Volga"], [[33, 57.2], [38, 57.6], [42, 56.5], [44, 56.3], [47, 55.9], [49, 55.7], [48.6, 54.2], [50, 53.2], [47.5, 52], [46, 51.4], [45.3, 49.6], [44.6, 48.6], [46.5, 47.3], [47.6, 46.4], [48.2, 45.8]], [41, 56.8]],
  [["多瑙河", "Danube"], [[8.5, 48], [12.5, 48.8], [16.4, 48.2], [18.9, 47.8], [19, 46.2], [20.4, 45.1], [22.6, 44.6], [25, 43.7], [27.5, 44.1], [28.1, 45.3], [29.6, 45.2]], [13, 49.4]],
  [["黄河", "Yellow River"], [[96, 34.6], [100.5, 35.9], [103.8, 36.1], [105.8, 37.4], [106.6, 39.4], [108, 40.8], [111, 40.4], [111, 38.2], [110.4, 35.6], [111.2, 34.8], [113.6, 34.9], [115.2, 35.4], [117, 36.6], [118.8, 37.7]], null],
  [["锡尔河", "Syr Darya"], [[71.6, 41], [69, 41.8], [67.2, 43.5], [65.6, 44.6], [62, 46]], null],
  [["阿姆河", "Amu Darya"], [[68.6, 37.2], [65.5, 38.8], [63, 40.5], [60.5, 42.4], [59.6, 43.6]], null],
  [["第聂伯河", "Dnieper"], [[30.5, 54.5], [30.7, 51.5], [30.6, 50.4], [32.5, 49.3], [35, 48.2], [34.2, 47.3], [32.6, 46.6]], null],
  [["鄂尔浑河", "Orkhon"], [[102, 46.8], [102.8, 47.6], [104.5, 49.3], [106.2, 50.3]], null]
];
export const WALL = [[98.2, 39.8], [100.5, 38.9], [103.5, 37.6], [106.3, 38], [108.3, 38.6], [110.4, 39.4], [111.8, 40.2], [113.7, 40.6], [115.6, 40.5], [117.2, 40.6], [118.5, 40.3], [119.8, 40]];
export const ARAL = [[58.3, 46.1], [59.5, 46.6], [61.2, 46.5], [61.6, 45.3], [60.4, 44], [59.1, 43.7], [58.2, 44.6]];
export const BAIKAL = [[103.8, 51.5], [105.5, 51.8], [107.5, 52.6], [109.6, 54.2], [109.9, 55.8], [109.3, 55.6], [108.2, 54.1], [106.5, 53], [105, 52.3]];

// shared polities
const pByz = (era, pts, lab) => Y(["拜占庭", "Byzantium"], era, "sed", pts, lab, ["东罗马帝国，都城君士坦丁堡。", "The Eastern Roman Empire, ruled from Constantinople."]);
const pSasanid = Y(["萨珊波斯", "Sasanian Persia"], ["224–651", "224–651"], "sed", S.SASANID, [55, 33.5], ["伊朗高原的帝国，与罗马争霸四百年，也长期受北方游牧民族威胁。", "Rome's great rival for four centuries, itself under constant pressure from the steppe."]);

export const CHAPTERS = [
  {
    id: "xiongnu", name: ["匈奴与匈人", "Xiongnu & Huns"], era: ["前3–5世纪", "3rd c. BC – 5th c."], fam: "un",
    lede: ["汉文史料里的匈奴和欧洲史料里的匈人，相隔近三百年、上万公里。两者有没有关系，至今仍在争论；地图上用虚线表示这段“可能的西迁”。",
      "The Xiongnu of Chinese sources and the Huns of European ones are separated by nearly three centuries and thousands of kilometres. Whether they are connected is still debated, so the possible westward move is drawn dashed."],
    polities: [
      Y(["匈奴", "Xiongnu"], ["约前170", "c. 170 BC"], "un", S.XIONGNU, [104, 48.5], ["冒顿与老上单于时期的匈奴，控制蒙古高原和河套，并向西域征税。", "Under Modu and his son the Xiongnu held the Mongolian plateau and the Ordos, and taxed the oasis states of the Tarim."]),
      Y(["西汉", "Western Han"], ["约前100", "c. 100 BC"], "sed", S.HAN, [111, 30], ["汉武帝时向北、向西扩张，设置河西四郡，打通西域。", "Under Emperor Wu, Han pushed north and west and opened the Hexi Corridor to Central Asia."]),
      Y(["罗马帝国", "Roman Empire"], ["约400", "c. 400"], "sed", S.ROME400, [14, 41.5], ["395年后永久分为东、西两部。匈人到来时，西部已经内外交困。", "Permanently split into eastern and western halves after 395; the West was already strained when the Huns arrived."]),
      Y(["匈人", "Huns"], ["约450", "c. 450"], "un", S.HUNS, [34, 48.3], ["阿提拉时期的匈人势力，统治哥特、格皮德等众多民族。", "The Hun realm under Attila, ruling Goths, Gepids and many other peoples."]),
      pSasanid
    ],
    routes: [
      { f: "un", dash: true, pts: [[102.5, 47.3], [95, 47.4], [90, 47.4], [82, 45], [75, 44.2], [68, 43.6], [60, 47], [52, 48.3], [46, 48.4]] },
      { f: "un", pts: [[46, 48.4], [38, 47.5], [30, 46.6], [24, 46.8], [19.6, 47.2]] },
      { f: "un", pts: [[19.6, 47.2], [12, 48.5], [4.4, 48.9]] },
      { f: "un", pts: [[102.5, 47.3], [105.5, 43.5], [108.8, 40.6], [111, 38.3], [111.5, 36.1]] }
    ],
    places: [
      P("单于庭", "Chanyu's court", 102.5, 47.3, "t", ["漠北", "northern steppe"], ["单于的王庭随季节在漠北移动，并没有固定的城市。", "The chanyu's court moved with the seasons across the northern steppe; there was no fixed capital."]),
      P("白登", "Baideng", 113.4, 40.1, "r", ["前200 汉高祖被围", "200 BC Han emperor trapped"], ["前200年冒顿把汉高祖围困在白登山七天，汉朝此后改用和亲与岁赐。", "In 200 BC Modu trapped Emperor Gaozu here for seven days; Han then turned to marriage alliances and annual gifts."], 1),
      P("平阳", "Pingyang", 111.5, 36.1, "l", ["304 刘渊建汉", "304 Liu Yuan founds Han"], ["南匈奴贵族刘渊304年起兵称汉王，后定都平阳；311年其军攻陷洛阳。", "Liu Yuan, a Southern Xiongnu noble, rose in 304 and later ruled from Pingyang; his army sacked Luoyang in 311."]),
      P("金微山", "Altai (Jinwei)", 90, 47.4, "t", ["91 北匈奴西走", "91 Northern Xiongnu flee west"], ["91年汉军在金微山（阿尔泰山）击败北匈奴，单于率众西走。", "In AD 91 a Han army beat the Northern Xiongnu in the Altai; the chanyu fled west."], 1),
      P("康居", "Kangju", 68, 43.6, "b", ["锡尔河一带", "Syr Darya"], ["锡尔河一带的游牧国家。据《后汉书》等记载，北匈奴余部曾西迁到乌孙、康居一带，此后汉文记载中断。", "A nomad state on the Syr Darya. Chinese histories say Northern Xiongnu remnants moved toward Wusun and Kangju; then the record falls silent."]),
      P("伏尔加河下游", "Lower Volga", 46, 48.4, "t", ["约370 匈人出现", "c. 370 Huns appear"], ["约370年匈人从这里出现，越过顿河攻击阿兰人和东哥特人。", "Around 370 the Huns appeared here and crossed the Don against the Alans and Ostrogoths."]),
      P("阿提拉王庭", "Attila's court", 19.6, 47.2, "b", ["434–453", "434–453"], ["匈人的中心在今匈牙利平原。东罗马使节普里斯库斯在此觐见阿提拉，留下了珍贵的记录。", "The Hun heartland lay on the Hungarian plain. The Roman envoy Priscus met Attila here and left a vivid account."]),
      P("卡塔隆尼亚平原", "Catalaunian Plains", 4.4, 48.9, "t", ["451", "451"], ["451年阿提拉与罗马将军埃提乌斯和西哥特人激战，双方损失惨重，阿提拉撤退。", "In 451 Attila fought the Roman general Aetius and the Visigoths; both sides lost heavily and Attila withdrew."], 1),
      P("君士坦丁堡", "Constantinople", 28.97, 41.01, "b", ["向匈人纳贡", "paid tribute to the Huns"], ["东罗马多次向匈人缴纳大量黄金，靠5世纪初修建的狄奥多西城墙保住了城市。", "The Eastern Romans paid the Huns large sums in gold; the Theodosian Walls kept the city itself safe."])
    ],
    steps: [
      [["前209", "209 BC"], ["冒顿弑父自立为单于，东灭东胡、西逐月氏，第一次把蒙古高原统一在一个政权之下。", "Modu kills his father and becomes chanyu. He destroys the Donghu, drives out the Yuezhi and unites the Mongolian plateau for the first time."]],
      [["前200", "200 BC"], ["白登之围：汉高祖被围七日。此后汉朝以和亲和岁赐换取边境安宁。", "Siege of Baideng: the Han emperor is surrounded for seven days. Han buys peace with brides and annual gifts."]],
      [["前133–前119", "133–119 BC"], ["汉武帝转守为攻，卫青、霍去病把匈奴逐出河套和漠南，单于庭北迁漠北。", "Emperor Wu goes on the offensive. Wei Qing and Huo Qubing drive the Xiongnu from the Ordos and the southern steppe."]],
      [["前51 / 48", "51 BC / AD 48"], ["呼韩邪单于附汉；公元48年匈奴分裂为南、北两部。", "Chanyu Huhanye submits to Han; in AD 48 the Xiongnu split into southern and northern halves."]],
      [["89–91", "89–91"], ["窦宪燕然勒石、金微山之战，北匈奴主力西走，此后从汉文史料中逐渐消失。", "Han victories at Mount Yanran and the Altai send the Northern Xiongnu west, out of the Chinese record."]],
      [["约370", "c. 370"], ["“匈人”出现在伏尔加—顿河草原，击溃阿兰人和东哥特人，西哥特人被迫渡过多瑙河，引发欧洲的民族大迁徙。", "The Huns appear on the Volga–Don steppe and crush the Alans and Ostrogoths. The Visigoths flee across the Danube, setting off Europe's Migration Period."]],
      [["434–453", "434–453"], ["阿提拉统治时期，匈人多次劫掠巴尔干，迫使东罗马年年纳金；451年在高卢受挫，453年阿提拉去世，帝国随即瓦解。", "Under Attila the Huns raid the Balkans and extract gold from Constantinople. Checked in Gaul in 451, the empire collapses after his death in 453."]],
      [["南支", "Southern branch"], ["南匈奴入居并州（今山西），304年刘渊在此起兵建汉，揭开五胡十六国的序幕。", "The Southern Xiongnu settle in Shanxi. In 304 Liu Yuan rises there and opens the era of the Sixteen Kingdoms."]]
    ]
  },
  {
    id: "xianbei", name: ["鲜卑与五胡", "Xianbei & the Five Hu"], era: ["1–6世纪", "1st–6th c."], fam: "mo",
    lede: ["匈奴退出草原后，东胡后裔鲜卑填补了空白，并和其他“胡”族一起进入华北。北魏是其中最成功、也是最终融入中原的一支。",
      "When the Xiongnu left the steppe, the Xianbei filled the gap and, with other 'Hu' peoples, moved into North China. The Northern Wei were the most successful of them, and in the end merged into Chinese society."],
    polities: [
      Y(["北魏", "Northern Wei"], ["约440", "c. 440"], "mo", S.WEI, [109, 38], ["拓跋鲜卑建立，439年统一华北。", "Founded by the Tuoba Xianbei; unified North China in 439."]),
      Y(["东晋 → 刘宋", "Eastern Jin → Song"], ["约440", "c. 440"], "sed", S.JINSOUTH, [111, 27], ["南方的汉人王朝。420年刘裕代晋建宋，南北朝对峙开始。", "The southern Chinese dynasties; Liu Yu replaced the Jin with the Song in 420, opening the Northern and Southern Dynasties."]),
      Y(["柔然", "Rouran"], ["约440", "c. 440"], "un", S.ROURAN, [103, 47.5], ["北魏在草原上的主要敌人。", "The Northern Wei's main enemy on the steppe."]),
      Y(["吐谷浑", "Tuyuhun"], ["约440", "c. 440"], "mo", S.TUYUHUN, [96.5, 36], ["慕容鲜卑的一支在青海建立的国家，延续到663年。", "A Murong Xianbei kingdom in Qinghai that lasted until 663."])
    ],
    routes: [
      { f: "mo", pts: [[123.6, 50.6], [118, 49.3], [113, 45.5], [111.8, 41.5], [113.3, 40.1], [112.45, 34.62]] },
      { f: "mo", pts: [[122.5, 42.6], [120.45, 41.57], [117.5, 39.6], [114.4, 36.3]] },
      { f: "mo", dash: true, pts: [[121.5, 42.2], [114, 41.5], [107, 40.5], [103.6, 36.3], [100.2, 36.4]] }
    ],
    places: [
      P("嘎仙洞", "Gaxian Cave", 123.6, 50.6, "r", ["拓跋部祖源传说", "Tuoba origin legend"], ["大兴安岭中的石洞。1980年在洞壁发现北魏443年祭祖时刻下的祝文，印证了拓跋部的祖源传说。", "A cave in the Greater Khingan. In 1980 an inscription left by Northern Wei envoys in 443 was found on its wall, confirming the Tuoba origin story."]),
      P("平城", "Pingcheng", 113.3, 40.1, "r", ["398 北魏都城", "398 Wei capital"], ["今山西大同，北魏前期都城，云冈石窟就开凿于附近。", "Modern Datong, the early Northern Wei capital; the Yungang Grottoes were carved nearby."]),
      P("洛阳", "Luoyang", 112.45, 34.62, "b", ["494 孝文帝迁都", "494 capital moved here"], ["494年孝文帝迁都洛阳并推行汉化改革，龙门石窟也在此时开凿。", "Emperor Xiaowen moved the capital here in 494 and launched his sinicisation reforms; the Longmen Grottoes were begun."]),
      P("龙城", "Longcheng", 120.45, 41.57, "r", ["前燕·慕容部", "Murong Yan states"], ["今辽宁朝阳，慕容鲜卑的前燕、后燕、北燕都曾以此为都。", "Modern Chaoyang in Liaoning, a capital of the Murong Xianbei Yan states."]),
      P("邺", "Ye", 114.4, 36.3, "r", ["前燕·后赵", "Former Yan · Later Zhao"], ["今河北临漳，羯人后赵和慕容前燕的都城。", "Near modern Linzhang, Hebei; capital of the Jie Later Zhao and the Murong Former Yan."]),
      P("长安", "Chang'an", 108.9, 34.27, "l", ["前秦(氐)·后秦(羌)", "Di & Qiang capitals"], ["氐人苻坚的前秦与羌人姚苌的后秦都以长安为都。", "Capital of Fu Jian's Former Qin (Di) and of the Qiang Later Qin."]),
      P("寿春·淝水", "Fei River", 116.8, 32.6, "r", ["383 淝水之战", "383 battle"], ["383年苻坚率大军南征，在淝水被东晋击败，前秦随即瓦解。", "In 383 Fu Jian's huge army was beaten by the Eastern Jin at the Fei River; the Former Qin fell apart soon after."], 1),
      P("吐谷浑", "Tuyuhun", 100.2, 36.4, "l", ["慕容支系 西迁青海", "Murong branch in Qinghai"], ["慕容部的一支西迁青海建国，663年被吐蕃所灭。", "A Murong branch moved to Qinghai and founded a kingdom, destroyed by Tibet in 663."])
    ],
    steps: [
      [["前206", "206 BC"], ["冒顿灭东胡，残部退保乌桓山和鲜卑山，分化为乌桓与鲜卑。", "Modu destroys the Donghu; the survivors split into the Wuhuan and the Xianbei."]],
      [["87–91", "87–91"], ["北匈奴西走后，鲜卑南下西进占据漠北；留在原地的十余万落匈奴人也改称鲜卑。", "After the Northern Xiongnu leave, the Xianbei take the steppe. Over 100,000 Xiongnu households who stayed behind start calling themselves Xianbei."]],
      [["156–181", "156–181"], ["檀石槐建立东起辽东、西至敦煌的鲜卑大联盟，死后分裂。", "Tanshihuai builds a Xianbei confederation from Liaodong to Dunhuang; it breaks up at his death."]],
      [["304–439", "304–439"], ["五胡十六国：匈奴建汉赵、北凉、夏，羯建后赵，氐建前秦、后凉，羌建后秦，鲜卑慕容部建诸燕。", "The Sixteen Kingdoms: Xiongnu, Jie, Di, Qiang and Xianbei leaders found a string of short-lived states in the north."]],
      [["383", "383"], ["前秦苻坚一度统一北方，率大军南征东晋，在淝水大败，北方再度分裂。", "Fu Jian of the Former Qin unites the north but is crushed at the Fei River; the north splinters again."]],
      [["386–439", "386–439"], ["拓跋珪建北魏，439年太武帝统一华北。", "Tuoba Gui founds the Northern Wei, which unites North China by 439."]],
      [["494", "494"], ["孝文帝迁都洛阳，改汉姓（拓跋改元）、禁胡服胡语，推动鲜卑上层汉化。", "Emperor Xiaowen moves to Luoyang, adopts a Chinese surname and bans Xianbei dress and speech at court."]],
      [["534–581", "534–581"], ["北魏分为东、西魏，再演变为北齐与北周（宇文氏，鲜卑）。581年杨坚代周建隋，鲜卑贵族融入隋唐统治集团。", "Wei splits; its successors give way in 581 to the Sui. Xianbei aristocrats become part of the Sui and Tang ruling class."]]
    ]
  },
  {
    id: "rouran", name: ["柔然与阿瓦尔", "Rouran & Avars"], era: ["4–9世纪", "4th–9th c."], fam: "un",
    lede: ["柔然被突厥打垮后，欧洲很快出现了一支自称“阿瓦尔”的骑马民族。古DNA研究显示阿瓦尔上层的祖源来自蒙古高原，支持两者有联系，但具体关系仍有讨论。",
      "Soon after the Turks destroyed the Rouran, a horse people calling themselves Avars appeared in Europe. Ancient DNA traces the Avar elite to the Mongolian plateau, which supports a link, though the details are still debated."],
    polities: [
      Y(["柔然", "Rouran"], ["约500", "c. 500"], "un", S.ROURAN, [103, 47.5], ["草原霸主，“可汗”称号最早由柔然君主使用。", "Masters of the steppe; their rulers were among the first to use the title khagan."]),
      Y(["北魏", "Northern Wei"], ["约500", "c. 500"], "mo", S.WEI, [109, 38], ["为防柔然修筑北方六镇。", "Built six frontier garrisons against the Rouran."]),
      Y(["阿瓦尔汗国", "Avar Khaganate"], ["约600", "c. 600"], "un", S.AVARS, [21, 46.8], ["以潘诺尼亚为中心，统治斯拉夫人和格皮德人。", "Centred on Pannonia, ruling Slavs and Gepids."]),
      pByz(["约600", "c. 600"], S.BYZ600, [33, 38.5]),
      pSasanid
    ],
    routes: [
      { f: "un", dash: true, pts: [[103, 47.2], [92, 46.5], [80, 45.5], [68, 46], [56, 46.8], [46, 45.5], [40, 45.8]] },
      { f: "un", pts: [[40, 45.8], [33, 46.8], [26, 46.5], [20, 46.6]] },
      { f: "un", pts: [[20, 46.6], [23.5, 43.5], [27, 41.8], [28.97, 41.01]] }
    ],
    places: [
      P("柔然王庭", "Rouran court", 103, 47.2, "t", ["鄂尔浑一带", "Orkhon valley"], ["柔然可汗的牙帐大致在鄂尔浑河一带，与后来突厥、回鹘的汗庭位置相近。", "The Rouran khagan's camp lay near the Orkhon, close to the later Turkic and Uyghur courts."]),
      P("北高加索", "North Caucasus", 40, 45.8, "t", ["558 遣使拜占庭", "558 envoys to Byzantium"], ["558年阿瓦尔使者从这里到达君士坦丁堡，查士丁尼一世同意给他们岁币。", "In 558 Avar envoys travelled from here to Constantinople; Justinian I agreed to pay them subsidies."]),
      P("阿瓦尔汗国", "Avar Khaganate", 20, 46.6, "b", ["567–约800", "567–c. 800"], ["阿瓦尔人以潘诺尼亚为中心统治近250年。", "The Avars ruled from Pannonia for nearly 250 years."]),
      P("君士坦丁堡", "Constantinople", 28.97, 41.01, "r", ["626 联合波斯围城", "626 siege with Persia"], ["626年阿瓦尔与斯拉夫大军从陆上进攻，波斯军在海峡对岸接应，城市坚守不失。", "In 626 Avars and Slavs attacked by land while a Persian army waited across the Bosporus; the city held."], 1)
    ],
    steps: [
      [["4世纪末", "late 4th c."], ["柔然兴起于蒙古高原。402年首领社仑自号“丘豆伐可汗”，“可汗”从此成为草原最高君主的称号。", "The Rouran rise on the Mongolian plateau. In 402 their leader Shelun takes the title khagan, which becomes the steppe's highest title."]],
      [["5世纪", "5th c."], ["柔然与北魏长期对峙，北魏修筑六镇防御。", "Long wars with the Northern Wei, who build six frontier garrisons."]],
      [["552–555", "552–555"], ["臣属于柔然的突厥起兵，柔然可汗阿那瓌兵败自杀，残部数年后被灭。", "The Turks, until then Rouran vassals, revolt; the Rouran khagan kills himself and the last Rouran are wiped out within a few years."]],
      [["558", "558"], ["一支自称“阿瓦尔”的人群出现在北高加索，遣使君士坦丁堡要求土地和岁币。", "A group calling themselves Avars appears in the North Caucasus and asks Constantinople for land and gold."]],
      [["567", "567"], ["阿瓦尔与伦巴底人联手灭格皮德人，占据潘诺尼亚平原，统治大批斯拉夫人。", "With the Lombards the Avars destroy the Gepids and take the Pannonian plain, ruling many Slavs."]],
      [["626", "626"], ["阿瓦尔与萨珊波斯联手围攻君士坦丁堡，被城墙和拜占庭舰队挡住，从此盛极而衰。", "Avars and Persians besiege Constantinople together and fail; Avar power declines afterwards."]],
      [["791–796", "791–796"], ["查理曼的法兰克军队攻破阿瓦尔的“指环”营地，汗国瓦解。", "Charlemagne's Franks storm the Avar 'Ring' and the khaganate collapses."]]
    ]
  },
  {
    id: "turk", name: ["突厥与回鹘", "Göktürks & Uyghurs"], era: ["6–9世纪", "6th–9th c."], fam: "tu",
    lede: ["这是第一个以“突厥”（Türk）为名的政权。它的扩张把突厥语从阿尔泰山一路带到里海，后来的回鹘又把这股力量引向塔里木和河西。",
      "The first state to call itself Türk. Its conquests carried Turkic speech from the Altai to the Caspian; the Uyghurs later brought it into the Tarim Basin and the Hexi Corridor."],
    polities: [
      Y(["突厥汗国", "Türk Khaganate"], ["约580", "c. 580"], "tu", S.GOKTURK, [80, 47.5], ["极盛时东起大兴安岭，西到里海，是当时欧亚最大的帝国之一。", "At its height it reached from Manchuria to the Caspian, one of the largest empires of its day."]),
      Y(["唐", "Tang"], ["约660", "c. 660"], "sed", S.TANG, [110, 30], ["630年灭东突厥，657年灭西突厥，一度控制西域。", "Destroyed the Eastern Turks in 630 and the Western Turks in 657, and for a time ruled Central Asia."]),
      pByz(["约600", "c. 600"], S.BYZ600, [33, 38.5]),
      pSasanid,
      Y(["高昌回鹘", "Qocho Uyghurs"], ["840–1209", "840–1209"], "tu", S.QOCHO, [89.5, 44], ["回鹘西迁后在吐鲁番建立的王国，以佛教为主。", "The Uyghur kingdom at Turfan after 840, mainly Buddhist."])
    ],
    routes: [
      { f: "tu", pts: [[88, 48.5], [95, 48], [101.5, 47.6]] },
      { f: "tu", pts: [[88, 48.5], [83, 45.5], [75.6, 42.8], [68, 44.5], [61, 46.8], [52, 47.5]] },
      { f: "tu", pts: [[102.7, 47.4], [96, 45], [89.55, 42.85]] },
      { f: "tu", pts: [[102.7, 47.4], [101.5, 42.5], [100.45, 38.93]] },
      { f: "tu", dash: true, pts: [[89.55, 42.85], [83, 41.8], [76, 39.5]] },
      { f: "tu", dash: true, pts: [[102.7, 47.4], [106, 42], [108.9, 34.27]] }
    ],
    places: [
      P("阿尔泰山", "Altai", 88, 48.5, "t", ["阿史那部兴起", "rise of the Ashina"], ["突厥人传说中的发祥地，阿史那部在此为柔然冶铁。", "The Turks' legendary homeland, where the Ashina clan worked iron for the Rouran."]),
      P("鄂尔浑河谷", "Orkhon valley", 102.4, 47.5, "t", ["汗庭·阙特勤碑 732", "court · Kül Tegin stele 732"], ["突厥、回鹘的汗庭所在。阙特勤碑一面刻汉文，其余各面刻古突厥文。", "Seat of both Turkic and Uyghur khagans. The Kül Tegin stele has Chinese on one face and Old Turkic on the others."]),
      P("碎叶", "Suyab", 75.6, 42.8, "b", ["西突厥牙帐", "Western Türk seat"], ["今吉尔吉斯托克马克附近，西突厥牙帐，后为唐安西四镇之一；相传李白生于此。", "Near Tokmok in Kyrgyzstan; seat of the Western Turks, later a Tang garrison and, by tradition, the poet Li Bai's birthplace."]),
      P("高昌", "Qocho", 89.55, 42.85, "b", ["高昌回鹘 840–1209", "Uyghur kingdom 840–1209"], ["吐鲁番，回鹘西迁后的中心，佛教、摩尼教和景教在此并存。", "Turfan, centre of the Uyghurs after 840, where Buddhism, Manichaeism and Christianity coexisted."]),
      P("甘州", "Ganzhou", 100.45, 38.93, "r", ["河西回鹘", "Hexi Uyghurs"], ["今张掖，河西回鹘的中心，1028年被西夏攻灭。", "Modern Zhangye, centre of the Hexi Uyghurs until the Tanguts took it in 1028."]),
      P("喀什噶尔", "Kashgar", 76, 39.5, "b", ["喀喇汗王朝", "Karakhanids"], ["喀喇汗王朝的重镇。喀喇汗在10世纪皈依伊斯兰，是第一个伊斯兰化的突厥王朝。", "A Karakhanid centre; the Karakhanids were the first Turkic dynasty to convert to Islam, in the 10th century."]),
      P("长安", "Chang'an", 108.9, 34.27, "r", ["757 回纥助唐收复", "757 Uyghurs help retake it"], ["757年回纥骑兵助唐收复长安，此后唐每年以大量绢帛换回纥马匹。", "In 757 Uyghur cavalry helped the Tang retake Chang'an; afterwards the Tang traded huge amounts of silk for Uyghur horses."]),
      P("里海北岸", "North Caspian", 52, 47.5, "t", ["西突厥势力西缘", "western edge of Türk power"], ["西突厥势力的西缘，与可萨人相邻。", "The western limit of Turkic power, next to the Khazars."])
    ],
    steps: [
      [["6世纪初", "early 6th c."], ["阿史那部在阿尔泰山为柔然锻铁，被称为“锻奴”。", "The Ashina clan forges iron for the Rouran in the Altai."]],
      [["552", "552"], ["土门（布民）击败柔然，称伊利可汗，建立突厥汗国；其弟室点密负责西征。", "Bumin defeats the Rouran and founds the Türk Khaganate; his brother Istämi leads the western conquests."]],
      [["568", "568"], ["东罗马使者蔡马库斯来到室点密的牙帐，两国结盟夹击波斯。这是罗马与突厥的第一次正式外交。", "The Byzantine envoy Zemarchus reaches Istämi's camp and the two powers ally against Persia: the first formal Roman–Turkic diplomacy."]],
      [["583", "583"], ["汗国分为东、西两部。630年唐灭东突厥，657年灭西突厥。", "The khaganate splits east and west. Tang destroys the Eastern Turks in 630 and the Western Turks in 657."]],
      [["682", "682"], ["骨咄禄复国（后突厥汗国）。732–735年，阙特勤碑、毗伽可汗碑用古突厥文记下了突厥人自己的历史。", "Ilterish restores Turkic independence. The Orkhon inscriptions of 732–735 record Turkic history in the Turks' own words."]],
      [["744", "744"], ["回纥联合葛逻禄、拔悉密灭后突厥，建立回纥汗国；757年出兵助唐收复长安、洛阳；788年改称“回鹘”。", "The Uyghurs overthrow the Turks and found their own khaganate; in 757 they help the Tang retake its capitals."]],
      [["840", "840"], ["黠戛斯攻破回鹘汗庭，部众分投高昌、河西甘州和葱岭以西。高昌回鹘延续到1209年归附蒙古。", "The Yenisei Kyrgyz sack the Uyghur capital. Uyghurs scatter to Turfan, the Hexi Corridor and west of the Pamirs; the Turfan kingdom lasts until it submits to the Mongols in 1209."]]
    ]
  },
  {
    id: "seljuk", name: ["乌古斯 → 塞尔柱 → 奥斯曼", "Oghuz → Seljuks → Ottomans"], era: ["10–15世纪", "10th–15th c."], fam: "tu",
    lede: ["你在伊斯坦布尔看到的突厥，就是这一支：乌古斯部落从咸海边出发，用四百年走到君士坦丁堡。",
      "The Turks you see in Istanbul descend from this branch: Oghuz tribes who set out from the Aral Sea and took four hundred years to reach Constantinople."],
    polities: [
      Y(["伽色尼王朝", "Ghaznavids"], ["约1030", "c. 1030"], "tu", S.GHAZNA, [67.5, 31], ["突厥奴隶军人建立的王朝，1040年被塞尔柱击败后退往阿富汗和印度。", "A dynasty founded by Turkic slave soldiers; beaten by the Seljuks in 1040 and pushed back toward Afghanistan and India."]),
      Y(["大塞尔柱", "Great Seljuks"], ["约1090", "c. 1090"], "tu", S.SELJUK, [55, 35], ["极盛时从地中海东岸延伸到河中。", "At its height stretched from the Levant to Transoxiana."]),
      pByz(["约1090", "c. 1090"], S.BYZ1090, [23, 40.2]),
      Y(["罗姆苏丹国", "Sultanate of Rum"], ["约1200", "c. 1200"], "tu", S.RUM, [35, 38.8], ["塞尔柱在安纳托利亚的分支，都城科尼亚。", "The Seljuk branch in Anatolia, ruled from Konya."]),
      Y(["法蒂玛埃及", "Fatimid Egypt"], ["约1090", "c. 1090"], "sed", S.FATIMID, [30.5, 27.5], ["什叶派哈里发国，与塞尔柱争夺叙利亚。", "A Shi'ite caliphate that fought the Seljuks for Syria."])
    ],
    routes: [
      { f: "tu", pts: [[64.6, 44.6], [64.4, 39.8], [61.83, 37.66], [56, 34.5], [51.67, 32.65], [44.37, 33.31]] },
      { f: "tu", pts: [[61.83, 37.66], [55, 37], [46.3, 38.1], [42.52, 39.14], [37, 38.5], [32.48, 37.87], [30.2, 40], [29.06, 40.19], [28.97, 41.01]] }
    ],
    places: [
      P("锡尔河下游", "Lower Syr Darya", 64.6, 44.6, "r", ["乌古斯故地", "Oghuz homeland"], ["乌古斯人的冬牧地，塞尔柱家族起家于毡的一带。", "Winter pastures of the Oghuz; the Seljuk family rose around Jand."]),
      P("梅尔夫", "Merv", 61.83, 37.66, "b", ["1040 丹丹坎之战", "1040 Dandanaqan"], ["呼罗珊大城。1040年塞尔柱在附近的丹丹坎击败伽色尼王朝。", "The great city of Khorasan; in 1040 the Seljuks beat the Ghaznavids at nearby Dandanaqan."], 1),
      P("伊斯法罕", "Isfahan", 51.67, 32.65, "b", ["大塞尔柱都城", "Seljuk capital"], ["大塞尔柱的都城之一，宰相尼扎姆·穆勒克在此主政，星期五清真寺的穹顶建于这一时期。", "A Great Seljuk capital, run by the vizier Nizam al-Mulk; the Friday Mosque domes date from this time."]),
      P("巴格达", "Baghdad", 44.37, 33.31, "l", ["1055 受封苏丹", "1055 title of sultan"], ["1055年图格里勒入城，阿拔斯哈里发授予他“苏丹”称号。", "Tughril entered in 1055 and the Abbasid caliph named him sultan."]),
      P("曼齐刻尔特", "Manzikert", 42.52, 39.14, "t", ["1071", "1071"], ["1071年拜占庭皇帝罗曼努斯四世在此被俘，安纳托利亚的大门随之打开。", "In 1071 Emperor Romanos IV was captured here, opening Anatolia to Turkish settlement."], 1),
      P("科尼亚", "Konya", 32.48, 37.87, "b", ["罗姆苏丹国", "Sultanate of Rum"], ["罗姆苏丹国的都城，诗人鲁米在此生活和写作。", "Capital of the Sultanate of Rum, where the poet Rumi lived and wrote."]),
      P("布尔萨", "Bursa", 29.06, 40.19, "l", ["1326 奥斯曼首都", "1326 Ottoman capital"], ["1326年奥尔汗攻占此城，早期奥斯曼苏丹葬在这里。", "Taken by Orhan in 1326; the early Ottoman sultans are buried here."]),
      P("君士坦丁堡", "Constantinople", 28.97, 41.01, "t", ["1453", "1453"], ["1453年5月29日，穆罕默德二世的军队攻破狄奥多西城墙，末代皇帝君士坦丁十一世战死。", "On 29 May 1453 Mehmed II's army broke through the Theodosian Walls; the last emperor, Constantine XI, died fighting."], 1)
    ],
    steps: [
      [["8–10世纪", "8th–10th c."], ["乌古斯人游牧于锡尔河下游和咸海周边，与萨曼王朝接触后逐步皈依伊斯兰教。", "The Oghuz roam the lower Syr Darya and the Aral shores, and gradually convert to Islam."]],
      [["1037–1040", "1037–1040"], ["塞尔柱家族的图格里勒与恰格里兄弟占领呼罗珊，在丹丹坎击败伽色尼王朝。", "The Seljuk brothers Tughril and Chaghri take Khorasan and beat the Ghaznavids at Dandanaqan."]],
      [["1055", "1055"], ["图格里勒进入巴格达，被阿拔斯哈里发册封为“苏丹”，成为伊斯兰世界的实际保护者。", "Tughril enters Baghdad and is named sultan by the caliph, becoming the real power in the Islamic heartland."]],
      [["1071", "1071"], ["阿尔普·阿尔斯兰在曼齐刻尔特俘获拜占庭皇帝罗曼努斯四世，此后突厥部落大批进入安纳托利亚。", "Alp Arslan captures Emperor Romanos IV at Manzikert; Turkish tribes pour into Anatolia."]],
      [["1077–1308", "1077–1308"], ["罗姆苏丹国以科尼亚为都。“罗姆”就是“罗马”，因为这片土地原本属于罗马帝国。", "The Sultanate of Rum rules from Konya. 'Rum' means Rome: this had been Roman land."]],
      [["约1299", "c. 1299"], ["奥斯曼在比提尼亚的瑟于特一带崛起，1326年夺取布尔萨。", "Osman's principality rises around Söğüt in Bithynia and takes Bursa in 1326."]],
      [["1453", "1453"], ["穆罕默德二世攻陷君士坦丁堡，东罗马帝国灭亡，城市成为奥斯曼的新都。", "Mehmed II takes Constantinople; the Eastern Roman Empire ends and the city becomes the Ottoman capital."]]
    ]
  },
  {
    id: "west", name: ["保加尔、可萨、佩切涅格", "Bulgars, Khazars, Pechenegs"], era: ["7–11世纪", "7th–11th c."], fam: "tu",
    lede: ["在库曼人之前，黑海北岸已经换过好几拨突厥语民族。一波挤走一波：可萨人挤走保加尔人，乌古斯人又把佩切涅格人挤向西方，佩切涅格人再把马扎尔人赶进潘诺尼亚。",
      "Before the Cumans, wave after wave of Turkic peoples passed over the Black Sea steppe, each pushing the next: the Khazars displaced the Bulgars, the Oghuz drove the Pechenegs west, and the Pechenegs in turn pushed the Magyars into Pannonia."],
    polities: [
      Y(["可萨汗国", "Khazar Khaganate"], ["约850", "c. 850"], "tu", S.KHAZAR, [46, 48.3], ["控制伏尔加—高加索商路，上层改信犹太教。", "Controlled the Volga–Caucasus trade; its elite converted to Judaism."]),
      Y(["第一保加利亚", "First Bulgarian Empire"], ["约900", "c. 900"], "tu", S.BULGARIA1, [24.5, 45.4], ["突厥语保加尔人建立，后来斯拉夫化。", "Founded by Turkic Bulgars, later Slavicised."]),
      Y(["伏尔加保加尔", "Volga Bulgaria"], ["约950", "c. 950"], "tu", S.VOLGABULG, [49.5, 53.6], ["伏尔加河中游的伊斯兰国家。", "A Muslim state on the middle Volga."]),
      pByz(["约900", "c. 900"], S.BYZ900, [33, 38.8]),
      Y(["基辅罗斯", "Kievan Rus'"], ["约1000", "c. 1000"], "sed", S.KIEVRUS, [32, 53.5], ["东斯拉夫人的国家，988年接受东正教。", "The East Slavic state; adopted Orthodox Christianity in 988."]),
      Y(["佩切涅格", "Pechenegs"], ["约950", "c. 950"], "tu", S.PECHENEG, [31.5, 46.6], ["拜占庭用来牵制罗斯和马扎尔人的草原盟友。", "Byzantium's steppe allies against the Rus' and Magyars."]),
      Y(["马扎尔人", "Magyars"], ["约950", "c. 950"], "un", S.MAGYAR, [20, 47], ["说乌拉尔语系语言。约895年被佩切涅格人挤出黑海北岸，进入潘诺尼亚，后建立匈牙利王国。", "Speakers of a Uralic language. Driven off the Black Sea steppe by the Pechenegs around 895, they settled in Pannonia and founded Hungary."])
    ],
    routes: [
      { f: "tu", pts: [[37, 45.2], [33, 46.2], [29.5, 45.5], [26.9, 43.2]] },
      { f: "tu", pts: [[37, 45.2], [42, 48], [46, 51], [49.1, 54.98]] },
      { f: "tu", pts: [[56, 49.5], [47, 49], [40, 48.3], [35.1, 47.9], [30, 46.5], [28, 44.2], [26.2, 40.85]] },
      { f: "un", dash: true, pts: [[36, 47.8], [31, 47.6], [26, 47.5], [21.5, 47.2]] }
    ],
    places: [
      P("大保加利亚", "Great Bulgaria", 37, 45.2, "r", ["约632 库布拉特", "c. 632 Kubrat"], ["库布拉特的保加尔联盟，位于今乌克兰南部和库班一带。", "Kubrat's Bulgar union in what is now southern Ukraine and the Kuban."]),
      P("普利斯卡", "Pliska", 26.9, 43.2, "l", ["681 第一保加利亚", "681 First Bulgaria"], ["第一保加利亚帝国最早的都城。864年鲍里斯一世受洗，保加利亚改信东正教。", "First capital of the First Bulgarian Empire; Boris I was baptised in 864 and Bulgaria became Orthodox."]),
      P("伏尔加保加尔", "Volga Bulgaria", 49.1, 54.98, "r", ["922 皈依伊斯兰", "922 adopts Islam"], ["922年阿拔斯使节伊本·法德兰到访，记录了当地皈依伊斯兰的过程。", "The Abbasid envoy Ibn Fadlan visited in 922 and described the conversion to Islam."]),
      P("阿提尔", "Atil", 47.6, 46.4, "r", ["可萨汗国都城", "Khazar capital"], ["伏尔加河口的可萨都城，拜占庭、伊斯兰世界和罗斯的商人在此交易。", "The Khazar capital at the Volga mouth, a market for Byzantine, Muslim and Rus' traders."]),
      P("第聂伯险滩", "Dnieper rapids", 35.1, 47.9, "t", ["972 斯维亚托斯拉夫遇伏", "972 Sviatoslav ambushed"], ["罗斯人南下黑海必经的急流区，佩切涅格人常在此伏击船队；972年基辅大公斯维亚托斯拉夫死于此。", "Rapids on the Rus' route to the Black Sea, a favourite Pecheneg ambush site; Prince Sviatoslav was killed here in 972."], 1),
      P("莱布尼翁", "Levounion", 26.2, 40.85, "l", ["1091 佩切涅格覆灭", "1091 Pechenegs destroyed"], ["1091年拜占庭与库曼联军几乎全歼佩切涅格人，安娜·科穆宁娜在《阿莱克修斯传》中记下了这一战。", "In 1091 a Byzantine-Cuman army nearly wiped out the Pechenegs; Anna Komnene described it in the Alexiad."], 1),
      P("君士坦丁堡", "Constantinople", 28.97, 41.01, "r", ["", ""], ["拜占庭用黄金、联姻和外交在草原民族之间维持平衡。", "Byzantium balanced the steppe peoples against each other with gold, marriages and diplomacy."])
    ],
    steps: [
      [["约632", "c. 632"], ["库布拉特在黑海—库班草原建立“大保加利亚”，与拜占庭皇帝希拉克略交好。", "Kubrat founds Great Bulgaria on the Black Sea–Kuban steppe, on good terms with Emperor Heraclius."]],
      [["7世纪中", "mid-7th c."], ["可萨人崛起，大保加利亚解体：阿斯巴鲁赫一支南下，681年在多瑙河南岸建立第一保加利亚帝国，后来逐渐斯拉夫化；另一支北上，形成伏尔加保加尔。", "The Khazars rise and Great Bulgaria breaks up. Asparukh's group goes south and founds the First Bulgarian Empire in 681, later Slavicised; another group moves north to the middle Volga."]],
      [["7–10世纪", "7th–10th c."], ["可萨汗国控制伏尔加—高加索商路，与拜占庭结盟对抗阿拉伯，上层改信犹太教。皇帝君士坦丁五世娶可萨公主，其子利奥四世绰号“可萨人”。", "The Khazars control the Volga–Caucasus trade, ally with Byzantium against the Arabs and adopt Judaism. Constantine V marries a Khazar princess; their son Leo IV is nicknamed 'the Khazar'."]],
      [["约895", "c. 895"], ["乌古斯人和可萨人把佩切涅格人挤向西方，佩切涅格人又把马扎尔人赶出黑海北岸，马扎尔人进入潘诺尼亚。", "Pushed by the Oghuz and Khazars, the Pechenegs move west and drive the Magyars into Pannonia."]],
      [["965–969", "965–969"], ["基辅大公斯维亚托斯拉夫攻灭可萨汗国。", "Sviatoslav of Kiev destroys the Khazar Khaganate."]],
      [["9–11世纪", "9th–11th c."], ["佩切涅格人占据第聂伯河到多瑙河之间的草原。拜占庭常付钱让他们牵制罗斯和保加利亚；972年他们伏杀斯维亚托斯拉夫。", "The Pechenegs hold the steppe between the Dnieper and Danube. Byzantium pays them to keep the Rus' and Bulgars in check; in 972 they kill Sviatoslav."]],
      [["1091", "1091"], ["莱布尼翁之战：阿莱克修斯一世联合库曼人，几乎全歼入侵色雷斯的佩切涅格人。", "At Levounion, Alexios I and his Cuman allies all but annihilate the Pechenegs."]]
    ]
  },
  {
    id: "cuman", name: ["库曼 / 钦察", "Cumans / Kipchaks"], era: ["11–14世纪", "11th–14th c."], fam: "tu",
    lede: ["库曼人是突厥语民族在欧洲草原上的最后一波主角。他们被蒙古打散后，分别流入匈牙利、格鲁吉亚、埃及和金帐汗国。",
      "The Cumans were the last great Turkic people of the European steppe. Scattered by the Mongols, they ended up in Hungary, Georgia, Egypt and the Golden Horde."],
    polities: [
      Y(["钦察 / 库曼诸部", "Kipchak–Cuman tribes"], ["约1200", "c. 1200"], "tu", S.KIPCHAK, [62, 49.6], ["许多互不统属的部落联盟，没有统一的国家。", "Many separate tribal unions, never a single state."]),
      Y(["罗斯诸公国", "Rus' principalities"], ["约1200", "c. 1200"], "sed", S.RUSPRINC, [33, 54.5], ["基辅罗斯分裂后的诸公国，与库曼人时战时和。", "The principalities left after Kievan Rus' fragmented; they fought and intermarried with the Cumans."]),
      Y(["匈牙利王国", "Kingdom of Hungary"], ["约1200", "c. 1200"], "sed", S.MAGYAR, [20, 47.2], ["1239年接纳库曼汗科滕的部众。", "Took in Köten's Cumans in 1239."]),
      pByz(["约1180", "c. 1180"], S.BYZ1180, [23, 40.2]),
      Y(["格鲁吉亚王国", "Kingdom of Georgia"], ["约1200", "c. 1200"], "sed", S.GEORGIA, [43.8, 41.9], ["借助库曼雇佣军进入黄金时代。", "Its golden age was built partly on Cuman soldiers."]),
      Y(["阿尤布埃及", "Ayyubid Egypt"], ["约1200", "c. 1200"], "sed", S.EGYPT, [30.5, 27.5], ["萨拉丁建立的王朝，1250年被马木留克取代。", "Saladin's dynasty, overthrown by its Mamluks in 1250."])
    ],
    routes: [
      { f: "tu", pts: [[77, 52], [70, 50], [62, 48.8], [52, 48.6], [44, 48.2], [37.6, 47.3], [32, 47.2], [27, 46.4], [20.2, 46.9]] },
      { f: "tu", pts: [[44, 48.2], [44.5, 44.5], [44.8, 41.7]] },
      { f: "tu", pts: [[28.3, 45.8], [27.2, 43.5], [26.2, 40.85]] },
      { f: "tu", dash: true, pts: [[33.5, 45.2], [31.5, 42.5], [28.5, 37], [31.24, 30.04]] }
    ],
    places: [
      P("额尔齐斯河", "Irtysh", 77, 52, "l", ["钦察人的起点", "where the Kipchaks began"], ["钦察人最初活动在额尔齐斯河和哈萨克草原北部，属于基马克联盟。", "The Kipchaks first appear on the Irtysh and the northern Kazakh steppe, as part of the Kimek confederation."]),
      P("卡尔卡河", "Kalka", 37.6, 47.3, "t", ["1223 败于蒙古", "1223 defeat by Mongols"], ["1223年哲别、速不台在此击败罗斯与库曼联军，这是蒙古人与欧洲人的第一次交战。", "In 1223 Jebe and Subutai beat a Rus'-Cuman army here: the first battle between Mongols and Europeans."], 1),
      P("匈牙利", "Hungary", 20.2, 46.9, "t", ["1239 科滕投奔", "1239 Köten arrives"], ["1239年汗科滕率约四万户投奔匈牙利国王贝拉四世，并皈依天主教。", "In 1239 Köten brought some 40,000 households to King Béla IV and converted to Catholicism."]),
      P("格鲁吉亚", "Georgia", 44.8, 41.7, "r", ["1118 迁入约四万户", "1118 c. 40,000 families"], ["大卫四世娶库曼汗之女，招募其部众为常备军，格鲁吉亚由此进入黄金时代。", "David IV married a Cuman khan's daughter and hired his people as a standing army, opening Georgia's golden age."]),
      P("特尔诺沃", "Tarnovo", 25.6, 43.08, "l", ["1185 第二保加利亚", "1185 Second Bulgaria"], ["第二保加利亚帝国的都城。阿森王朝依靠库曼骑兵，1205年在阿德里安堡击败并俘虏拉丁皇帝鲍德温一世。", "Capital of the Second Bulgarian Empire. With Cuman cavalry the Asen tsars defeated and captured the Latin emperor Baldwin I at Adrianople in 1205."]),
      P("莱布尼翁", "Levounion", 26.2, 40.85, "b", ["1091", "1091"], ["库曼人与拜占庭联手消灭佩切涅格人。", "Cumans and Byzantines together destroyed the Pechenegs."], 1),
      P("开罗", "Cairo", 31.24, 30.04, "r", ["1250 马木留克王朝", "1250 Mamluk Sultanate"], ["马木留克王朝的都城。拜巴尔斯等苏丹生于钦察草原，少年时被卖为奴隶。", "The Mamluk capital. Sultans such as Baybars were born on the Kipchak steppe and sold as boys."])
    ],
    steps: [
      [["10–11世纪", "10th–11th c."], ["钦察人从额尔齐斯河一带向西扩张。西部的一支，拜占庭和拉丁文献叫“库曼”，罗斯人叫“波洛伏齐”。", "The Kipchaks spread west from the Irtysh. Their western branch is called Cumans by Byzantines and Latins and Polovtsy by the Rus'."]],
      [["1060年代", "1060s"], ["控制从伏尔加河到多瑙河的大草原，波斯语文献称之为“钦察草原”（Dasht-i Kipchak）。", "They hold the steppe from the Volga to the Danube, known in Persian as the Dasht-i Kipchak."]],
      [["1091", "1091"], ["应阿莱克修斯一世之请参加莱布尼翁之战，帮助拜占庭消灭佩切涅格人。", "At Alexios I's request they help destroy the Pechenegs at Levounion."]],
      [["1118–1121", "1118–1121"], ["格鲁吉亚国王大卫四世招募约四万户库曼人为常备军，1121年迪德戈里之战大胜塞尔柱联军。", "David IV of Georgia settles about 40,000 Cuman families as a standing army and crushes a Seljuk coalition at Didgori in 1121."]],
      [["1185", "1185"], ["罗斯伊戈尔王公远征库曼失败，这就是《伊戈尔远征记》的故事；同年库曼人支持阿森兄弟起兵，建立第二保加利亚帝国。", "Prince Igor's failed raid on the Cumans inspires the Tale of Igor's Campaign; the same year Cumans back the Asen brothers' revolt that creates the Second Bulgarian Empire."]],
      [["1223", "1223"], ["卡尔卡河之战，罗斯—库曼联军被蒙古的哲别、速不台击败。", "At the Kalka, a Rus'-Cuman army is beaten by Jebe and Subutai."]],
      [["1239–1241", "1239–1241"], ["汗科滕率四万户投奔匈牙利，1241年在佩斯被杀。匈牙利的库曼人后来逐渐融合，国王拉斯洛四世（母亲是库曼人）绰号“库曼人”。", "Köten leads 40,000 households into Hungary and is murdered at Pest in 1241. Hungary's Cumans gradually assimilate; King Ladislaus IV, whose mother was Cuman, is called 'the Cuman'."]],
      [["1250", "1250"], ["大批钦察少年被卖到埃及当奴隶兵（马木留克），他们建立马木留克王朝；1260年在阿音扎鲁特击败蒙古军的，正是这些钦察出身的将领。", "Kipchak boys sold to Egypt as slave soldiers seize power and found the Mamluk Sultanate; in 1260 these same Kipchak commanders defeat the Mongols at Ain Jalut."]]
    ]
  },
  {
    id: "mongol", name: ["蒙古与“鞑靼”", "Mongols & 'Tatars'"], era: ["12–16世纪", "12th–16th c."], fam: "mo",
    lede: ["“鞑靼”原本是被成吉思汗消灭的一个部落，却成了整个蒙古帝国在欧洲的代名词，最后又落到了说突厥语的伏尔加和克里米亚居民身上。下方的“蒙古西征”和“四大汗国”栏目有更详细的地图。",
      "'Tatar' was originally a tribe destroyed by Chinggis Khan. It became Europe's name for the whole Mongol Empire, and finally settled on the Turkic-speaking people of the Volga and Crimea. The sections on the western campaigns and the four khanates below go into more detail."],
    polities: [
      Y(["元", "Yuan"], ["约1300", "c. 1300"], "mo", S.YUAN, [112, 44], ["大汗直辖的宗主国。", "The Great Khan's own realm."]),
      Y(["金帐汗国", "Golden Horde"], ["约1300", "c. 1300"], "mo", S.GOLDEN, [56, 49], ["术赤后裔的汗国，居民以钦察突厥人为主。", "The Jochid khanate; most of its people were Kipchak Turks."]),
      Y(["伊儿汗国", "Ilkhanate"], ["约1300", "c. 1300"], "mo", S.ILKHAN, [53, 33], ["旭烈兀后裔统治伊朗，1295年皈依伊斯兰。", "Hülegü's descendants ruled Iran and converted to Islam in 1295."]),
      Y(["察合台汗国", "Chagatai Khanate"], ["约1300", "c. 1300"], "mo", S.CHAGATAI, [75, 40.5], ["统治河中和天山南北。", "Ruled Transoxiana and the lands around the Tian Shan."]),
      Y(["马木留克苏丹国", "Mamluk Sultanate"], ["约1300", "c. 1300"], "tu", S.MAMLUK, [30.5, 27.5], ["钦察出身的军人政权，蒙古在西南方向的克星。", "The Kipchak-born soldier state that stopped the Mongols in the southwest."]),
      Y(["罗斯诸公国", "Rus' principalities"], ["向金帐纳贡", "tributary to the Horde"], "sed", S.RUSPRINC, [35, 56.3], ["向金帐汗国称臣纳贡约两百四十年。", "Paid tribute to the Golden Horde for some 240 years."])
    ],
    routes: [
      { f: "mo", pts: [[110.5, 48.8], [114, 44], [116.4, 39.9]] },
      { f: "mo", pts: [[110.5, 48.8], [102.83, 47.2], [92, 46.5], [80, 44], [72, 41.5], [66.97, 39.65]] },
      { f: "mo", pts: [[66.97, 39.65], [58, 37.5], [52, 36.8], [47, 39.5], [45, 43], [41, 46.5], [37.6, 47.3]] },
      { f: "mo", pts: [[102.83, 47.2], [88, 49.5], [72, 49.5], [58, 48], [47.1, 46.9], [40, 49], [30.52, 50.45], [24, 49], [20.9, 47.95]] },
      { f: "mo", pts: [[66.97, 39.65], [61.83, 37.66], [52, 35.5], [47, 34.5], [44.37, 33.31], [38.5, 34.5], [35.4, 32.55]] },
      { f: "mo", pts: [[116.4, 39.9], [117.5, 35], [118.8, 32.05], [120.15, 30.27]] }
    ],
    places: [
      P("呼伦湖", "Lake Hulun", 117.4, 48.95, "r", ["塔塔儿部故地", "Tatar tribe's land"], ["塔塔儿部的游牧地，他们与金朝结盟对付蒙古诸部。", "Grazing land of the Tatar tribe, allies of Jin China against the Mongols."]),
      P("斡难河", "Onon", 110.5, 48.8, "t", ["1206 成吉思汗即位", "1206 Chinggis proclaimed"], ["1206年在斡难河源头召开忽里勒台，铁木真被推举为成吉思汗。", "At the 1206 kurultai near the source of the Onon, Temüjin was proclaimed Chinggis Khan."]),
      P("哈拉和林", "Karakorum", 102.83, 47.2, "b", ["帝国都城", "imperial capital"], ["窝阔台1235年建城为都，各国使节和商人云集于此。", "Built as capital by Ögedei in 1235; envoys and merchants came from across Eurasia."]),
      P("中都 / 大都", "Zhongdu / Dadu", 116.4, 39.9, "r", ["1215 攻陷 · 1271 定都", "1215 taken · 1271 capital"], ["1215年蒙古攻陷金中都；忽必烈在附近新建大都，即今北京。", "The Mongols took the Jin capital in 1215; Kublai built Dadu beside it, today's Beijing."], 1),
      P("撒马尔罕", "Samarkand", 66.97, 39.65, "b", ["1220", "1220"], ["1220年被攻陷，城中工匠被大量迁往蒙古和中国。", "Taken in 1220; many of its craftsmen were moved to Mongolia and China."], 1),
      P("卡尔卡河", "Kalka", 37.6, 47.3, "t", ["1223", "1223"], ["1223年蒙古人与罗斯人的第一次交战。", "The first battle between the Mongols and the Rus', 1223."], 1),
      P("萨莱", "Sarai", 47.1, 46.9, "b", ["金帐汗国都城", "Golden Horde capital"], ["金帐汗国都城，位于伏尔加河下游，是丝路北线的贸易中心。", "Capital of the Golden Horde on the lower Volga, a hub of the northern Silk Road."]),
      P("基辅", "Kiev", 30.52, 50.45, "t", ["1240", "1240"], ["1240年12月被攻陷，罗斯的政治重心此后北移。", "Fell in December 1240; the centre of Rus' politics moved north afterwards."], 1),
      P("莫希", "Mohi", 20.9, 47.95, "t", ["1241", "1241"], ["1241年拔都与速不台在此大败匈牙利军，国王贝拉四世逃往亚得里亚海岸。", "In 1241 Batu and Subutai crushed the Hungarian army; King Béla IV fled to the Adriatic."], 1),
      P("巴格达", "Baghdad", 44.37, 33.31, "b", ["1258", "1258"], ["1258年旭烈兀攻陷巴格达，处死末代哈里发，阿拔斯王朝灭亡。", "Hülegü took Baghdad in 1258 and executed the last caliph, ending the Abbasid Caliphate."], 1),
      P("阿音扎鲁特", "Ain Jalut", 35.4, 32.55, "l", ["1260 败于马木留克", "1260 Mamluk victory"], ["1260年马木留克军击败蒙古留守部队，蒙古在西南方向的扩张就此止步。", "In 1260 the Mamluks beat the Mongol force left in Syria, ending Mongol expansion to the southwest."], 1),
      P("临安", "Lin'an", 120.15, 30.27, "r", ["1276", "1276"], ["1276年南宋都城投降。", "The Southern Song capital surrendered in 1276."], 1),
      P("喀山", "Kazan", 49.1, 55.8, "r", ["喀山汗国 1438–1552", "Kazan Khanate 1438–1552"], ["金帐汗国解体后的汗国之一，1552年被伊凡四世攻灭，至今仍是伏尔加鞑靼人的中心。", "A successor khanate of the Golden Horde, conquered by Ivan IV in 1552; still the centre of the Volga Tatars."]),
      P("克里米亚", "Crimea", 33.86, 44.75, "l", ["克里米亚汗国 1441–1783", "Crimean Khanate 1441–1783"], ["克里米亚汗国曾是奥斯曼的藩属，1783年被俄国吞并；1944年克里米亚鞑靼人遭斯大林整体流放。", "The Crimean Khanate was an Ottoman vassal until Russia annexed it in 1783; in 1944 Stalin deported the whole Crimean Tatar people."])
    ],
    steps: [
      [["8世纪", "8th c."], ["后突厥的碑文里已经出现“三十姓鞑靼”，指蒙古高原东部的部落群。", "Turkic inscriptions already mention the 'Thirty Tatars', tribes of the eastern Mongolian plateau."]],
      [["12世纪", "12th c."], ["塔塔儿部在呼伦贝尔一带，与金朝结盟对付其他部落，并毒杀了铁木真的父亲也速该。", "The Tatar tribe, allied with Jin China, poisons Temüjin's father Yesügei."]],
      [["1196–1202", "1196–1202"], ["铁木真先协同金军击败塔塔儿，1202年将其几乎全部消灭。", "Temüjin defeats the Tatars alongside the Jin, then almost exterminates them in 1202."]],
      [["1206", "1206"], ["斡难河畔的忽里勒台（大会）上，铁木真被推举为成吉思汗。", "At a kurultai on the Onon, Temüjin is proclaimed Chinggis Khan."]],
      [["1215–1227", "1215–1227"], ["攻陷金中都；1219–1221年西征花剌子模；1223年哲别、速不台在卡尔卡河击败罗斯与库曼联军；1227年灭西夏。", "The Mongols take the Jin capital, conquer Khwarazm (1219–21), beat the Rus' and Cumans at the Kalka (1223) and destroy Xi Xia (1227)."]],
      [["1236–1242", "1236–1242"], ["拔都西征：1240年攻陷基辅，1241年在莫希大败匈牙利。随后建立金帐汗国，都城萨莱。", "Batu's campaign: Kiev falls in 1240, Hungary is crushed at Mohi in 1241. The Golden Horde is set up with its capital at Sarai."]],
      [["1258–1260", "1258–1260"], ["旭烈兀攻陷巴格达，阿拔斯王朝灭亡；1260年蒙古军在阿音扎鲁特被马木留克击败。", "Hülegü sacks Baghdad; in 1260 the Mamluks defeat the Mongols at Ain Jalut."]],
      [["1271–1279", "1271–1279"], ["忽必烈定国号“大元”，1276年取临安，1279年灭南宋。", "Kublai proclaims the Yuan dynasty and completes the conquest of the Song in 1279."]],
      [["15世纪以后", "after 1400"], ["金帐汗国分裂为喀山、克里米亚、阿斯特拉罕等汗国。这些汗国的居民说钦察突厥语，被称为“鞑靼人”，这个名称一直沿用到今天。", "The Golden Horde breaks into the khanates of Kazan, Crimea, Astrakhan and others. Their Kipchak-speaking people are called Tatars, a name they still use."]]
    ]
  },
  {
    id: "khitan", name: ["契丹与西辽", "Khitans & Qara Khitai"], era: ["10–13世纪", "10th–13th c."], fam: "mo",
    lede: ["契丹人说的是一种与蒙古语有亲缘关系的语言。辽亡后，一支契丹人在中亚建立西辽，让“契丹”变成了俄语里“中国”的名字。",
      "The Khitans spoke a language related to Mongolian. After the Liao fell, a Khitan group founded the Qara Khitai in Central Asia, which is why 'Khitai' became the Russian word for China."],
    polities: [
      Y(["辽", "Liao"], ["约1100", "c. 1100"], "mo", S.LIAO, [120, 46.5], ["契丹建立，统治草原与燕云农耕区。", "The Khitan state, ruling both steppe and the farmland around Beijing."]),
      Y(["北宋", "Northern Song"], ["约1100", "c. 1100"], "sed", S.SONGN, [111, 29], ["1004年与辽订立澶渊之盟。", "Made peace with the Liao at Chanyuan in 1004."]),
      Y(["西夏", "Xi Xia"], ["约1100", "c. 1100"], "st", S.XIXIA, [101.5, 38.8], ["党项建立，夹在宋、辽之间。", "The Tangut state, wedged between Song and Liao."]),
      Y(["西辽", "Qara Khitai"], ["约1141", "c. 1141"], "mo", S.QARAKHITAI, [77, 44.6], ["耶律大石在中亚建立，统治突厥穆斯林近百年。", "Founded by Yelü Dashi in Central Asia; ruled Turkic Muslims for nearly a century."])
    ],
    routes: [
      { f: "mo", pts: [[119.2, 43.97], [124, 44.3], [129.6, 44]] },
      { f: "mo", pts: [[119.2, 43.97], [117.5, 41.5], [116.4, 39.9], [115, 35.75]] },
      { f: "mo", pts: [[111.5, 41], [107, 44.5], [104, 47.6], [95, 47], [88, 46.5], [83.6, 46.6], [79, 44.3], [75.25, 42.75], [71, 41], [67, 39.9]] }
    ],
    places: [
      P("上京临潢府", "Shangjing", 119.2, 43.97, "t", ["契丹建国之地", "first Liao capital"], ["今内蒙古巴林左旗，辽朝的第一座都城。", "In modern Bairin Left Banner, Inner Mongolia; the first Liao capital."]),
      P("渤海国", "Balhae", 129.6, 44, "b", ["926 被灭", "destroyed 926"], ["靺鞨人建立的国家，号称“海东盛国”，926年被辽所灭。", "A Mohe kingdom known as 'the flourishing land east of the sea', destroyed by the Liao in 926."], 1),
      P("燕京", "Yanjing", 116.4, 39.9, "r", ["938 得燕云十六州", "938 Sixteen Prefectures"], ["今北京，辽的南京。北京第一次成为北方王朝的都城之一。", "Modern Beijing, the Liao Southern Capital: the city's first time as a dynastic capital."]),
      P("澶州", "Chanzhou", 115, 35.75, "r", ["1004 澶渊之盟", "1004 Treaty of Chanyuan"], ["1004年辽军南下至此，宋真宗亲征，双方订立和约。", "In 1004 the Liao army reached here; Emperor Zhenzong came in person and peace was made."], 1),
      P("夹山", "Jiashan", 111.5, 41, "b", ["1124 耶律大石出走", "1124 Yelü Dashi leaves"], ["辽末天祚帝曾避难于此，耶律大石从这里率部出走。", "The last Liao emperor hid here; Yelü Dashi led his followers out from here."]),
      P("可敦城", "Kedun", 104, 47.6, "t", ["漠北集结", "rallying point"], ["辽在漠北的军事据点，耶律大石在此召集各部，得到七州十八部的支持。", "A Liao garrison in Mongolia where Yelü Dashi won the support of seven prefectures and eighteen tribes."]),
      P("叶密立", "Emil", 83.6, 46.6, "t", ["西进中亚", "heading west"], ["今新疆额敏，耶律大石在此筑城，聚集部众西进。", "Modern Emin in Xinjiang, where Yelü Dashi built a town and gathered his forces."]),
      P("八剌沙衮", "Balasagun", 75.25, 42.75, "b", ["西辽都城", "Qara Khitai capital"], ["今吉尔吉斯托克马克附近，原为喀喇汗王朝的城市，西辽改称虎思斡耳朵。", "Near Tokmok, Kyrgyzstan; a former Karakhanid city that the Qara Khitai renamed Quz Ordu."]),
      P("卡特万", "Qatwan", 67, 39.9, "b", ["1141 大败塞尔柱", "1141 Seljuks routed"], ["1141年西辽在撒马尔罕附近大败塞尔柱苏丹桑贾尔，控制了河中地区。", "In 1141 the Qara Khitai routed the Seljuk sultan Sanjar near Samarkand and took Transoxiana."], 1)
    ],
    steps: [
      [["4–6世纪", "4th–6th c."], ["契丹与库莫奚被认为出自东部鲜卑宇文部的余众，游牧于西拉木伦河流域。", "The Khitans are thought to descend from the Yuwen Xianbei and roam the Xar Moron valley."]],
      [["907 / 916", "907 / 916"], ["耶律阿保机任可汗，916年称帝；920年创制契丹大字，之后又有契丹小字。", "Abaoji becomes khagan and in 916 emperor; Khitan large script is created in 920, then a small script."]],
      [["926 / 938", "926 / 938"], ["灭渤海国；后晋石敬瑭割让燕云十六州，辽控制了长城以南的农耕区。", "The Liao conquer Balhae and receive the Sixteen Prefectures south of the Great Wall."]],
      [["1004", "1004"], ["与北宋订立澶渊之盟，宋每年给辽岁币，此后两国维持了一百多年的和平。", "The Treaty of Chanyuan with Song brings over a century of peace in exchange for annual payments."]],
      [["制度", "Government"], ["辽实行“南北面官”：北面官按部族传统管理契丹等游牧民，南面官按汉制治理农耕州县。", "The Liao run a dual administration: a Northern branch for nomads by tribal custom, a Southern branch for farmers on the Chinese model."]],
      [["1125", "1125"], ["天祚帝被金军俘获，辽亡。", "The last Liao emperor is captured by the Jin; the Liao end."]],
      [["1124–1141", "1124–1141"], ["耶律大石率部北走可敦城，再西进中亚，以八剌沙衮为都建立西辽（哈喇契丹）。1141年在卡特万大败塞尔柱苏丹桑贾尔，消息传到欧洲，演变成“东方基督教君主约翰长老”的传说。", "Yelü Dashi leads his people north and then west, founding the Qara Khitai at Balasagun. His 1141 victory over the Seljuk sultan reaches Europe as the legend of Prester John."]],
      [["1218", "1218"], ["西辽亡于蒙古。“契丹”一词变成了俄语里的“中国”（Китай），英语古称 Cathay 也由此而来。", "The Mongols destroy the Qara Khitai. 'Khitan' survives as Russian Kitai (China) and English 'Cathay'."]]
    ]
  },
  {
    id: "jurchen", name: ["女真与满洲", "Jurchens & Manchus"], era: ["12–17世纪", "12th–17th c."], fam: "tg",
    lede: ["女真属于通古斯语族，和契丹、蒙古不是一个语言家族。他们两次入主中原：一次是金，一次是清。",
      "The Jurchens spoke a Tungusic language, unrelated to Khitan or Mongolian. They conquered northern China twice: as the Jin, and again as the Qing."],
    polities: [
      Y(["金", "Jin"], ["约1142", "c. 1142"], "tg", S.JIN, [117.5, 42.5], ["女真建立，1125年灭辽、1127年灭北宋。", "The Jurchen state; destroyed the Liao in 1125 and the Northern Song in 1127."]),
      Y(["南宋", "Southern Song"], ["约1142", "c. 1142"], "sed", S.SONGS, [111, 27.5], ["1141年与金以淮河为界。", "Bordered the Jin along the Huai River from 1141."]),
      Y(["西夏", "Xi Xia"], ["约1142", "c. 1142"], "st", S.XIXIA, [101.5, 38.8], ["党项建立，后被蒙古所灭。", "The Tangut state, later destroyed by the Mongols."]),
      Y(["草原诸部", "Steppe tribes"], ["约1150", "c. 1150"], "mo", S.STEPPE1150, [103, 47], ["蒙古、塔塔儿、克烈、乃蛮等部，金朝挑动它们互相攻伐。", "Mongols, Tatars, Keraits, Naimans and others; the Jin played them off against each other."])
    ],
    routes: [
      { f: "tg", pts: [[126.97, 45.5], [123.5, 43], [119.5, 41], [116.4, 39.9], [115, 37], [114.35, 34.8]] },
      { f: "tg", dash: true, pts: [[114.35, 34.8], [117, 33], [119.4, 32.4], [120.15, 30.27]] },
      { f: "tg", pts: [[114.35, 34.8], [114.03, 33]] },
      { f: "tg", pts: [[124.83, 41.7], [123.43, 41.8], [120.5, 40.8], [116.4, 39.9]] }
    ],
    places: [
      P("会宁府", "Huining", 126.97, 45.5, "r", ["1115 金朝建立", "1115 Jin founded"], ["今哈尔滨阿城，金朝第一座都城。", "Modern Acheng near Harbin, the first Jin capital."]),
      P("中都 / 北京", "Zhongdu / Beijing", 116.4, 39.9, "l", ["1153 迁都 · 1644 清入关", "1153 Jin capital · 1644 Qing"], ["1153年金迁都燕京，称中都；1644年清军入关后定都北京。", "The Jin moved their capital here in 1153; the Qing made Beijing their capital in 1644."]),
      P("汴京", "Bianjing", 114.35, 34.8, "l", ["1127 靖康之变", "1127 fall of Kaifeng"], ["北宋都城开封，1127年被金攻破，徽、钦二帝被掳北去。", "The Northern Song capital Kaifeng fell in 1127; two emperors were carried off north."], 1),
      P("蔡州", "Caizhou", 114.03, 33, "b", ["1234 金亡", "1234 end of Jin"], ["今河南汝南，金哀宗在此自尽，金亡。", "Modern Runan, Henan; the last Jin emperor killed himself here."], 1),
      P("临安", "Lin'an", 120.15, 30.27, "r", ["南宋行在", "Song 'temporary' capital"], ["今杭州，南宋称为“行在”，名义上一直是临时都城。", "Modern Hangzhou, officially only the Southern Song's 'temporary residence'."]),
      P("赫图阿拉 · 盛京", "Hetu Ala · Mukden", 124.83, 41.7, "r", ["1616 后金 · 1625 迁沈阳", "1616 Later Jin · 1625 Shenyang"], ["努尔哈赤在赫图阿拉称汗，1625年迁都沈阳（盛京）。", "Nurhaci proclaimed himself khan at Hetu Ala; the capital moved to Shenyang (Mukden) in 1625."])
    ],
    steps: [
      [["10–11世纪", "10th–11th c."], ["女真人出自黑水靺鞨，渔猎兼农牧，长期臣属于辽。", "The Jurchens, descended from the Heishui Mohe, hunt, fish and farm as Liao subjects."]],
      [["1114–1115", "1114–1115"], ["完颜阿骨打起兵反辽，1115年称帝，国号金。", "Aguda of the Wanyan clan rebels and in 1115 proclaims the Jin dynasty."]],
      [["1120–1125", "1120–1125"], ["与北宋订立“海上之盟”夹攻辽，1125年辽亡。", "An alliance with the Song against the Liao; the Liao fall in 1125."]],
      [["1127", "1127"], ["攻破汴京，掳走徽宗、钦宗（靖康之变），北宋灭亡。金军还一度渡江追击到浙江。", "The Jin take Kaifeng and carry off two Song emperors; the Northern Song ends."]],
      [["1141", "1141"], ["与南宋订立绍兴和议，以淮河—大散关为界。", "Peace with the Southern Song fixes the border on the Huai River."]],
      [["1153", "1153"], ["海陵王迁都燕京，改称中都。女真人以“猛安谋克”编组，既是军事单位也是社会组织。", "The capital moves to Yanjing (Beijing). Jurchens are organised in meng'an-mouke units, both military and social."]],
      [["1214–1234", "1214–1234"], ["受蒙古压迫南迁汴京；1234年蒙宋联军攻破蔡州，金亡。", "Pressed by the Mongols the Jin retreat to Kaifeng; a Mongol-Song army ends the dynasty in 1234."]],
      [["1616–1644", "1616–1644"], ["明代女真分为建州、海西、野人三部。努尔哈赤1616年建后金；皇太极1635年改族名为“满洲”，1636年改国号为清；1644年入关。", "Nurhaci founds the Later Jin in 1616; Hong Taiji renames the people Manchu in 1635 and the state Qing in 1636; the Qing enter Beijing in 1644."]]
    ]
  }
];

// chain reactions shown in the overview panel
export const CHAINS = [
  { ch: "xiongnu", zh: ["匈奴崛起", "月氏被逐出河西", "月氏南下大夏，后建贵霜帝国"], en: ["Xiongnu rise", "Yuezhi driven from Gansu", "Yuezhi move to Bactria and later found the Kushan Empire"] },
  { ch: "xiongnu", zh: ["匈人进入草原西部", "哥特人渡过多瑙河", "376年后西罗马陷入危机"], en: ["Huns reach the western steppe", "Goths cross the Danube", "the Western Roman crisis after 376"] },
  { ch: "rouran", zh: ["突厥灭柔然", "阿瓦尔人西逃", "拜占庭的巴尔干防线承压"], en: ["Turks destroy the Rouran", "Avars flee west", "Byzantium's Balkan frontier under pressure"] },
  { ch: "west", zh: ["乌古斯、可萨挤压", "佩切涅格人西迁", "马扎尔人进入潘诺尼亚，建立匈牙利"], en: ["Oghuz and Khazar pressure", "Pechenegs move west", "Magyars enter Pannonia and found Hungary"] },
  { ch: "khitan", zh: ["金灭辽", "耶律大石西走", "西辽击败塞尔柱，约翰长老传说传入欧洲"], en: ["Jin destroys the Liao", "Yelü Dashi goes west", "Qara Khitai defeat the Seljuks; the Prester John legend reaches Europe"] },
  { ch: "cuman", zh: ["蒙古击败库曼", "钦察少年被卖到埃及", "马木留克掌权，1260年击败蒙古"], en: ["Mongols defeat the Cumans", "Kipchak boys sold into Egypt", "Mamluks take power and beat the Mongols in 1260"] }
];
