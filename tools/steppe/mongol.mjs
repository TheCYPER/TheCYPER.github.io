import { S } from "./shapes.mjs";
import { P, Y } from "./mapdata.mjs";
// route kinds: default = Mongol army march; k:"flow" = people displaced / moving; k:"desc" = state succession (dotted)

const KIPCHAK = Y(["钦察 / 库曼诸部", "Kipchak–Cuman tribes"], ["1218", "1218"], "tu", S.KIPCHAK, [62, 49.6], ["分散的部落联盟，控制伏尔加河到多瑙河的草原。", "Loose tribal unions holding the steppe from the Volga to the Danube."]);
const RUS = Y(["罗斯诸公国", "Rus' principalities"], ["1235", "1235"], "sed", S.RUSPRINC, [31, 57.3], ["互相攻伐的十几个公国，没有统一的抵抗。", "A dozen feuding principalities that never united against the Mongols."]);
const VB = Y(["伏尔加保加尔", "Volga Bulgaria"], ["1235", "1235"], "tu", S.VOLGABULG, [49.8, 56.7], ["伏尔加河中游的伊斯兰商业国家，第二次西征的第一个目标。", "A Muslim trading state on the middle Volga, the first target of the second campaign."]);
const GEO = Y(["格鲁吉亚王国", "Kingdom of Georgia"], ["1220", "1220"], "sed", S.GEORGIA, [43.8, 41.9], ["女王鲁苏丹统治下，先后遭蒙古和花剌子模打击。", "Under Queen Rusudan, hit first by the Mongols and then by the Khwarazmians."]);
const RUM = Y(["罗姆苏丹国", "Sultanate of Rum"], ["1220", "1220"], "tu", S.RUM, [36, 39.6], ["此时正处于鼎盛；1243年克塞山之战后沦为蒙古藩属。", "At its height in 1220; became a Mongol vassal after Köse Dağ in 1243."]);
const ABB = Y(["阿拔斯哈里发", "Abbasid Caliphate"], ["1250", "1250"], "sed", S.ABBASID, [46.8, 31], ["伊斯兰世界名义上的领袖，实际只控制伊拉克。", "Nominal head of the Islamic world, by now ruling little beyond Iraq."]);
const DEL = Y(["德里苏丹国", "Delhi Sultanate"], ["1220", "1220"], "tu", S.DELHI, [80.5, 25.5], ["突厥奴隶军人建立的王朝，成为中亚和伊朗难民的避风港。", "Founded by Turkic slave soldiers; a refuge for people fleeing Central Asia and Iran."]);

export const CAMPAIGNS = [
  {
    id: "c1", box: [33, 29, 82, 55], name: ["第一次西征", "First campaign"], era: ["1219–1225", "1219–1225"], fam: "mo",
    lede: ["导火索是1218年的讹答剌事件：花剌子模守将杀死蒙古派来的商队，算端摩诃末又杀了使者。成吉思汗亲率大军西征，两年内灭掉了中亚最强的花剌子模；哲别和速不台则绕里海一周，第一次与罗斯人交战。",
      "The trigger was the Otrar incident of 1218: a Khwarazmian governor killed a Mongol trade caravan, and the shah then killed Chinggis's envoy. Chinggis led his army west and destroyed Khwarazm, the strongest power in Central Asia, within two years, while Jebe and Subutai rode round the Caspian and met the Rus' for the first time."],
    polities: [
      Y(["花剌子模", "Khwarazmian Empire"], ["1218", "1218"], "tu", S.KHWAREZM, [59, 32.8], ["突厥化的伊斯兰帝国，刚吞并河中和伊朗大部，内部并不稳固。", "A Turkic-led Muslim empire that had just swallowed Transoxiana and most of Iran, and was far from stable."]),
      KIPCHAK, GEO, RUM, DEL,
      Y(["阿拔斯哈里发", "Abbasid Caliphate"], ["1218", "1218"], "sed", S.ABBASID, [45, 32.8], ["与花剌子模关系紧张，摩诃末曾计划进攻巴格达。", "On bad terms with Khwarazm; the shah had even planned to march on Baghdad."])
    ],
    routes: [
      { f: "mo", pts: [[102.8, 47.2], [92, 47.5], [84, 47.5], [76, 45.5], [70, 43.5], [68.3, 42.85]] },
      { f: "mo", pts: [[68.3, 42.85], [66, 41], [64.42, 39.77], [66.97, 39.65]] },
      { f: "mo", pts: [[68.3, 42.85], [65.5, 44.2], [61.5, 43], [60, 42.3]] },
      { f: "mo", pts: [[66.97, 39.65], [63.5, 38.5], [61.83, 37.66], [58.8, 36.2], [62.2, 34.35]] },
      { f: "mo", pts: [[66.97, 39.65], [66.9, 36.75], [67.8, 34.8], [69.3, 35], [71, 34.3], [72.2, 33.9]] },
      { f: "mo", pts: [[66.97, 39.65], [62, 37.2], [58.8, 36.2], [54.5, 36.4], [51.4, 35.6], [48.5, 34.8], [46.3, 38.1], [44.8, 41.7], [48.3, 42.06], [46, 44.2], [42, 45.8], [37.6, 47.3]] },
      { f: "mo", pts: [[37.6, 47.3], [44, 49.5], [49.5, 53.3], [58, 51], [70, 48.5], [80, 47]] },
      { f: "tu", k: "flow", pts: [[72.2, 33.9], [74.3, 31.5], [66, 29], [57, 30.3], [51.67, 32.65], [46.3, 38.1], [44.8, 41.7], [42.5, 38.75], [40.5, 38.2]] },
      { f: "tu", k: "flow", pts: [[61.83, 37.66], [56, 37.6], [50, 38.6], [44, 39.6], [39, 39.9], [33.5, 39.8], [30.2, 40]] }
    ],
    places: [
      P("讹答剌", "Otrar", 68.3, 42.85, "r", ["1218 商队被杀 · 1219 围城", "1218 caravan killed · 1219 siege"], ["1218年约四百五十人的蒙古商队在此被杀，成为西征的导火索；次年蒙古军围城五个月才攻下。", "About 450 merchants of a Mongol caravan were killed here in 1218; the next year the city held out for five months."], 1),
      P("布哈拉", "Bukhara", 64.42, 39.77, "l", ["1220", "1220"], ["1220年2月陷落，城市大部被焚。", "Fell in February 1220; most of the city burned."], 1),
      P("撒马尔罕", "Samarkand", 66.97, 39.65, "b", ["1220", "1220"], ["花剌子模的新都，1220年3月投降。", "Khwarazm's new capital, surrendered in March 1220."], 1),
      P("玉龙杰赤", "Urgench", 60, 42.3, "l", ["1221", "1221"], ["花剌子模旧都，1221年被攻破，据说蒙古人决开阿姆河堤坝淹城。", "The old Khwarazmian capital fell in 1221; the Mongols are said to have flooded it by breaking the Amu Darya dykes."], 1),
      P("梅尔夫 · 你沙不儿", "Merv · Nishapur", 60.3, 37, "b", ["1221 拖雷屠城", "1221 sacked by Tolui"], ["1221年拖雷先后攻下梅尔夫和你沙不儿，呼罗珊的城市文明遭受重创，人口长期没有恢复。", "In 1221 Tolui took Merv and Nishapur; Khorasan's cities took centuries to recover."], 1),
      P("八鲁湾", "Parwan", 69.3, 35, "t", ["1221 蒙古战败", "1221 Mongol defeat"], ["札兰丁在此击败蒙古将领失吉忽秃忽，是第一次西征中蒙古少有的败仗。", "Jalal al-Din defeated the Mongol general Shigi Qutuqu here: a rare Mongol defeat."], 1),
      P("申河", "Indus", 72.2, 33.9, "r", ["1221 札兰丁泅水逃走", "1221 Jalal al-Din escapes"], ["成吉思汗在印度河岸击败札兰丁，札兰丁策马跃入河中逃往印度。", "Chinggis beat Jalal al-Din on the Indus; the prince rode into the river and escaped to India."], 1),
      P("里海小岛", "Caspian island", 53.5, 37, "l", ["1220 摩诃末病死", "1220 the shah dies"], ["花剌子模算端摩诃末一路被哲别、速不台追击，逃到里海中的小岛上病死。", "Chased across Iran by Jebe and Subutai, Shah Muhammad died on an island in the Caspian."]),
      P("卡尔卡河", "Kalka", 37.6, 47.3, "t", ["1223", "1223"], ["哲别、速不台先用财物离间阿兰人和库曼人，再在卡尔卡河击败罗斯与库曼联军。", "Jebe and Subutai split the Alans from the Cumans with bribes, then beat the Rus'-Cuman army at the Kalka."], 1),
      P("萨马拉河湾", "Samara bend", 49.5, 53.3, "r", ["1223 据载遭伏击", "1223 reported ambush"], ["据阿拉伯史家记载，蒙古军回师途中在此被伏尔加保加尔人伏击。", "Arab historians report that the returning Mongols were ambushed here by the Volga Bulgars."], 1),
      P("科尼亚", "Konya", 32.48, 37.87, "l", ["鲁米一家落脚", "Rumi's family settles"], ["诗人鲁米一家在蒙古入侵前后离开巴尔赫，辗转多年后定居罗姆苏丹国的科尼亚。", "Around the time of the invasion the poet Rumi's family left Balkh; after years on the road they settled in Seljuk Konya."])
    ],
    steps: [
      [["1218", "1218"], ["蒙古灭西辽，与花剌子模接壤。讹答剌事件爆发。", "The Mongols conquer the Qara Khitai and now border Khwarazm. The Otrar incident follows."]],
      [["1219–1220", "1219–1220"], ["围讹答剌，随后攻下布哈拉、撒马尔罕。摩诃末不敢决战，向西逃跑。", "Otrar is besieged; Bukhara and Samarkand fall. Shah Muhammad avoids battle and flees west."]],
      [["1221", "1221"], ["攻下玉龙杰赤、梅尔夫、你沙不儿；札兰丁在八鲁湾获胜，但在申河被成吉思汗击败，逃往印度。", "Urgench, Merv and Nishapur fall. Jalal al-Din wins at Parwan but is beaten on the Indus and escapes to India."]],
      [["1220–1223", "1220–1223"], ["哲别、速不台追击摩诃末，经伊朗北部进入高加索，击败格鲁吉亚，越过打耳班，在卡尔卡河击败罗斯—库曼联军。", "Jebe and Subutai chase the shah, cross Iran, defeat Georgia, pass through Derbent and beat the Rus' and Cumans at the Kalka."]],
      [["1225", "1225"], ["成吉思汗回师蒙古。中亚并入帝国，西方草原尚未征服。", "Chinggis returns to Mongolia. Central Asia is now Mongol; the western steppe is not yet conquered."]]
    ],
    flows: [
      ["札兰丁与花剌子模残军", "Jalal al-Din and the Khwarazmian army", "先逃到印度，1224年返回伊朗，转战阿塞拜疆、格鲁吉亚，1231年札兰丁死后，残军成为雇佣兵流入叙利亚。", "Fled to India, returned to Iran in 1224, fought across Azerbaijan and Georgia; after his death in 1231 his army became mercenaries in Syria.", "tu"],
      ["呼罗珊的土库曼部落", "Turkmen tribes of Khorasan", "大批西迁到阿塞拜疆和安纳托利亚。奥斯曼人的传说说，他们的祖先卡伊部就是在这时从呼罗珊西迁的。", "Moved west in large numbers into Azerbaijan and Anatolia. Ottoman tradition says their ancestors, the Kayı, left Khorasan at this time.", "tu"],
      ["伊朗和中亚的学者、商人", "Scholars and merchants of Iran and Central Asia", "一部分西逃到罗姆苏丹国（如鲁米一家），一部分南逃到德里苏丹国。", "Some fled west to Seljuk Anatolia (like Rumi's family), others south to the Delhi Sultanate.", "ie"]
    ]
  },
  {
    id: "c2", box: [12, 39, 58, 59], name: ["第二次西征", "Second campaign"], era: ["1235–1242", "1235–1242"], fam: "mo",
    lede: ["1235年窝阔台召开忽里勒台，决定由各支宗室的长子共同出征，史称“长子西征”，名义统帅是术赤之子拔都，实际指挥是速不台。这次西征征服了伏尔加保加尔、钦察草原和罗斯，一直打到波兰和匈牙利。",
      "At the kurultai of 1235 Ögedei sent the eldest sons of each branch of the family west together. Batu, son of Jochi, was the nominal leader and Subutai the real commander. They conquered Volga Bulgaria, the Kipchak steppe and the Rus', and reached Poland and Hungary."],
    polities: [
      VB, KIPCHAK, RUS,
      Y(["阿兰人", "Alans"], ["1235", "1235"], "ie", S.ALANS, [41.2, 44.5], ["北高加索说伊朗语的民族，今奥塞梯人的祖先。", "An Iranian-speaking people of the North Caucasus, ancestors of the Ossetians."]),
      Y(["匈牙利王国", "Kingdom of Hungary"], ["1241", "1241"], "sed", S.MAGYAR, [23.2, 47], ["国王贝拉四世收留库曼人，与本国贵族矛盾激化。", "King Béla IV took in the Cumans, which angered his own nobles."]),
      Y(["波兰诸公国", "Polish duchies"], ["1241", "1241"], "sed", S.POLAND, [20.5, 53.2], ["处于分裂状态。", "Divided among rival dukes."]),
      Y(["第二保加利亚", "Second Bulgarian Empire"], ["1241", "1241"], "sed", S.BULGARIA2, [25.2, 43], ["接纳了离开匈牙利的库曼人。", "Took in Cumans leaving Hungary."]),
      Y(["尼西亚帝国", "Empire of Nicaea"], ["1241", "1241"], "sed", S.NICAEA, [29.4, 39.3], ["1204年君士坦丁堡被十字军攻占后的拜占庭流亡政权，安置了约一万名库曼人。", "The Byzantine government in exile after 1204; it settled about 10,000 Cumans."])
    ],
    routes: [
      { f: "mo", pts: [[102.8, 47.2], [88, 49.5], [72, 51], [60, 53], [52, 54.5], [50.4, 54.97]] },
      { f: "mo", pts: [[50.4, 54.97], [45, 54.8], [40.6, 54.4], [37.6, 55.75], [40.4, 56.13], [38.6, 57.9], [34.97, 57.04]] },
      { f: "mo", pts: [[34.97, 57.04], [35.78, 54.03], [38, 51], [40, 49]] },
      { f: "mo", pts: [[40, 49], [43, 46.5], [44.6, 43.6]] },
      { f: "mo", pts: [[40, 49], [35, 50.5], [31.3, 51.5], [30.52, 50.45]] },
      { f: "mo", pts: [[30.52, 50.45], [25.5, 50.7], [21.7, 50.68], [19.94, 50.06], [17.05, 51.1], [16.16, 51.2]] },
      { f: "mo", pts: [[30.52, 50.45], [25, 48.5], [23.3, 48.4], [20.9, 47.95], [19.05, 47.5]] },
      { f: "mo", pts: [[19.05, 47.5], [17, 45.8], [16.25, 43.52]] },
      { f: "mo", pts: [[19.05, 47.5], [21, 44.8], [25, 43.8], [28, 45], [35, 47], [42, 47.4], [47.1, 46.9]] },
      { f: "tu", k: "flow", pts: [[40, 48], [33, 47.5], [27, 46.8], [23.5, 47.4], [20.2, 46.9]] },
      { f: "tu", k: "flow", pts: [[20.2, 46.9], [22, 45], [24, 44], [25.6, 43.08]] },
      { f: "tu", k: "flow", pts: [[33, 46.5], [29.5, 45], [27, 42.5], [26.5, 41.7], [28, 39.8], [28.5, 38.5]] },
      { f: "tu", k: "flow", pts: [[38, 47.5], [34.95, 44.85], [29, 41.1], [27, 37], [30, 32], [31.24, 30.04]] },
      { f: "tu", k: "flow", pts: [[42, 46.5], [44, 44.6], [44.8, 41.7]] },
      { f: "ie", k: "flow", pts: [[43, 45], [44.2, 43]] },
      { f: "tu", k: "flow", pts: [[50.4, 54.97], [46, 55.8], [42, 56.2]] },
      { f: "ie", k: "flow", pts: [[30.52, 50.45], [33, 53.5], [36, 56.2]] }
    ],
    places: [
      P("比里阿耳", "Bilär", 50.4, 54.97, "r", ["1236", "1236"], ["伏尔加保加尔的都城，1236年被攻破，国家灭亡。", "Capital of Volga Bulgaria, destroyed in 1236."], 1),
      P("梁赞", "Ryazan", 40.6, 54.4, "r", ["1237", "1237"], ["1237年12月第一个被攻破的罗斯城市。", "The first Rus' city to fall, December 1237."], 1),
      P("弗拉基米尔", "Vladimir", 40.4, 56.13, "r", ["1238", "1238"], ["东北罗斯的中心，1238年2月陷落，大公家族多人遇难。", "The chief city of north-eastern Rus', taken in February 1238."], 1),
      P("科泽利斯克", "Kozelsk", 35.78, 54.03, "b", ["1238 坚守七周", "1238 seven-week siege"], ["小城科泽利斯克坚守约七周，蒙古人称之为“恶城”。", "This small town held out for about seven weeks; the Mongols called it the 'evil city'."], 1),
      P("马加斯", "Maghas", 44.6, 43.6, "r", ["1239 阿兰都城", "1239 Alan capital"], ["阿兰人的都城，约1239–1240年冬被攻破，阿兰人退入高加索山区。", "The Alan capital, taken in the winter of 1239–40; the Alans retreated into the mountains."], 1),
      P("基辅", "Kiev", 30.52, 50.45, "t", ["1240", "1240"], ["1240年12月陷落。", "Fell in December 1240."], 1),
      P("列格尼卡", "Legnica", 16.16, 51.2, "t", ["1241", "1241"], ["1241年4月9日，蒙古偏师击败西里西亚公爵亨利二世，亨利战死。", "On 9 April 1241 a Mongol detachment defeated and killed Duke Henry II of Silesia."], 1),
      P("莫希", "Mohi", 20.9, 47.95, "t", ["1241", "1241"], ["两天后，拔都和速不台在赛约河畔歼灭匈牙利主力。战前匈牙利贵族杀死了库曼汗科滕，库曼人愤而离去，匈牙利失去了最熟悉蒙古战法的盟友。", "Two days later Batu and Subutai destroyed the Hungarian army on the Sajó. Weeks before, Hungarian nobles had murdered Köten and the Cumans had left, so Hungary lost the allies who knew Mongol tactics best."], 1),
      P("特罗吉尔", "Trogir", 16.25, 43.52, "r", ["1242 贝拉四世避难", "1242 Béla's refuge"], ["合丹追击贝拉四世到亚得里亚海岸，国王躲在海岛上逃过一劫。", "Kadan chased King Béla to the Adriatic, where he escaped by staying on an island."]),
      P("萨莱", "Sarai", 47.1, 46.9, "r", ["金帐汗国都城", "Golden Horde capital"], ["西征结束后拔都在伏尔加河下游建立的都城。", "The capital Batu founded on the lower Volga after the campaign."]),
      P("克里米亚港口", "Crimean ports", 34.95, 44.85, "l", ["奴隶贸易", "slave trade"], ["被俘的钦察少年从苏达克等港口经海峡运往埃及。", "Captured Kipchak boys were shipped from ports like Sudak through the Straits to Egypt."]),
      P("开罗", "Cairo", 31.24, 30.04, "r", ["1250 马木留克掌权", "1250 Mamluks seize power"], ["阿尤布苏丹大量购买钦察奴隶兵，1250年这些奴隶兵推翻主人，建立马木留克王朝。", "The Ayyubid sultan bought Kipchak slave soldiers in bulk; in 1250 they overthrew the dynasty and founded the Mamluk Sultanate."])
    ],
    steps: [
      [["1236", "1236"], ["灭伏尔加保加尔。", "Volga Bulgaria is destroyed."]],
      [["1237–1238", "1237–1238"], ["冬季沿冰冻的河道进攻东北罗斯，攻下梁赞、弗拉基米尔，在锡季河歼灭罗斯军，春季化冻前回师草原。", "A winter campaign along frozen rivers takes Ryazan and Vladimir; the Rus' army is destroyed on the Sit; the Mongols return to the steppe before the thaw."]],
      [["1238–1239", "1238–1239"], ["横扫钦察草原，钦察首领八赤蛮被杀，科滕率部逃往匈牙利；攻下阿兰都城马加斯。", "The Kipchak steppe is swept; the chief Bachman is killed, Köten flees to Hungary, the Alan capital falls."]],
      [["1240", "1240"], ["攻下切尔尼戈夫、基辅。", "Chernigov and Kiev fall."]],
      [["1241", "1241"], ["兵分两路：一路经波兰在列格尼卡获胜，主力在莫希大败匈牙利，冬天越过结冰的多瑙河。", "Two columns: one wins at Legnica in Poland, the main army crushes Hungary at Mohi and crosses the frozen Danube in winter."]],
      [["1242", "1242"], ["窝阔台去世的消息传来，大军经塞尔维亚、保加利亚东撤。拔都留在伏尔加河下游，建立金帐汗国。", "News of Ögedei's death arrives; the army withdraws through Serbia and Bulgaria. Batu stays on the Volga and founds the Golden Horde."]]
    ],
    flows: [
      ["库曼人 → 匈牙利", "Cumans → Hungary", "科滕率约四万户投奔匈牙利。科滕遇害后部众南下保加利亚；1246年贝拉四世又把他们请回，这些人后来融入匈牙利。", "About 40,000 households under Köten. After his murder they left for Bulgaria; Béla invited them back in 1246 and they eventually became Hungarians.", "tu"],
      ["库曼人 → 拜占庭（尼西亚）", "Cumans → Byzantium (Nicaea)", "约1241年皇帝约翰三世把约一万名库曼人安置在色雷斯和小亚细亚西部，作为军事移民。", "Around 1241 Emperor John III settled about 10,000 Cumans in Thrace and western Asia Minor as soldier-colonists.", "tu"],
      ["钦察少年 → 埃及", "Kipchak boys → Egypt", "战乱让奴隶市场上的钦察人激增，他们被运到埃及成为马木留克，十年后夺取了政权。", "War flooded the slave markets with Kipchaks; shipped to Egypt as mamluks, they seized power within a decade.", "tu"],
      ["库曼人 → 格鲁吉亚、保加利亚", "Cumans → Georgia, Bulgaria", "部分库曼人南下高加索和巴尔干。", "Some Cumans moved south to the Caucasus and the Balkans.", "tu"],
      ["阿兰人 → 高加索山区", "Alans → the mountains", "阿兰人退入高加索山谷，形成今天的奥塞梯人；也有一部分随库曼人进入匈牙利（雅斯人）。", "The Alans retreated into the Caucasus valleys, becoming today's Ossetians; some went to Hungary with the Cumans (the Jász).", "ie"],
      ["保加尔人、罗斯人 → 北方", "Bulgars and Rus' → north", "伏尔加保加尔难民逃入罗斯；罗斯人口向东北森林地带集中，莫斯科后来由此崛起。", "Bulgar refugees fled into Rus'; the Rus' population shifted toward the north-eastern forests, where Moscow would later rise.", "ie"],
      ["绝大多数钦察人：留下来", "Most Kipchaks: they stayed", "大部分钦察人没有迁走，而是被编入蒙古军队，成为金帐汗国的主体人口。蒙古统治者反而在几代之后被钦察化。", "Most Kipchaks did not leave. They were drafted into the Mongol army and became the bulk of the Golden Horde's population; within a few generations their Mongol rulers spoke Kipchak.", "tu"]
    ]
  },
  {
    id: "c3", box: [28, 26, 79, 47], name: ["第三次西征", "Third campaign"], era: ["1253–1260", "1253–1260"], fam: "mo",
    lede: ["1251年蒙哥即位后，派弟弟旭烈兀西征西亚。旭烈兀先消灭了以山堡闻名的尼扎里派（阿萨辛），再攻陷巴格达，灭亡延续五百年的阿拔斯王朝，最后进入叙利亚，在阿音扎鲁特被马木留克挡住。",
      "After Möngke became Great Khan in 1251 he sent his brother Hülegü to the Middle East. Hülegü destroyed the Nizari Ismailis (the 'Assassins') in their mountain castles, sacked Baghdad and ended the 500-year Abbasid Caliphate, then entered Syria, where the Mamluks stopped him at Ain Jalut."],
    polities: [
      Y(["尼扎里派（阿萨辛）", "Nizari Ismailis"], ["1253", "1253"], "ie", S.NIZARI, [50.6, 37.7], ["以阿剌模忒等山堡为据点的什叶派分支。", "A Shi'ite movement based in mountain castles such as Alamut."]),
      ABB,
      Y(["马木留克 / 阿尤布", "Mamluks / Ayyubids"], ["1253", "1253"], "tu", S.MAMLUK, [32, 26.5], ["埃及由马木留克统治，叙利亚还在阿尤布宗室手中。", "Egypt under the Mamluks; Syria still held by Ayyubid princes."]),
      Y(["罗姆苏丹国", "Sultanate of Rum"], ["蒙古藩属", "Mongol vassal"], "tu", S.RUM, [32.5, 39.6], ["1243年克塞山之战后已是蒙古藩属。", "A Mongol vassal since Köse Dağ in 1243."]),
      Y(["奇里乞亚亚美尼亚", "Cilician Armenia"], ["1253", "1253"], "sed", S.CILICIA, [35.6, 37.9], ["与蒙古结盟的基督教小国。", "A small Christian kingdom allied with the Mongols."]),
      Y(["金帐汗国", "Golden Horde"], ["1253", "1253"], "mo", S.GOLDEN, [56, 49], ["拔都的汗国，后与旭烈兀爆发冲突。", "Batu's khanate, soon at war with Hülegü."]),
      GEO, DEL
    ],
    routes: [
      { f: "mo", pts: [[102.8, 47.2], [92, 46.2], [81, 44], [72, 42.5], [66.97, 39.65], [65, 37.5], [60, 36.8], [54.5, 36.6], [50.58, 36.44]] },
      { f: "mo", pts: [[50.58, 36.44], [48.5, 34.8], [46, 34], [44.37, 33.31]] },
      { f: "mo", pts: [[44.37, 33.31], [45.5, 36], [46.3, 38.1]] },
      { f: "mo", pts: [[46.3, 38.1], [41, 38.15], [39, 37], [37.16, 36.2], [36.3, 33.5], [35.4, 32.55]] },
      { f: "tu", pts: [[31.24, 30.04], [34, 31.2], [35.4, 32.55]] },
      { f: "mo", pts: [[47.5, 46], [46.5, 44.8], [45.5, 43.6]] },
      { f: "un", k: "flow", pts: [[44.37, 33.31], [40, 31.8], [35.5, 31], [31.24, 30.04]] },
      { f: "ie", k: "flow", pts: [[58.8, 36.2], [64, 33], [70, 31], [77.2, 28.6]] },
      { f: "tu", k: "flow", pts: [[39, 39.6], [34.5, 39.4], [30.5, 39.6]] }
    ],
    places: [
      P("阿剌模忒", "Alamut", 50.58, 36.44, "r", ["1256", "1256"], ["尼扎里派的主堡，1256年末投降，著名的藏书楼被焚毁。", "The Nizari stronghold, surrendered late in 1256; its famous library was burned."], 1),
      P("巴格达", "Baghdad", 44.37, 33.31, "b", ["1258", "1258"], ["1258年2月陷落，末代哈里发穆斯塔绥木被处死，城中大量居民遇难。", "Fell in February 1258; the last caliph, al-Musta'sim, was executed and much of the population killed."], 1),
      P("马拉盖", "Maragheh", 46.25, 37.39, "t", ["1259 天文台", "1259 observatory"], ["旭烈兀的大本营。学者纳西尔丁·图西在此建立天文台，聚集了来自中国和伊斯兰世界的学者。", "Hülegü's base, where Nasir al-Din Tusi built an observatory that drew scholars from China and the Islamic world."]),
      P("阿勒颇", "Aleppo", 37.16, 36.2, "l", ["1260", "1260"], ["1260年1月被攻破。", "Taken in January 1260."], 1),
      P("大马士革", "Damascus", 36.3, 33.5, "r", ["1260 投降", "1260 surrenders"], ["1260年3月不战而降。", "Surrendered without a fight in March 1260."]),
      P("阿音扎鲁特", "Ain Jalut", 35.4, 32.55, "l", ["1260 蒙古战败", "1260 Mongol defeat"], ["蒙哥死讯传来，旭烈兀率主力东撤，只留怯的不花带约一两万人。马木留克苏丹忽都思和拜巴尔斯在此获胜。忽都思自称是花剌子模王族之后，拜巴尔斯是钦察人：两个被蒙古赶出家园的人打败了蒙古。", "After Möngke's death Hülegü pulled most of his army east, leaving Kitbuqa with perhaps 10–20,000 men. Sultan Qutuz and Baybars won here. Qutuz claimed Khwarazmian royal descent and Baybars was a Kipchak: two men uprooted by the Mongols defeated them."], 1),
      P("捷列克河", "Terek", 45.5, 43.6, "r", ["1262–1263 蒙古内战", "1262–63 Mongol civil war"], ["信奉伊斯兰的金帐汗别儿哥与旭烈兀开战，并与马木留克结盟。", "Berke of the Golden Horde, a Muslim, went to war with Hülegü and allied with the Mamluks."], 1),
      P("开罗", "Cairo", 31.24, 30.04, "b", ["1261 哈里发复立", "1261 caliphate revived"], ["拜巴尔斯把一位阿拔斯家族的幸存者迎到开罗立为哈里发，借此提高马木留克政权的地位。", "Baybars installed a surviving Abbasid as caliph in Cairo to lend his regime legitimacy."]),
      P("德里", "Delhi", 77.2, 28.6, "r", ["难民的避风港", "refuge"], ["大批伊朗和中亚的学者、贵族南逃德里，德里苏丹国的波斯文化因此兴盛。", "Many scholars and nobles from Iran and Central Asia fled to Delhi, strengthening its Persian culture."])
    ],
    steps: [
      [["1253–1256", "1253–1256"], ["旭烈兀从蒙古出发，1256年初渡过阿姆河，年底拿下阿剌模忒等尼扎里派山堡。", "Hülegü leaves Mongolia, crosses the Amu Darya early in 1256 and takes Alamut and the other Nizari castles by year's end."]],
      [["1258", "1258"], ["攻陷巴格达，阿拔斯王朝灭亡。", "Baghdad falls and the Abbasid Caliphate ends."]],
      [["1259–1260", "1259–1260"], ["进军叙利亚，攻下阿勒颇，大马士革投降。蒙哥去世的消息传来，旭烈兀率主力东撤。", "Into Syria: Aleppo falls and Damascus surrenders. When news of Möngke's death arrives, Hülegü withdraws most of his army."]],
      [["1260", "1260"], ["阿音扎鲁特之战，马木留克击败蒙古留守部队。蒙古在西南方向的扩张到此为止。", "At Ain Jalut the Mamluks defeat the force left behind. Mongol expansion to the southwest ends here."]],
      [["1262–1263", "1262–1263"], ["金帐汗国与伊儿汗国爆发战争。金帐汗与马木留克结盟：钦察草原的统治者和钦察出身的马木留克站到了一起。", "The Golden Horde and the Ilkhanate go to war. The Horde allies with the Mamluks: the rulers of the Kipchak steppe side with Kipchak-born sultans."]]
    ],
    flows: [
      ["伊拉克、叙利亚难民 → 埃及", "Refugees from Iraq and Syria → Egypt", "学者、商人和阿拔斯家族的幸存者逃往开罗，开罗取代巴格达成为阿拉伯世界的文化中心。", "Scholars, merchants and Abbasid survivors fled to Cairo, which replaced Baghdad as the centre of Arab learning.", "un"],
      ["伊朗贵族与学者 → 德里", "Iranian nobles and scholars → Delhi", "德里苏丹国吸收了大批波斯精英。", "The Delhi Sultanate absorbed large numbers of Persian elites.", "ie"],
      ["土库曼部落 → 安纳托利亚西部", "Turkmen tribes → western Anatolia", "蒙古控制安纳托利亚中部后，土库曼部落被挤到与拜占庭接壤的边疆，形成许多小公国（贝伊国），奥斯曼就是其中之一。", "With the Mongols in central Anatolia, Turkmen tribes were squeezed toward the Byzantine frontier and formed small principalities (beyliks). The Ottomans were one of them.", "tu"],
      ["蒙古驻军 → 阿富汗", "Mongol garrisons → Afghanistan", "一说今天阿富汗的哈扎拉人部分是蒙古驻军的后裔。", "One theory holds that the Hazaras of Afghanistan descend partly from Mongol garrisons.", "mo"]
    ]
  },
  {
    id: "cflow", name: ["迁徙全景", "All movements"], era: ["1219–1265", "1219–1265"], fam: "tu",
    lede: ["把三次西征引起的人口流动放在一起看，可以发现三个方向：向西进入欧洲（库曼人、阿兰人），向南进入埃及、安纳托利亚和印度（钦察奴隶兵、花剌子模残军、土库曼人、波斯学者），还有向东进入中国（被编入元朝军队的钦察人、阿兰人和罗斯人）。",
      "Put the movements of all three campaigns together and three directions appear: west into Europe (Cumans, Alans); south into Egypt, Anatolia and India (Kipchak slave soldiers, the Khwarazmian army, Turkmen, Persian scholars); and east into China (Kipchaks, Alans and Rus' drafted into the Yuan army)."],
    polities: [],
    routes: [
      { f: "tu", k: "flow", pts: [[72.2, 33.9], [74.3, 31.5], [66, 29], [57, 30.3], [51.67, 32.65], [46.3, 38.1], [44.8, 41.7], [42.5, 38.75], [40.5, 38.2], [38.8, 37.15], [36.5, 35], [35.2, 31.78]] },
      { f: "tu", k: "flow", pts: [[61.83, 37.66], [56, 37.6], [50, 38.6], [44, 39.6], [39, 39.9], [33.5, 39.8], [30.2, 40]] },
      { f: "tu", k: "flow", pts: [[40, 48], [33, 47.5], [27, 46.8], [23.5, 47.4], [20.2, 46.9]] },
      { f: "tu", k: "flow", pts: [[33, 46.5], [29.5, 45], [27, 42.5], [26.5, 41.7], [28, 39.8], [28.5, 38.5]] },
      { f: "tu", k: "flow", pts: [[38, 47.5], [34.95, 44.85], [29, 41.1], [27, 37], [30, 32], [31.24, 30.04]] },
      { f: "tu", k: "flow", pts: [[42, 46.5], [44, 44.6], [44.8, 41.7]] },
      { f: "ie", k: "flow", pts: [[43, 45], [44.2, 43]] },
      { f: "ie", k: "flow", pts: [[30.52, 50.45], [33, 53.5], [36, 56.2]] },
      { f: "un", k: "flow", pts: [[44.37, 33.31], [40, 31.8], [35.5, 31], [31.24, 30.04]] },
      { f: "ie", k: "flow", pts: [[58.8, 36.2], [64, 33], [70, 31], [77.2, 28.6]] },
      { f: "tu", k: "flow", pts: [[45, 47.5], [60, 49.5], [80, 48.5], [100, 47.5], [110, 43.5], [116.4, 39.9]] }
    ],
    places: [
      P("钦察草原", "Kipchak steppe", 42, 48.2, "t", ["多数人留下", "most stayed"], ["向西、向南和向东的钦察人都从这里出发，但大多数钦察人留在原地，成为金帐汗国的子民。", "Kipchaks heading west, south and east all set out from here, but most of them stayed and became subjects of the Golden Horde."]),
      P("呼罗珊", "Khorasan", 61.83, 37.66, "b", ["土库曼人西迁起点", "Turkmen set out"], ["呼罗珊的土库曼部落在蒙古入侵后大批西迁。", "Turkmen tribes of Khorasan moved west in large numbers after the invasion."]),
      P("耶路撒冷", "Jerusalem", 35.2, 31.78, "r", ["1244 花剌子模军攻陷", "1244 sacked by Khwarazmians"], ["1244年流亡的花剌子模骑兵受埃及苏丹邀请攻陷耶路撒冷，又在拉佛比击败十字军。这直接促成了法王路易九世的第七次十字军东征。", "In 1244 the wandering Khwarazmian cavalry, invited by the sultan of Egypt, sacked Jerusalem and then helped crush the Crusaders at La Forbie. This prompted Louis IX's Seventh Crusade."], 1),
      P("安纳托利亚边疆", "Anatolian frontier", 30.2, 40, "t", ["土库曼贝伊国", "Turkmen beyliks"], ["西迁的土库曼部落在拜占庭边境建立小公国，奥斯曼由此兴起。", "Turkmen tribes set up small principalities on the Byzantine border; the Ottomans grew out of one of them."]),
      P("匈牙利", "Hungary", 20.2, 46.9, "t", ["库曼人、雅斯人", "Cumans and Jász"], ["匈牙利至今仍有名为“库曼地区”（Kunság）和“雅斯地区”（Jászság）的地名。", "Hungary still has regions called Kunság (Cumania) and Jászság (land of the Jász)."]),
      P("开罗", "Cairo", 31.24, 30.04, "l", ["马木留克王朝", "Mamluk Sultanate"], ["钦察人统治埃及和叙利亚约一百三十年，此后又由切尔克斯人接替。", "Kipchaks ruled Egypt and Syria for about 130 years, followed by Circassian mamluks."]),
      P("大都", "Dadu", 116.4, 39.9, "r", ["钦察卫、阿速卫", "Kipchak and Alan guards"], ["元朝设有由钦察人组成的钦察卫、由阿兰人组成的阿速卫，后来还有罗斯人的侍卫亲军。钦察将领土土哈家族在元朝显赫一时。", "The Yuan had guard units of Kipchaks and Alans (Asud), and later of Rus'. The Kipchak general Tutugha's family rose high at the Yuan court."]),
      P("德里", "Delhi", 77.2, 28.6, "r", ["波斯学者南逃", "Persian scholars"], ["", ""])
    ],
    steps: [
      [["向西", "West"], ["库曼人和阿兰人进入匈牙利、保加利亚和拜占庭，成为军事移民，几代之后融入当地。", "Cumans and Alans entered Hungary, Bulgaria and Byzantium as soldier-settlers and assimilated within a few generations."]],
      [["向南", "South"], ["花剌子模残军流入叙利亚；土库曼人进入安纳托利亚；钦察奴隶兵在埃及建立马木留克王朝；波斯精英南逃德里。", "The Khwarazmian army drifted into Syria; Turkmen moved into Anatolia; Kipchak slave soldiers founded the Mamluk state in Egypt; Persian elites fled to Delhi."]],
      [["向东", "East"], ["钦察人、阿兰人、罗斯人被编入蒙古军，跟随大汗到了中国，在元朝组成侍卫亲军。", "Kipchaks, Alans and Rus' were drafted into Mongol armies and taken to China, where they formed Yuan guard units."]],
      [["留在原地", "Stayed"], ["人数最多的是留下来的人：绝大多数钦察人成了金帐汗国的子民，罗斯诸公国向金帐纳贡，伊朗由伊儿汗国统治。迁徙只是故事的一部分，吸收与融合才是主线。", "Most people did not move at all. The great majority of Kipchaks became Golden Horde subjects, the Rus' paid tribute and Iran came under the Ilkhans. Migration was only part of the story; absorption was the main thread."]]
    ],
    flows: []
  }
];

// ---------- the four khanates and their legacy ----------
export const LEGACY = [
  {
    id: "l0", name: ["约1300：四大汗国", "c. 1300: the khanates"], era: ["约1300", "c. 1300"], fam: "mo",
    lede: ["中文教科书说的“四大汗国”传统上指金帐（钦察）、察合台、窝阔台、伊儿四个汗国。现在不少学者认为窝阔台汗国并不是一个稳定的国家（它主要是海都的势力，约1310年后被吞并），更常见的说法是：大汗直辖的元朝之外，有金帐、察合台、伊儿三大汗国。地图把五者都画了出来。",
      "Chinese textbooks traditionally list four khanates: the Golden Horde (Kipchak Khanate), Chagatai, Ögedei and the Ilkhanate. Many scholars now doubt that the Ögedei khanate was ever a stable state (it was essentially Kaidu's realm, absorbed after about 1310), and prefer to speak of the Yuan, ruled by the Great Khan, plus three western khanates. The map shows all five."],
    polities: [
      Y(["元（大汗）", "Yuan (Great Khan)"], ["1271–1368", "1271–1368"], "mo", S.YUAN, [112, 44], ["忽必烈的后裔，名义上是全体蒙古人的大汗。", "Kublai's line, nominally Great Khans of all the Mongols."]),
      Y(["金帐汗国", "Golden Horde"], ["1242–1502", "1242–1502"], "mo", S.GOLDEN, [56, 49], ["术赤的后裔，又称钦察汗国、术赤兀鲁思。", "The line of Jochi, also called the Kipchak Khanate or Ulus of Jochi."]),
      Y(["察合台汗国", "Chagatai Khanate"], ["1225–约1680", "1225–c. 1680"], "mo", S.CHAGATAI, [72, 40], ["察合台的后裔，后分为东、西两部。", "The line of Chagatai, later split into eastern and western halves."]),
      Y(["伊儿汗国", "Ilkhanate"], ["1256–1335", "1256–1335"], "mo", S.ILKHAN, [53, 33], ["旭烈兀的后裔，统治伊朗、伊拉克和高加索。", "Hülegü's line, ruling Iran, Iraq and the Caucasus."]),
      Y(["窝阔台系（海都）", "Ögedeid realm (Kaidu)"], ["约1270–1310", "c. 1270–1310"], "mo", S.OGEDEI, [86, 48.2], ["海都长期与元朝对抗，死后其领地被察合台汗国和元朝瓜分。", "Kaidu fought the Yuan for decades; after his death his lands were divided."])
    ],
    routes: [],
    places: [
      P("哈拉和林", "Karakorum", 102.83, 47.2, "b", ["旧都", "old capital"], ["忽必烈迁都大都后，哈拉和林降为地方中心。", "After Kublai moved to Dadu, Karakorum became a provincial town."]),
      P("大都", "Dadu", 116.4, 39.9, "r", ["元朝都城", "Yuan capital"], ["今北京。", "Modern Beijing."]),
      P("萨莱", "Sarai", 47.1, 46.9, "b", ["金帐汗国都城", "Golden Horde capital"], ["", ""]),
      P("大不里士", "Tabriz", 46.3, 38.1, "b", ["伊儿汗国都城", "Ilkhanate capital"], ["宰相拉施特在此主持编写《史集》，它常被称为第一部世界史。", "Here the vizier Rashid al-Din compiled the Compendium of Chronicles, often called the first world history."]),
      P("阿力麻里", "Almaliq", 81, 44, "t", ["察合台汗国中心", "Chagatai centre"], ["察合台汗国前期的中心，在今新疆霍城附近。", "Early centre of the Chagatai Khanate, near modern Huocheng in Xinjiang."])
    ],
    steps: [
      [["1260", "1260"], ["蒙哥死后，忽必烈与阿里不哥争位，帝国从此不再有被各方承认的统一大汗。", "After Möngke's death Kublai and Ariq Böke fight for the throne; the empire never again has a universally accepted Great Khan."]],
      [["1260–1304", "1260–1304"], ["各汗国之间战争不断：金帐对伊儿，海都对元。1304年各方一度和解。", "Endless wars between the khanates: the Horde against the Ilkhans, Kaidu against the Yuan. A general peace is briefly agreed in 1304."]],
      [["约1300", "c. 1300"], ["西部三汗国的蒙古统治者纷纷皈依伊斯兰：伊儿汗合赞（1295）、金帐汗月即别（1313）、东察合台的秃黑鲁帖木儿（1350年代）。", "The western khans convert to Islam: Ghazan of the Ilkhanate (1295), Özbeg of the Golden Horde (1313), Tughlugh Timur in the east of the Chagatai realm (1350s)."]],
      [["突厥化", "Turkification"], ["蒙古统治者人数很少，几代之后在西方改说突厥语，在伊朗吸收了波斯文化。只有元朝和蒙古本土保持了蒙古语。", "The Mongol rulers were few; within generations those in the west spoke Turkic and those in Iran took on Persian culture. Only the Yuan and the Mongolian homeland kept Mongolian."]]
    ]
  },
  {
    id: "l1", box: [25, 37, 82, 61], name: ["金帐汗国的继承者", "Heirs of the Golden Horde"], era: ["1420–1600", "1420–1600"], fam: "tu",
    lede: ["金帐汗国在15世纪分裂，今天欧亚北部的许多民族就是在这个过程中成形的：喀山鞑靼、克里米亚鞑靼、诺盖、哈萨克、乌兹别克的族名，都来自金帐汗国解体后的政治集团。与此同时，曾向金帐纳贡的莫斯科逐渐壮大，最后反过来吞并了这些汗国。",
      "The Golden Horde broke apart in the 15th century, and many peoples of northern Eurasia took shape in the process: Kazan and Crimean Tatars, Nogais, Kazakhs and Uzbeks all take their names from groups that emerged as the Horde fell apart. Meanwhile Moscow, once a tribute-payer, grew strong enough to swallow the khanates one by one."],
    polities: [
      Y(["金帐汗国（原范围）", "Golden Horde (former extent)"], ["约1300", "c. 1300"], "mo", S.GOLDEN, [60, 52.8], ["", ""], true),
      Y(["喀山汗国", "Kazan Khanate"], ["1438–1552", "1438–1552"], "tu", S.KAZAN, [49.8, 57.7], ["伏尔加鞑靼人的国家，1552年被伊凡四世攻灭。", "The Volga Tatar state, conquered by Ivan IV in 1552."]),
      Y(["阿斯特拉罕汗国", "Astrakhan Khanate"], ["1466–1556", "1466–1556"], "tu", S.ASTRAKHAN, [47.3, 47.3], ["伏尔加河口的汗国，1556年并入俄国。", "At the Volga mouth; annexed by Russia in 1556."]),
      Y(["克里米亚汗国", "Crimean Khanate"], ["1441–1783", "1441–1783"], "tu", S.CRIMEA, [34.8, 45.9], ["格来家族统治，1475年起成为奥斯曼的藩属。", "Ruled by the Giray dynasty; an Ottoman vassal from 1475."]),
      Y(["西伯利亚汗国", "Khanate of Sibir"], ["约1490–1598", "c. 1490–1598"], "tu", S.SIBIR, [66, 56], ["1582年哥萨克叶尔马克攻占其都城，俄国由此进入西伯利亚。", "The Cossack Yermak took its capital in 1582, opening Siberia to Russia."]),
      Y(["诺盖帐", "Nogai Horde"], ["约1440–1634", "c. 1440–1634"], "tu", S.NOGAI, [52, 50.5], ["以金帐名将那海命名的游牧联盟，今天的诺盖人是其后裔。", "A nomad confederation named after the Horde general Nogai; today's Nogais descend from it."]),
      Y(["哈萨克汗国", "Kazakh Khanate"], ["约1465–1847", "c. 1465–1847"], "tu", S.KAZAKH, [69, 48.5], ["15世纪中叶，克烈与贾尼别克两位苏丹带领部众脱离乌兹别克汗国，东迁七河地区，被称为“哈萨克”（意为“脱离者、自由人”）。", "In the mid-15th century the sultans Kerey and Janibek led their followers away from the Uzbek khanate to Zhetysu; they were called Kazakhs, 'those who broke away'."]),
      Y(["布哈拉汗国", "Bukhara Khanate"], ["1500–1785", "1500–1785"], "tu", S.BUKHARA, [67, 41.8], ["术赤后裔昔班尼汗1500年带领乌兹别克人南下，夺取帖木儿王朝的河中。“乌兹别克”这个族名由此传到河中。", "In 1500 the Jochid Shaybani Khan led the Uzbeks south and took Transoxiana from the Timurids, bringing the name Uzbek with him."]),
      Y(["希瓦汗国", "Khiva Khanate"], ["1511–1920", "1511–1920"], "tu", S.KHIVA, [58.8, 42.2], ["花剌子模故地的乌兹别克汗国。", "An Uzbek khanate in old Khwarazm."]),
      Y(["莫斯科大公国", "Grand Duchy of Moscow"], ["约1480", "c. 1480"], "sed", S.MUSCOVY, [36.5, 58.8], ["靠替金帐征收贡赋起家，1480年摆脱金帐控制。", "Rose by collecting tribute for the Horde; threw off Horde rule in 1480."])
    ],
    routes: [
      { f: "tu", k: "flow", pts: [[64, 48.5], [65, 44.5], [64.42, 39.77]] },
      { f: "tu", k: "flow", pts: [[64, 47.5], [70, 45.8], [76, 44.2]] },
      { f: "sed", k: "desc", pts: [[38.5, 56.5], [44, 56], [49.1, 55.8]] },
      { f: "sed", k: "desc", pts: [[38.5, 56.5], [44, 52], [48, 46.6]] },
      { f: "sed", k: "desc", pts: [[42, 58.5], [55, 58.6], [68.4, 58.15]] },
      { f: "un", k: "desc", pts: [[34.5, 44.8], [32, 42.5], [28.97, 41.01]] }
    ],
    places: [
      P("乌格拉河", "Ugra", 35.5, 54.6, "l", ["1480 对峙", "1480 standoff"], ["1480年莫斯科大公伊凡三世与大帐汗阿合马隔河对峙，金帐军不战而退，史称“鞑靼之轭”结束。", "In 1480 Ivan III and Khan Ahmed faced each other across the Ugra; the Horde army withdrew without battle, ending the 'Tatar yoke'."]),
      P("喀山", "Kazan", 49.1, 55.8, "r", ["1552", "1552"], ["伊凡四世攻下喀山，俄国第一次吞并一个穆斯林汗国，此后向伏尔加、乌拉尔扩张。", "Ivan IV took Kazan, Russia's first conquest of a Muslim khanate, and pushed on to the Volga and the Urals."], 1),
      P("伊斯克尔", "Isker", 68.4, 58.15, "r", ["1582", "1582"], ["西伯利亚汗国都城，被叶尔马克攻占。", "Capital of the Khanate of Sibir, taken by Yermak."], 1),
      P("七河地区", "Zhetysu", 76, 44.2, "r", ["哈萨克汗国起源", "Kazakh origins"], ["哈萨克人最早在这里立足。", "Where the Kazakhs first established themselves."]),
      P("布哈拉", "Bukhara", 64.42, 39.77, "b", ["1500 昔班尼汗", "1500 Shaybani Khan"], ["乌兹别克人在此建立新王朝。", "The Uzbeks founded a new dynasty here."]),
      P("君士坦丁堡", "Istanbul", 28.97, 41.01, "b", ["克里米亚的宗主", "Crimea's overlord"], ["克里米亚汗国是奥斯曼最重要的藩属之一，其骑兵常随奥斯曼出征。", "The Crimean Khanate was one of the Ottomans' key vassals; its cavalry often fought in Ottoman campaigns."])
    ],
    steps: [
      [["14世纪中", "mid-14th c."], ["黑死病沉重打击金帐汗国的城市和商路，1359年起陷入二十年内乱。", "The Black Death hits the Horde's cities and trade; from 1359 two decades of civil war follow."]],
      [["15世纪", "15th c."], ["喀山、克里米亚、阿斯特拉罕、西伯利亚等汗国以及诺盖帐相继独立，剩下的“大帐”1502年被克里米亚消灭。", "Kazan, Crimea, Astrakhan, Sibir and the Nogai Horde break away; the remaining Great Horde is destroyed by Crimea in 1502."]],
      [["约1465", "c. 1465"], ["哈萨克汗国形成。", "The Kazakh Khanate forms."]],
      [["1500", "1500"], ["昔班尼汗率乌兹别克人南下，夺取河中。", "Shaybani Khan's Uzbeks conquer Transoxiana."]],
      [["1480–1582", "1480–1582"], ["莫斯科摆脱金帐（1480），吞并喀山（1552）、阿斯特拉罕（1556），进入西伯利亚（1582）。", "Moscow throws off the Horde (1480), takes Kazan (1552) and Astrakhan (1556), and enters Siberia (1582)."]],
      [["对俄国的影响", "Mark on Russia"], ["俄国沿用了蒙古的驿站制度和税收方法。俄语的“钱”（деньги）和“海关”（таможня）分别来自突厥—蒙古语的 tenge 和 tamga。", "Russia kept the Mongol post-relay and tax systems. Russian words for 'money' (dengi) and 'customs' (tamozhnya) come from Turkic-Mongol tenge and tamga."]]
    ]
  },
  {
    id: "l2", box: [25, 17, 92, 46], name: ["察合台与伊儿汗国之后", "After Chagatai and the Ilkhans"], era: ["1335–1600", "1335–1600"], fam: "tu",
    lede: ["伊儿汗国1335年崩溃，察合台汗国一分为二。从它们的废墟里先后崛起了帖木儿帝国、莫卧儿帝国和萨法维王朝，并间接成就了奥斯曼。这些王朝都由突厥语出身的统治者建立，却使用波斯语作为宫廷与文学语言，形成了一个从安纳托利亚到孟加拉的“波斯化世界”。",
      "The Ilkhanate collapsed in 1335 and the Chagatai realm split in two. Out of their ruins came Timur's empire, the Mughals and the Safavids, and indirectly the Ottomans too. All were founded by Turkic-speaking rulers who used Persian at court, creating a Persianate world from Anatolia to Bengal."],
    polities: [
      Y(["帖木儿帝国", "Timurid Empire"], ["约1405", "c. 1405"], "tu", S.TIMURID, [54.5, 43.2], ["", ""], true),
      Y(["叶尔羌汗国（东察合台）", "Yarkent Khanate (eastern Chagatai)"], ["1514–1705", "1514–1705"], "mo", S.YARKENT, [86.5, 40.8], ["察合台后裔在塔里木盆地的统治，推动当地伊斯兰化。", "Chagatayid rule in the Tarim Basin, which spread Islam there."]),
      Y(["莫卧儿帝国", "Mughal Empire"], ["约1600", "c. 1600"], "tu", S.MUGHAL, [77, 25.5], ["“莫卧儿”就是波斯语的“蒙古”。创建者巴布尔父系出自帖木儿，母系出自察合台家族。", "'Mughal' is simply Persian for Mongol. Its founder Babur descended from Timur on his father's side and from Chagatai on his mother's."]),
      Y(["萨法维王朝", "Safavid Iran"], ["约1600", "c. 1600"], "tu", S.SAFAVID, [53.5, 33.5], ["1501年由土库曼部落（红头军）支持的伊斯玛仪一世建立，把什叶派定为国教，奠定了今天伊朗的宗教面貌。", "Founded in 1501 by Ismail I with the backing of Turkmen tribes (the Qizilbash); made Shi'ism the state religion, shaping modern Iran."]),
      Y(["奥斯曼帝国", "Ottoman Empire"], ["约1600", "c. 1600"], "tu", S.OTTOMAN, [38, 36.3], ["蒙古削弱了罗姆苏丹国，留下的权力真空让边疆小国奥斯曼得以崛起。", "The Mongols broke the Sultanate of Rum; the vacuum let the frontier principality of the Ottomans rise."]),
      Y(["布哈拉汗国", "Bukhara Khanate"], ["约1600", "c. 1600"], "tu", S.BUKHARA, [62.5, 41.5], ["乌兹别克人的汗国。", "The Uzbek khanate."])
    ],
    routes: [
      { f: "tu", k: "flow", pts: [[72.35, 40.78], [70, 38], [69.2, 34.5]] },
      { f: "tu", k: "flow", pts: [[69.2, 34.5], [72.5, 32], [76.97, 29.39]] },
      { f: "tu", pts: [[66.97, 39.65], [58, 37.5], [50, 38.3], [42, 39.3], [32.85, 39.93]] },
      { f: "tu", k: "desc", pts: [[48.3, 38.25], [47.5, 37], [51.67, 32.65]] }
    ],
    places: [
      P("撒马尔罕", "Samarkand", 66.97, 39.65, "b", ["帖木儿都城", "Timur's capital"], ["帖木儿是突厥化的蒙古巴鲁剌思部人。因为不是成吉思汗后裔，他不称“汗”，只称“驸马”（古列干），并立察合台后裔为傀儡汗。", "Timur came from the Turkicised Mongol Barlas tribe. Not being a descendant of Chinggis, he never took the title khan; he styled himself 'royal son-in-law' (güregen) and kept a Chagatayid puppet khan."]),
      P("安卡拉", "Ankara", 32.85, 39.93, "t", ["1402", "1402"], ["帖木儿在此俘虏奥斯曼苏丹巴耶济德一世，奥斯曼陷入十年内乱，拜占庭因此多存续了半个世纪。", "Timur captured the Ottoman sultan Bayezid I here; the Ottomans fell into a decade of civil war, which bought Byzantium another fifty years."], 1),
      P("安集延", "Andijan", 72.35, 40.78, "r", ["巴布尔故乡", "Babur's home"], ["巴布尔出生于费尔干纳，被乌兹别克人赶出河中后南下喀布尔。", "Babur was born in Fergana; driven out by the Uzbeks, he went south to Kabul."]),
      P("帕尼帕特", "Panipat", 76.97, 29.39, "r", ["1526", "1526"], ["巴布尔击败德里苏丹，建立莫卧儿帝国。", "Babur defeated the Delhi sultan and founded the Mughal Empire."], 1),
      P("阿尔达比勒", "Ardabil", 48.3, 38.25, "t", ["萨法维教团", "Safavid order"], ["萨法维苏非教团的发源地。", "Home of the Safavid Sufi order."]),
      P("叶尔羌", "Yarkand", 77.24, 38.4, "b", ["叶尔羌汗国都城", "Yarkent capital"], ["察合台语是帖木儿时代形成的中亚突厥书面语，在叶尔羌汗国继续使用，后来成为现代维吾尔语和乌兹别克语书面传统的源头。", "Chagatai, the Central Asian Turkic literary language of the Timurid age, stayed in use here; modern written Uyghur and Uzbek grew out of it."])
    ],
    steps: [
      [["1335", "1335"], ["伊儿汗不赛因去世，无嗣，伊儿汗国迅速瓦解为多个地方政权。", "Abu Sa'id dies without an heir and the Ilkhanate breaks into regional states."]],
      [["1370–1405", "1370–1405"], ["帖木儿在西察合台崛起，征服伊朗、击败金帐汗国和奥斯曼，死于远征明朝途中。", "Timur rises in the western Chagatai lands, conquers Iran, defeats the Golden Horde and the Ottomans, and dies on his way to invade Ming China."]],
      [["1501", "1501"], ["萨法维王朝建立，伊朗转为什叶派。", "The Safavid dynasty is founded and Iran becomes Shi'ite."]],
      [["1526", "1526"], ["巴布尔在帕尼帕特建立莫卧儿帝国。", "Babur founds the Mughal Empire at Panipat."]],
      [["东察合台", "Eastern Chagatai"], ["察合台后裔在天山南北和塔里木盆地统治到17世纪，推动吐鲁番、哈密的伊斯兰化。察合台语成为中亚突厥语的书面语。", "Chagatayids rule the Tarim Basin into the 17th century and bring Islam to Turfan and Hami. Chagatai becomes the literary language of Central Asian Turks."]]
    ]
  },
  {
    id: "l3", box: [42, 27, 124, 56], name: ["元之后的蒙古草原", "The steppe after the Yuan"], era: ["1368–1771", "1368–1771"], fam: "mo",
    lede: ["1368年元朝退回草原，史称北元。此后蒙古分为东部的鞑靼（明朝的叫法）和西部的瓦剌（卫拉特）。瓦剌的一支土尔扈特人西迁伏尔加河，一百四十年后又东归；东部蒙古则接受了藏传佛教。",
      "In 1368 the Yuan court fled back to the steppe as the Northern Yuan. The Mongols then split into the eastern Mongols (called 'Tatars' by the Ming) and the western Oirats. One Oirat group, the Torghuts, migrated to the Volga and returned 140 years later; the eastern Mongols adopted Tibetan Buddhism."],
    polities: [
      Y(["北元 / 东部蒙古", "Northern Yuan / eastern Mongols"], ["1368–1635", "1368–1635"], "mo", S.NYUAN, [109.5, 45.5], ["1635年林丹汗之子向后金投降，传国玉玺归于皇太极。", "In 1635 Ligdan Khan's son surrendered to the Later Jin and handed over the Yuan seal."]),
      Y(["瓦剌 / 准噶尔", "Oirats / Dzungars"], ["1634–1758", "1634–1758"], "mo", S.OIRAT, [88, 47], ["卫拉特蒙古建立的准噶尔汗国，1755–1758年被清朝消灭。", "The Oirat Dzungar Khanate, destroyed by the Qing in 1755–1758."]),
      Y(["卡尔梅克汗国", "Kalmyk Khanate"], ["约1630–1771", "c. 1630–1771"], "mo", S.KALMYK, [46, 51.3], ["土尔扈特人在伏尔加河下游建立的汗国，今天俄罗斯的卡尔梅克共和国是欧洲唯一以佛教为主的地区。", "The Torghut khanate on the lower Volga; today's Kalmykia in Russia is Europe's only mainly Buddhist region."]),
      Y(["明", "Ming"], ["1368–1644", "1368–1644"], "sed", S.MING, [110, 30], ["修筑今天看到的长城，防御北元和瓦剌。", "Built the Great Wall we see today against the Mongols."])
    ],
    routes: [
      { f: "mo", k: "desc", pts: [[116.4, 39.9], [112, 44.5], [104, 47.2]] },
      { f: "mo", k: "flow", pts: [[86, 47.5], [75, 50.5], [62, 50.8], [52, 49.5], [47, 47.8]] },
      { f: "mo", k: "flow", pts: [[47, 46.8], [55, 46.6], [66, 46], [75, 44.8], [81.3, 43.9]] },
      { f: "st", k: "flow", pts: [[91.1, 29.65], [96, 33.5], [100.2, 36.9], [106, 39.5], [111.7, 40.8]] }
    ],
    places: [
      P("土木堡", "Tumu", 115.6, 40.4, "r", ["1449", "1449"], ["瓦剌首领也先在此俘虏明英宗。", "The Oirat leader Esen captured the Ming emperor here."], 1),
      P("青海湖畔", "Kokonor", 100.2, 36.9, "b", ["1578 达赖喇嘛称号", "1578 title Dalai Lama"], ["1578年俺答汗与藏传佛教格鲁派领袖索南嘉措会面，赠他“达赖喇嘛”称号，此后蒙古人普遍皈依藏传佛教。", "In 1578 Altan Khan met the Gelug leader Sonam Gyatso and gave him the title Dalai Lama; the Mongols then converted to Tibetan Buddhism."]),
      P("归化城", "Hohhot", 111.7, 40.8, "l", ["1581", "1581"], ["俺答汗建立的城市，即今呼和浩特。", "Founded by Altan Khan; today's Hohhot."]),
      P("伏尔加河下游", "Lower Volga", 47, 47.3, "l", ["约1630 土尔扈特西迁", "c. 1630 Torghuts arrive"], ["土尔扈特人为躲避准噶尔压迫和寻找牧场，西迁到伏尔加河下游。", "The Torghuts moved here to escape Dzungar pressure and find pasture."]),
      P("伊犁", "Ili", 81.3, 43.9, "b", ["1771 东归", "1771 return"], ["1771年渥巴锡率约十七万土尔扈特人东归，历时半年多到达伊犁，途中损失过半。", "In 1771 Ubashi led about 170,000 Torghuts east; more than six months later they reached Ili, having lost over half their people."]),
      P("拉萨", "Lhasa", 91.1, 29.65, "r", ["格鲁派", "Gelug school"], ["", ""])
    ],
    steps: [
      [["1368", "1368"], ["明军攻入大都，元顺帝北走，北元延续。", "Ming troops enter Dadu; the Yuan court flees north as the Northern Yuan."]],
      [["1449", "1449"], ["土木之变：瓦剌也先俘虏明英宗。", "At Tumu the Oirat leader Esen captures the Ming emperor."]],
      [["1578", "1578"], ["俺答汗与索南嘉措会面，藏传佛教在蒙古传播，深刻改变了蒙古社会。", "Altan Khan meets Sonam Gyatso; Tibetan Buddhism spreads among the Mongols and reshapes their society."]],
      [["约1630", "c. 1630"], ["土尔扈特人西迁伏尔加河，建立卡尔梅克汗国。", "The Torghuts move to the Volga and found the Kalmyk Khanate."]],
      [["1635–1758", "1635–1758"], ["东部蒙古归附清朝；清朝与准噶尔百年战争，1758年准噶尔灭亡。", "The eastern Mongols submit to the Qing; after a century of war the Qing destroy the Dzungars in 1758."]],
      [["1771", "1771"], ["土尔扈特东归。", "The Torghuts return east."]]
    ]
  },
  {
    id: "l4", name: ["约1600：长远的遗产", "c. 1600: the long legacy"], era: ["约1600", "c. 1600"], fam: "tu",
    lede: ["蒙古帝国解体两百多年后，欧亚大陆的格局仍然处处带着它的印记。这张图把约1600年的主要政权放在一起，下面列出四大汗国留下的几种长远影响。",
      "Two centuries after the empire broke up, Eurasia still bore its stamp everywhere. The map shows the main states around 1600; the list below sums up the khanates' long-term legacy."],
    polities: [
      Y(["俄罗斯", "Russia"], ["约1600", "c. 1600"], "sed", S.RUSSIA1600, [42, 56.5], ["", ""]),
      Y(["奥斯曼帝国", "Ottoman Empire"], ["约1600", "c. 1600"], "tu", S.OTTOMAN, [35.5, 38.8], ["", ""]),
      Y(["萨法维", "Safavids"], ["约1600", "c. 1600"], "tu", S.SAFAVID, [53.5, 33.5], ["", ""]),
      Y(["莫卧儿", "Mughals"], ["约1600", "c. 1600"], "tu", S.MUGHAL, [77, 25.5], ["", ""]),
      Y(["布哈拉", "Bukhara"], ["约1600", "c. 1600"], "tu", S.BUKHARA, [65.5, 40.5], ["", ""]),
      Y(["希瓦", "Khiva"], ["约1600", "c. 1600"], "tu", S.KHIVA, [58.8, 42.2], ["", ""]),
      Y(["哈萨克", "Kazakhs"], ["约1600", "c. 1600"], "tu", S.KAZAKH, [69, 48.5], ["", ""]),
      Y(["克里米亚", "Crimea"], ["约1600", "c. 1600"], "tu", S.CRIMEA, [34.8, 45.9], ["", ""]),
      Y(["叶尔羌", "Yarkent"], ["约1600", "c. 1600"], "mo", S.YARKENT, [82, 40.2], ["", ""]),
      Y(["瓦剌", "Oirats"], ["约1600", "c. 1600"], "mo", S.OIRAT, [88, 47], ["", ""]),
      Y(["东部蒙古", "Eastern Mongols"], ["约1600", "c. 1600"], "mo", S.NYUAN, [109.5, 45.5], ["", ""]),
      Y(["明", "Ming"], ["约1600", "c. 1600"], "sed", S.MING, [110, 30], ["", ""])
    ],
    routes: [],
    places: [],
    steps: [
      [["新民族", "New peoples"], ["哈萨克、乌兹别克、诺盖、喀山鞑靼、克里米亚鞑靼、卡尔梅克等民族，都是在蒙古汗国解体过程中形成或得名的。", "Kazakhs, Uzbeks, Nogais, Kazan and Crimean Tatars and Kalmyks all took shape or took their names as the Mongol khanates fell apart."]],
      [["语言", "Language"], ["西方汗国的蒙古统治者被突厥化，钦察草原和中亚彻底成为突厥语世界；只有蒙古本土和卡尔梅克保留了蒙古语。", "The western khans became Turkic; the Kipchak steppe and Central Asia became solidly Turkic-speaking. Mongolian survived only in Mongolia and among the Kalmyks."]],
      [["宗教", "Religion"], ["金帐、察合台、伊儿三大汗国都皈依伊斯兰，草原西部伊斯兰化；东部蒙古则改信藏传佛教。宗教分界大致沿着阿尔泰山划开。", "The three western khanates turned Muslim, Islamising the western steppe; the eastern Mongols became Tibetan Buddhists. The religious frontier runs roughly along the Altai."]],
      [["新帝国", "New empires"], ["奥斯曼、萨法维、莫卧儿三大帝国都在蒙古留下的空间里崛起；俄国则在吞并金帐继承者的过程中成为横跨欧亚的大国。", "The Ottoman, Safavid and Mughal empires all rose in spaces the Mongols had cleared; Russia became a Eurasian power by absorbing the Golden Horde's heirs."]],
      [["成吉思汗血统", "Chinggisid descent"], ["此后几百年，草原上只有成吉思汗的后裔才能称“汗”。帖木儿只敢称“驸马”；克里米亚的格来家族和哈萨克的汗都以此为合法性来源，一直延续到18、19世纪。", "For centuries only descendants of Chinggis could call themselves khan. Timur settled for 'son-in-law'; the Girays of Crimea and the Kazakh khans drew their legitimacy from this line into the 18th and 19th centuries."]],
      [["交流", "Exchange"], ["蒙古统治下的欧亚大陆第一次被一张驿站网连起来：马可·波罗来华，伊朗的细密画吸收了中国画法，拉施特编写了常被称为第一部世界史的《史集》。黑死病很可能也沿着同样的商路传到欧洲。", "Under the Mongols Eurasia was linked by a single relay network for the first time: Marco Polo reached China, Persian painting absorbed Chinese styles and Rashid al-Din compiled what is often called the first world history. The Black Death probably travelled the same routes to Europe."]]
    ]
  }
];
