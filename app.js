'use strict';

// ===== 定数 =====

const TACHIE_KEYS = ['通常', '戦闘', '負傷', '真剣必殺', '内番', '軽装', '祝装'];
const TACHIE_TOTAL = TACHIE_KEYS.length;

const PRESET_NAMES = [
  '厚藤四郎', '秋田藤四郎', '信濃藤四郎', '前田藤四郎', '包丁藤四郎',
  '後藤藤四郎', '平野藤四郎', '乱藤四郎', '五虎退', '薬研藤四郎',
  '不動行光', '愛染国俊', '小夜左文字', '毛利藤四郎', '博多藤四郎', '日向正宗',
  '小狐丸', '太鼓鐘貞宗', '浦島虎徹', '地蔵行平', '鯰尾藤四郎', '骨喰藤四郎',
  '物吉貞宗', 'にっかり青江',
  '加州清光', '陸奥守吉行', '大和守安定', '蜂須賀虎徹', '長曽禰虎徹',
  '堀川国広', '和泉守兼定', '山姥切国広', '歌仙兼定', '肥前忠弘',
  '明石国行', '桑名江', '豊前江', '源清麿', '山姥切長義', '鳴狐', '村雲江',
  '石切丸', '燭台切光忠', '大倶利伽羅', '小竜景光', '山鳥毛',
  '長船光忠', '長船景光', '鶴丸国永', '一期一振', '三日月宗近', '鶯丸',
  '謙信景光', '宗三左文字', '江雪左文字', '小烏丸', 'へし切長谷部',
  '千子村正', '江', '太閤左文字',
  '蛍丸', '太郎太刀', '次郎太刀',
  '巴形薙刀', '千代金丸',
  '日本号', '御手杵', '蜻蛉切', '泛塵',
];

const TYPES = ['短刀', '脇差', '打刀', '太刀', '大太刀', '薙刀', '槍'];

const TYPE_STYLE = {
  '短刀':  { color: '#c03070', bg: 'rgba(192,48,112,0.09)',  border: 'rgba(192,48,112,0.4)' },
  '脇差':  { color: '#8030c8', bg: 'rgba(128,48,200,0.09)',  border: 'rgba(128,48,200,0.4)' },
  '打刀':  { color: '#1878c0', bg: 'rgba(24,120,192,0.09)',  border: 'rgba(24,120,192,0.4)' },
  '太刀':  { color: '#1a7a3a', bg: 'rgba(26,122,58,0.09)',   border: 'rgba(26,122,58,0.4)'  },
  '大太刀': { color: '#c87820', bg: 'rgba(200,120,32,0.09)', border: 'rgba(200,120,32,0.4)' },
  '薙刀':  { color: '#c05010', bg: 'rgba(192,80,16,0.09)',   border: 'rgba(192,80,16,0.4)'  },
  '槍':    { color: '#c82030', bg: 'rgba(200,32,48,0.09)',   border: 'rgba(200,32,48,0.4)'  },
};

// ===== 回想プリセット =====
const KAISO_PRESETS = [
  {n:'1',  t:'土方の話',                      b:'維新の記憶 函館',                        s:['和泉守兼定','堀川国広']},
  {n:'2',  t:'沖田の話',                      b:'維新の記憶 鳥羽',                        s:['加州清光','大和守安定']},
  {n:'3',  t:'太郎と次郎',                    b:'江戸の記憶 鳥羽',                        s:['太郎太刀','次郎太刀']},
  {n:'4',  t:'無用の長物',                    b:'江戸の記憶 江戸',                        s:['同田貫正国','御手杵']},
  {n:'5',  t:'悲しみの剣たち',                b:'江戸の記憶 大阪（大阪冬の陣）',          s:['一期一振','鯰尾藤四郎']},
  {n:'6',  t:'安土の名工',                    b:'織豊の記憶 安土',                        s:['山姥切国広','山伏国広']},
  {n:'7',  t:'今川の剣',                      b:'戦国の記憶 桶狭間',                      s:['江雪左文字','宗三左文字']},
  {n:'8',  t:'義経の話',                      b:'武家の記憶 厚樫山（阿津賀志山の戦い）',  s:['岩融','今剣']},
  {n:'9',  t:'神剣までの道',                  b:'',                                       s:['石切丸','にっかり青江']},
  {n:'10', t:'藤四郎だらけなのは',            b:'',                                       s:['厚藤四郎','五虎退']},
  {n:'11', t:'来派の話',                      b:'',                                       s:['蛍丸','愛染国俊']},
  {n:'12', t:'足利家の話',                    b:'',                                       s:['三日月宗近','骨喰藤四郎']},
  {n:'13', t:'狐の話',                        b:'',                                       s:['小狐丸','鳴狐']},
  {n:'14', t:'近藤ＶＳ龍馬',                 b:'維新の記憶 鳥羽',                        s:['陸奥守吉行','長曽祢虎徹']},
  {n:'15', t:'池田屋事件 市中',              b:'池田屋の記憶 京都（市中）',              s:['和泉守兼定','堀川国広','長曽祢虎徹']},
  {n:'16', t:'池田屋事件 大橋にて',          b:'池田屋の記憶 京都（三条大橋）',          s:['大和守安定','和泉守兼定']},
  {n:'17', t:'池田屋事件 突入',              b:'池田屋の記憶 京都（池田屋二階）',        s:['加州清光','大和守安定']},
  {n:'18', t:'池田屋事件 裏庭へ',            b:'池田屋の記憶 京都（池田屋一階）',        s:['加州清光','長曽祢虎徹']},
  {n:'19', t:'博多の話',                      b:'武家の記憶 博多湾（元寇）',              s:['博多藤四郎','日本号']},
  {n:'20', t:'三本の槍',                      b:'',                                       s:['蜻蛉切','日本号','御手杵']},
  {n:'21', t:'黒田家の話',                    b:'',                                       s:['へし切長谷部','日本号']},
  {n:'22', t:'黒田家の話 その後',            b:'',                                       s:['へし切長谷部','日本号']},
  {n:'23', t:'幸運の刀',                      b:'戦国の記憶 三方ヶ原',                   s:['後藤藤四郎','物吉貞宗']},
  {n:'24', t:'源氏の宝剣',                    b:'武家の記憶 墨俣（承久の乱）',            s:['髭切','膝丸']},
  {n:'25', t:'悲しみと、なぐさめ',           b:'織豊の記憶 本能寺',                      s:['へし切長谷部','不動行光']},
  {n:'26', t:'僧と山伏',                      b:'',                                       s:['数珠丸恒次','山伏国広']},
  {n:'27', t:'関ヶ原へは……',               b:'織豊の記憶 関ヶ原',                      s:['太鼓鐘貞宗','大倶利伽羅']},
  {n:'28', t:'幕府の霊的な守り',              b:'維新の記憶 会津',                        s:['大典太光世','ソハヤノツルキ']},
  {n:'29', t:'写しの悲哀',                    b:'',                                       s:['ソハヤノツルキ','山姥切国広']},
  {n:'30', t:'前田家の話',                    b:'',                                       s:['大典太光世','前田藤四郎']},
  {n:'31', t:'天下人の霊剣',                  b:'',                                       s:['ソハヤノツルキ','物吉貞宗']},
  {n:'32', t:'九曜と竹雀のえにし 発端',      b:'延享の記憶 江戸（新橋）',                s:['小夜左文字','歌仙兼定']},
  {n:'33', t:'九曜と竹雀のえにし 勃発',      b:'延享の記憶 江戸（新橋）',                s:['歌仙兼定','大倶利伽羅']},
  {n:'34', t:'九曜と竹雀のえにし 接触',      b:'延享の記憶 江戸（白金台）',              s:['燭台切光忠','小夜左文字','大倶利伽羅']},
  {n:'35', t:'九曜と竹雀のえにし 接触・続',  b:'延享の記憶 江戸（白金台）',              s:['燭台切光忠','小夜左文字','鶴丸国永']},
  {n:'36', t:'九曜と竹雀のえにし 協力',      b:'延享の記憶 江戸（白金台）',              s:['燭台切光忠','小夜左文字','歌仙兼定','大倶利伽羅']},
  {n:'37', t:'九曜と竹雀のえにし 協力・続',  b:'延享の記憶 江戸（白金台）',              s:['太鼓鐘貞宗','燭台切光忠','小夜左文字','歌仙兼定','大倶利伽羅']},
  {n:'38', t:'九曜と竹雀のえにし 団結',      b:'延享の記憶 江戸（江戸城下）',            s:['燭台切光忠','小夜左文字']},
  {n:'39', t:'九曜と竹雀のえにし 団結・続',  b:'延享の記憶 江戸（江戸城下）',            s:['太鼓鐘貞宗','燭台切光忠','小夜左文字']},
  {n:'40', t:'九曜と竹雀のえにし 真心',      b:'延享の記憶 江戸（江戸城下）',            s:['燭台切光忠','小夜左文字']},
  {n:'41', t:'九曜と竹雀のえにし 真心・続',  b:'延享の記憶 江戸（江戸城下）',            s:['燭台切光忠','小夜左文字','鶴丸国永']},
  {n:'42', t:'九曜と竹雀のえにし 落着',      b:'延享の記憶 江戸（江戸城内）',            s:['歌仙兼定','大倶利伽羅','燭台切光忠']},
  {n:'43', t:'九曜と竹雀のえにし 縁故',      b:'延享の記憶 江戸（江戸城内）',            s:['小夜左文字','歌仙兼定','燭台切光忠','大倶利伽羅']},
  {n:'44', t:'じっちゃんと一緒',            b:'',                                       s:['獅子王','小烏丸']},
  {n:'45', t:'童子切はどこだ？',            b:'江戸の記憶 江戸（元禄）',                s:['大包平','鶯丸']},
  {n:'46', t:'困った癖',                      b:'',                                       s:['千子村正','蜻蛉切']},
  {n:'47', t:'命を果たすのは俺だ',            b:'',                                       s:['へし切長谷部','巴形薙刀']},
  {n:'48', t:'関ヶ原の両大将',               b:'織豊の記憶 関ヶ原',                      s:['ソハヤノツルキ','毛利藤四郎']},
  {n:'49', t:'歌のかたち今昔',               b:'',                                       s:['歌仙兼定','篭手切江']},
  {n:'50', t:'輝く星を目指して',              b:'',                                       s:['平野藤四郎','篭手切江']},
  {n:'51', t:'謙信の話',                      b:'織豊の記憶 越前',                        s:['謙信景光','小豆長光']},
  {n:'52', t:'西軍の刀たち',                  b:'織豊の記憶 関ヶ原',                      s:['毛利藤四郎','日向正宗']},
  {n:'53', t:'戦況の行方',                    b:'',                                       s:['巴形薙刀','静形薙刀']},
  {n:'54', t:'呪い仲間',                      b:'',                                       s:['山姥切国広','南泉一文字']},
  {n:'55', t:'猫斬りと山姥切',               b:'',                                       s:['南泉一文字','山姥切長義']},
  {n:'56', t:'ふたつの山姥切',               b:'',                                       s:['山姥切国広','山姥切長義']},
  {n:'57', t:'ふたつの山姥切',               b:'',                                       s:['山姥切国広 極','山姥切長義']},
  {n:'58', t:'すていじ あくと１',            b:'',                                       s:['篭手切江','豊前江']},
  {n:'59', t:'槍への対抗心',                  b:'',                                       s:['御手杵','静形薙刀']},
  {n:'60', t:'過去はなくとも',               b:'',                                       s:['骨喰藤四郎','静形薙刀']},
  {n:'61', t:'阿吽の長物',                    b:'青野原の記憶 京都（阿弥陀ヶ峰）',        s:['同田貫正国','御手杵']},
  {n:'62', t:'阿吽の大小',                    b:'青野原の記憶 京都（阿弥陀ヶ峰）',        s:['同田貫正国','骨喰藤四郎']},
  {n:'63', t:'同病相憐れむ',                  b:'青野原の記憶 京都（阿弥陀ヶ峰）',        s:['御手杵','骨喰藤四郎']},
  {n:'64', t:'つるぎの兄弟',                  b:'',                                       s:['白山吉光','一期一振']},
  {n:'65', t:'由来は近くも今は遠く',          b:'',                                       s:['肥前忠広','陸奥守吉行']},
  {n:'66', t:'由来は近く、心も近く',          b:'',                                       s:['肥前忠広','南海太郎朝尊','陸奥守吉行']},
  {n:'67', t:'風が全てを押し流す',            b:'江戸の記憶 江戸（元禄）',                s:['千代金丸','北谷菜切']},
  {n:'68', t:'信用と亀の間に',               b:'',                                       s:['千代金丸','北谷菜切','浦島虎徹']},
  {n:'69', t:'海を思い',                      b:'',                                       s:['千代金丸','北谷菜切','浦島虎徹']},
  {n:'70', t:'石投げの見物',                  b:'青野原の記憶 信濃（上田城）',            s:['同田貫正国','御手杵']},
  {n:'71', t:'ここから生まれしもの',          b:'青野原の記憶 信濃（上田城）',            s:['骨喰藤四郎','同田貫正国','御手杵']},
  {n:'72', t:'風に乗れ',                      b:'',                                       s:['桑名江','豊前江']},
  {n:'73', t:'すていじ あくと２',            b:'',                                       s:['桑名江','豊前江']},
  {n:'74', t:'新々刀の系譜',                  b:'',                                       s:['南海太郎朝尊','水心子正秀']},
  {n:'75', t:'名を分かつ',                    b:'',                                       s:['長曽祢虎徹','源清麿']},
  {n:'76', t:'言えない過去',                  b:'織豊の記憶 関ヶ原',                      s:['豊前江','松井江']},
  {n:'77', t:'すていじ あくと３',            b:'',                                       s:['篭手切江','豊前江','桑名江','松井江']},
  {n:'78', t:'一文字一家の長',               b:'',                                       s:['南泉一文字','山鳥毛']},
  {n:'79', t:'予想外の再会',                  b:'',                                       s:['小豆長光','山鳥毛']},
  {n:'80', t:'見ることのなかった世界',        b:'',                                       s:['秋田藤四郎','大典太光世']},
  {n:'81', t:'秀吉と信長の話',               b:'織豊の記憶 安土',                        s:['鬼丸国綱','薬研藤四郎']},
  {n:'82', t:'粟田口の',                      b:'青野原の記憶 京都（阿弥陀ヶ峰）',        s:['鬼丸国綱','乱藤四郎']},
  {n:'83', t:'鬼丸と鬼切',                    b:'武家の記憶 鎌倉（元弘の乱）',            s:['鬼丸国綱','髭切']},
  {n:'84', t:'天下五剣がまた一つ',            b:'戦国の記憶 京都（西陣）',                s:['三日月宗近','鬼丸国綱']},
  {n:'85', t:'天下五剣が集うとき',            b:'',                                       s:['数珠丸恒次','鬼丸国綱']},
  {n:'86', t:'妖物斬りの陰気',               b:'戦国の記憶 京都（西陣）',                s:['大典太光世','鬼丸国綱']},
  {n:'87', t:'妖物斬りの陽気',               b:'戦国の記憶 京都（西陣）',                s:['大典太光世','鬼丸国綱']},
  {n:'88', t:'妖物斬りの酒気',               b:'戦国の記憶 京都（西陣）',                s:['大典太光世','鬼丸国綱']},
  {n:'89', t:'いくさのあと',                  b:'武家の記憶 鎌倉（元弘の乱）',            s:['古今伝授の太刀','地蔵行平']},
  {n:'90', t:'本丸という歌集',               b:'江戸の記憶 大阪（大阪冬の陣）',          s:['歌仙兼定','古今伝授の太刀']},
  {n:'91', t:'僧と地蔵',                      b:'',                                       s:['江雪左文字','地蔵行平']},
  {n:'92', t:'揃いし沖縄の宝剣',              b:'',                                       s:['千代金丸','北谷菜切','治金丸']},
  {n:'93', t:'兄の影として 花',              b:'',                                       s:['北谷菜切','治金丸']},
  {n:'94', t:'兄の影として 波',              b:'',                                       s:['千代金丸','治金丸']},
  {n:'95', t:'翼顕現 桜',                    b:'',                                       s:['山鳥毛','日光一文字']},
  {n:'96', t:'一文字一家の躾',               b:'',                                       s:['南泉一文字','日光一文字']},
  {n:'97', t:'黒田家の弟分',                  b:'',                                       s:['日本号','日光一文字']},
  {n:'98', t:'雪睦み',                        b:'織豊の記憶 関ヶ原',                      s:['江雪左文字','太閤左文字']},
  {n:'99', t:'花綻ぶ',                        b:'織豊の記憶 安土',                        s:['宗三左文字','太閤左文字']},
  {n:'100',t:'月冴え',                        b:'織豊の記憶 安土',                        s:['小夜左文字','太閤左文字']},
  {n:'101',t:'同類異形',                      b:'',                                       s:['巴形薙刀','静形薙刀','大千鳥十文字槍']},
  {n:'102',t:'塵芥',                          b:'青野原の記憶 信濃（上田城）',            s:['大千鳥十文字槍','泛塵']},
  {n:'103',t:'紅塵',                          b:'青野原の記憶 信濃（上田城）',            s:['日向正宗','泛塵']},
  {n:'104',t:'一文字一家の隠居',              b:'',                                       s:['日光一文字','一文字則宗']},
  {n:'105',t:'猫と隠居と歪と',               b:'',                                       s:['南泉一文字','一文字則宗']},
  {n:'106',t:'これもまたひとつの',            b:'',                                       s:['大和守安定','一文字則宗']},
  {n:'107',t:'雨雲のお犬様',                  b:'江戸の記憶 江戸（元禄）',                s:['五月雨江','村雲江']},
  {n:'108',t:'すていじ あくと４',            b:'',                                       s:['篭手切江','豊前江','桑名江','松井江','五月雨江','村雲江']},
  {n:'109',t:'一文字一家の白風',              b:'',                                       s:['日光一文字','姫鶴一文字']},
  {n:'110',t:'あまえとがまん',               b:'',                                       s:['謙信景光','姫鶴一文字']},
  {n:'111',t:'鶴の一笑',                      b:'江戸の記憶 大阪（大阪冬の陣）',          s:['太閤左文字','姫鶴一文字']},
  {n:'112',t:'光忠の兄',                      b:'',                                       s:['燭台切光忠','福島光忠']},
  {n:'113',t:'正則の話',                      b:'織豊の記憶 関ヶ原',                      s:['日本号','福島光忠']},
  {n:'114',t:'万葉の時を越え',               b:'',                                       s:['小烏丸','七星剣']},
  {n:'115',t:'すていじ あくと５',            b:'',                                       s:['篭手切江','稲葉江']},
  {n:'116',t:'琵琶湖のほとりの',              b:'織豊の記憶 関ケ原',                      s:['蜂須賀虎徹','浦島虎徹']},
  {n:'117',t:'彦根と虎徹',                    b:'青野原の記憶 美濃（青野原）',            s:['小竜景光','蜂須賀虎徹']},
  {n:'118',t:'風浪',                          b:'維新の記憶 鳥羽',                        s:['治金丸','笹貫']},
  {n:'119',t:'こがらすとこがらし',            b:'',                                       s:['小烏丸','抜丸']},
  {n:'120',t:'胡蝶は香に誘われ',              b:'',                                       s:['石切丸','抜丸']},
  {n:'121',t:'之定の同士',                    b:'',                                       s:['歌仙兼定','人間無骨']},
  {n:'122',t:'兼定の先輩',                    b:'',                                       s:['和泉守兼定','人間無骨']},
  {n:'123',t:'武蔵坊と鬼武蔵',               b:'',                                       s:['岩融','人間無骨']},
  {n:'124',t:'森家の話',                      b:'織豊の記憶 安土',                        s:['不動行光','人間無骨']},
  {n:'125',t:'惟有黒鉄而已',                  b:'戦国の記憶 長篠',                        s:['大般若長光','八丁念仏']},
  {n:'126',t:'夏塵',                          b:'江戸の記憶 大阪（大阪冬の陣）',          s:['泛塵','八丁念仏']},
  {n:'127',t:'ひょうたんとたぬき 青柿',      b:'青野原の記憶 美濃（青野原）',            s:['一期一振','同田貫正国']},
  {n:'128',t:'ひょうたんとたぬき 渋柿',      b:'青野原の記憶 京都（五条）',              s:['一期一振','同田貫正国']},
  {n:'129',t:'正宗の話',                      b:'江戸の記憶 江戸',                        s:['日向正宗','石田正宗']},
  {n:'130',t:'正宗と虎徹',                    b:'青野原の記憶 美濃（青野原）',            s:['蜂須賀虎徹','石田正宗']},
  {n:'131',t:'栄誉と名声の狭間で',            b:'青野原の記憶 京都（五条）',              s:['蜂須賀虎徹','石田正宗']},
  {n:'132',t:'毒と薬',                        b:'織豊の記憶 安土',                        s:['薬研藤四郎','実休光忠']},
  {n:'133',t:'仇も巡れば他生の縁',            b:'織豊の記憶 本能寺',                      s:['宗三左文字','実休光忠']},
  {n:'134',t:'京極の丹碧',                    b:'江戸の記憶 大阪（大阪冬の陣）',          s:['にっかり青江','京極正宗']},
  {n:'135',t:'正宗の兄弟',                    b:'武家の記憶 鎌倉（元弘の乱）',            s:['石田正宗','京極正宗']},
  {n:'136',t:'関の義兄弟',                    b:'',                                       s:['人間無骨','孫六兼元']},
  {n:'137',t:'新々刀の推し事',               b:'',                                       s:['水心子正秀','孫六兼元']},
  {n:'138',t:'最強と無敵',                    b:'維新の記憶 宇都宮',                      s:['一文字則宗','孫六兼元']},
  {n:'139',t:'咆哮、遠く',                    b:'',                                       s:['肥前忠広','孫六兼元']},
  {n:'140',t:'葦辺の鶴雀',                    b:'',                                       s:['姫鶴一文字','後家兼光']},
  {n:'141',t:'無頼の桜梅',                    b:'織豊の記憶 関ケ原',                      s:['山姥切長義','後家兼光']},
  {n:'142',t:'あこがれとげんじつ',            b:'',                                       s:['五虎退','後家兼光']},
  {n:'143',t:'竜の弟子',                      b:'',                                       s:['大倶利伽羅','火車切']},
  {n:'144',t:'謙信のおこころ',               b:'織豊の記憶 越前',                        s:['謙信景光','火車切']},
  {n:'145',t:'すていじ あくと６',            b:'',                                       s:['篭手切江','豊前江','桑名江','松井江','五月雨江','村雲江']},
  {n:'146',t:'ばっくすていじ',               b:'',                                       s:['篭手切江','富田江']},
  {n:'147',t:'夢のあとさき',                  b:'',                                       s:['稲葉江','富田江']},
  {n:'148',t:'光と闇のさきへと',              b:'',                                       s:['豊前江','富田江']},
  {n:'149',t:'秋元家の話',                    b:'',                                       s:['鳴狐','大慶直胤']},
  {n:'150',t:'洞に地蔵',                      b:'武家の記憶 厚樫山（阿津賀志山の戦い）',  s:['地蔵行平','大慶直胤']},
  {n:'151',t:'鋼の先に',                      b:'維新の記憶 函館',                        s:['笹貫','大慶直胤']},
  {n:'152',t:'新々刀の秘め事',               b:'武家の記憶 鎌倉（元弘の乱）',            s:['南海太郎朝尊','大慶直胤']},
  {n:'153',t:'江戸紫花合 花菖蒲',            b:'',                                       s:['水心子正秀','大慶直胤']},
  {n:'154',t:'江戸紫花合 雪割草',            b:'',                                       s:['源清麿','大慶直胤']},
  {n:'155',t:'江戸紫花合 朝顔',              b:'江戸の記憶 江戸',                        s:['源清麿','大慶直胤']},
  {n:'156',t:'モテモテが世を救う？',          b:'',                                       s:['包丁藤四郎','丙子椒林剣']},
  {n:'157',t:'太子の話',                      b:'江戸の記憶 大阪（大阪冬の陣）',          s:['七星剣','丙子椒林剣']},
  {n:'158',t:'正宗の役目',                    b:'',                                       s:['石田正宗','九鬼正宗']},
  {n:'159',t:'夢を運ぶ船',                    b:'',                                       s:['陸奥守吉行','九鬼正宗']},
  {n:'160',t:'三本の矢の刀たち',              b:'',                                       s:['毛利藤四郎','九鬼正宗']},
  {n:'161',t:'友だち、あらためて',            b:'',                                       s:['火車切','九鬼正宗']},
  {n:'162',t:'翼をもとめて',                  b:'',                                       s:['秋田藤四郎','雲生']},
  {n:'163',t:'一家一線',                      b:'',                                       s:['姫鶴一文字','道誉一文字']},
  {n:'164',t:'対極の好敵手',                  b:'',                                       s:['小竜景光','道誉一文字']},
  {n:'165',t:'目に見えぬ束縛',               b:'',                                       s:['亀甲貞宗','道誉一文字']},
  {n:'166',t:'婆娑羅の深層',                  b:'',                                       s:['京極正宗','道誉一文字']},
  {n:'167',t:'雲居なす予報図',               b:'',                                       s:['雲生','雲次']},
  {n:'168',t:'蛍火と陽炎',                    b:'',                                       s:['蛍丸','面影']},
  {n:'169',t:'陽炎にゆらめく',               b:'',                                       s:['明石国行','面影']},
  {n:'170',t:'蛍火に明からむ',               b:'',                                       s:['明石国行','蛍丸']},
  {n:'171',t:'漬物は辛じょっぱで',            b:'維新の記憶 会津',                        s:['信濃藤四郎','古備前信房']},
  {n:'172',t:'波乗りらぶぴーす',              b:'',                                       s:['笹貫','古備前信房']},
  {n:'173',t:'バリのり古備前！',              b:'',                                       s:['八丁念仏','古備前信房']},
  {n:'174',t:'童子切はここか？',              b:'',                                       s:['大包平','童子切安綱 剥落']},
  {n:'175',t:'天下五剣は揃えども',            b:'',                                       s:['三日月宗近','童子切安綱 剥落']},
  {n:'176',t:'津山の赤と白',                  b:'',                                       s:['石田正宗','童子切安綱 剥落']},
  {n:'177',t:'星の索を編んで',               b:'',                                       s:['篭手切江','倶利伽羅江']},
  {n:'178',t:'蠍炎',                          b:'織豊の記憶 越前',                        s:['松井江','倶利伽羅江']},
  {n:'179',t:'本丸からの百韻',               b:'',                                       s:['古今伝授の太刀','倶利伽羅江']},
  {n:'180',t:'孝行刀の話',                    b:'',                                       s:['不動行光','倶利伽羅江']},
  {n:'181',t:'山と歌と温泉と',               b:'',                                       s:['祢々切丸','三郎国宗']},
  {n:'182',t:'大江戸物見遊山',               b:'江戸の記憶 江戸（元禄）',                s:['ソハヤノツルキ','三郎国宗']},
  {n:'183',t:'眠れる猫と遠鳴きの鶴',         b:'武家の記憶 博多湾（元寇）',              s:['鶴丸国永','三郎国宗']},
  {n:'184',t:'本科と写し',                    b:'',                                       s:['へし切長谷部','安宅切']},
  {n:'185',t:'紫紺の薔薇',                    b:'織豊の記憶 安土',                        s:['実休光忠','安宅切']},
  {n:'186',t:'英雄を追って',                  b:'江戸の記憶 大阪（大阪冬の陣）',          s:['大千鳥十文字槍','二筋樋貞宗']},
  {n:'187',t:'初めまして、改めて',            b:'',                                       s:['鯰尾藤四郎','二筋樋貞宗']},
  {n:'188',t:'空を目指し集え',               b:'',                                       s:['雲生','雲次','雲重']},
  {n:'189',t:'日光の神刀',                    b:'',                                       s:['祢々切丸','柏太刀']},
  {n:'190',t:'元気百倍柏餅',                  b:'',                                       s:['厚藤四郎','柏太刀']},
  {n:'191',t:'薩摩の刀の話',                  b:'',                                       s:['笹貫','波平行安']},
  {n:'192',t:'蒼浪',                          b:'',                                       s:['千代金丸','波平行安']},
  {n:'193',t:'波濤を行く志士',               b:'',                                       s:['陸奥守吉行','波平行安']},
  {n:'194',t:'敵か味方かともだちか',          b:'武家の記憶 厚樫山（阿津賀志山の戦い）',  s:['今剣','狐ヶ崎為次']},
  {n:'195',t:'狐の監査　白山吉光',            b:'',                                       s:['白山吉光','狐ヶ崎為次']},
  {n:'196',t:'桃待ち猿',                      b:'',                                       s:['太閤左文字','桃太郎祐定']},
  {n:'197',t:'唯欲窮千里目',                  b:'',                                       s:['大般若長光','桃太郎祐定']},
  {n:'198',t:'後代は甘え上手で',              b:'',                                       s:['安宅切','桃太郎祐定']},
  {n:'199',t:'蹴球やろうよ！',               b:'',                                       s:['後藤藤四郎','朝倉藤四郎']},
  {n:'200',t:'朝倉家の話',                    b:'織豊の記憶 安土',                        s:['倶利伽羅江','朝倉藤四郎']},
  {n:'201',t:'躍動する蹴道を行け',            b:'',                                       s:['朝倉藤四郎','八八王国吉']},
  {n:'202',t:'海道一の弓取り',               b:'織豊の記憶 本能寺',                      s:['江雪左文字','八八王国吉']},
  {n:'203',t:'神烏に導かれ',                  b:'',                                       s:['小烏丸','厳島の友成']},
  {n:'204',t:'陽だまりに鳥たち',              b:'',                                       s:['鶯丸','厳島の友成']},
];

// ===== 立ち絵マスターデータ =====

const OVERVIEW_ART_TYPES = ['負傷', '真剣必殺', '内番', '軽装', '祝装'];

const _TACHIE_BASE = [
  ['童子切安綱 剥落', false],
  ['三日月宗近',true],['小狐丸',true],['石切丸',true],['岩融',true],['今剣',true],
  ['大典太光世',true],['ソハヤノツルキ',true],['数珠丸恒次',true],['にっかり青江',true],
  ['鬼丸国綱',true],['鳴狐',true],['一期一振',true],['鯰尾藤四郎',true],['骨喰藤四郎',true],
  ['平野藤四郎',true],['厚藤四郎',true],['後藤藤四郎',true],['信濃藤四郎',true],
  ['前田藤四郎',true],['秋田藤四郎',true],['博多藤四郎',true],['乱藤四郎',true],
  ['五虎退',true],['薬研藤四郎',true],['包丁藤四郎',true],
  ['大包平',true],['鶯丸',true],['明石国行',true],['蛍丸',true],['愛染国俊',true],
  ['千子村正',true],['蜻蛉切',true],['物吉貞宗',true],['太鼓鐘貞宗',true],['亀甲貞宗',true],
  ['燭台切光忠',true],['大般若長光',true],['小竜景光',true],
  ['江雪左文字',true],['宗三左文字',true],['小夜左文字',true],
  ['加州清光',true],['大和守安定',true],['歌仙兼定',true],['和泉守兼定',true],['陸奥守吉行',true],
  ['山姥切国広',true],['山伏国広',true],['堀川国広',true],
  ['蜂須賀虎徹',true],['浦島虎徹',true],['長曽祢虎徹',true],
  ['髭切',true,'特一','特二','特三'],
  ['膝丸',true,'特一','特二'],
  ['大倶利伽羅',true],['へし切長谷部',true],['不動行光',true],
  ['獅子王',true],['小烏丸',true],['抜丸',true],['同田貫正国',true],['鶴丸国永',true],
  ['太郎太刀',true],['次郎太刀',true],['日本号',true],['御手杵',true],['巴形薙刀',true],
  ['毛利藤四郎',true],['篭手切江',true],['謙信景光',true],['小豆長光',true],['日向正宗',true],
  ['静形薙刀',true],['南泉一文字',true],['千代金丸',true],['山姥切長義',true],['豊前江',true],
  ['祢々切丸',true],['白山吉光',true],['南海太郎朝尊',true],['肥前忠広',true],['北谷菜切',true],
  ['桑名江',true],['水心子正秀',true],['源清麿',true],['松井江',true],
  ['山鳥毛',true],['古今伝授の太刀',true],['地蔵行平',true],['治金丸',true],
  ['日光一文字',true],['太閤左文字',true],['五月雨江',true],['大千鳥十文字槍',true],
  ['泛塵',true],['一文字則宗',true],['村雲江',true],['姫鶴一文字',true],['福島光忠',true],
  ['七星剣',true],['丙子椒林剣',true],['稲葉江',true],['笹貫',true],['人間無骨',true],
  ['八丁念仏',true],['石田正宗',true],['実休光忠',true],['京極正宗',true],['孫六兼元',true],
  ['後家兼光',true],['火車切',true],['富田江',true],['大慶直胤',true],['九鬼正宗',true],
  ['雲生',true],['道誉一文字',true],['雲次',true],['面影',true],['古備前信房',true],
  ['倶利伽羅江',true],['三郎国宗',true],['安宅切',true],['二筋樋貞宗',true],['雲重',true],
  ['柏太刀',true],['波平行安',true],['狐ヶ崎為次',true],['桃太郎祐定',true],
  ['朝倉藤四郎',true],['八八王国吉',true],['厳島の友成',true],
];

const TACHIE_SWORDS = (() => {
  const r = [];
  for (const [name, hasKiwame, ...extra] of _TACHIE_BASE) {
    if (!hasKiwame && extra.length === 0) {
      r.push({ key: name, stage: '' });
    } else {
      r.push({ key: name, stage: '初' });
      for (const e of extra) r.push({ key: name + e, stage: e });
      if (hasKiwame) r.push({ key: name + '極', stage: '極' });
    }
  }
  return r;
})();

// ===== ストレージ =====

function loadSwords() {
  try { return JSON.parse(localStorage.getItem('swords') || '[]'); }
  catch { return []; }
}
function saveSwords(list) { localStorage.setItem('swords', JSON.stringify(list)); }

function loadKaiso() {
  try { return JSON.parse(localStorage.getItem('kaiso') || '[]'); }
  catch { return []; }
}
function saveKaiso(list) { localStorage.setItem('kaiso', JSON.stringify(list)); }

function loadMissions() {
  try { return JSON.parse(localStorage.getItem('missions') || '[]'); }
  catch { return []; }
}
function saveMissions(list) { localStorage.setItem('missions', JSON.stringify(list)); }

function loadShugyo() {
  try { return JSON.parse(localStorage.getItem('shugyo') || '[]'); }
  catch { return []; }
}
function saveShugyo(list) { localStorage.setItem('shugyo', JSON.stringify(list)); }

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function loadSanpo() {
  try {
    const data = JSON.parse(localStorage.getItem('sanpo') || 'null');
    if (data && data.date === todayStr()) return data;
  } catch {}
  return { count: 0, date: todayStr() };
}
function saveSanpo(data) { localStorage.setItem('sanpo', JSON.stringify(data)); }

function loadTachieMap() {
  try { return JSON.parse(localStorage.getItem('tachieMap') || '{}'); }
  catch { return {}; }
}
function saveTachieMap(data) { localStorage.setItem('tachieMap', JSON.stringify(data)); }

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
function emptyTachie() {
  const t = {};
  TACHIE_KEYS.forEach(k => t[k] = false);
  return t;
}

// ===== 状態 =====

let swords   = loadSwords();
let kaiso    = loadKaiso();
let missions = loadMissions();
let shugyo   = loadShugyo();
let sanpo      = loadSanpo();
let tachieMap  = loadTachieMap();
let currentTab = 'swords';

// 刀剣用
let filterType    = 'all';
let searchQuery   = '';
let sortKey       = 'level-desc';
let showUnowned   = false;
let editingId     = null;
let selectedType  = '';
let selectedOwned = true;
let editingTachie = { initial: emptyTachie(), kiwame: emptyTachie() };

// 回想用
let kaisoFilter     = 'all';
let editingKaisoId  = null;
let kaisoFormSwords = [];

// 任務用
let missionFilter    = 'all';
let editingMissionId = null;

// 修行用
let editingShugyoId = null;

// ===== ユーティリティ =====

function formatTs(ts) {
  if (!ts) return null;
  const d = new Date(ts);
  return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
function formatExp(n) { return (n || 0).toLocaleString('ja-JP'); }

function getDisplayName(sword) {
  const dups = swords.filter(s => s.name === sword.name);
  if (dups.length <= 1) return sword.name;
  const nums = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];
  return sword.name + (nums[(sword.instance || 1) - 1] || ` (${sword.instance})`);
}
function tachieCount(obj) { return TACHIE_KEYS.filter(k => obj && obj[k]).length; }

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ===== タブ切り替え =====

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });

  const panels = {
    swords:   document.getElementById('swordContent'),
    kaiso:    document.getElementById('kaisoContent'),
    missions: document.getElementById('missionContent'),
    shugyo:   document.getElementById('shugyoContent'),
    sanpo:    document.getElementById('sanpoContent'),
    tachie:   document.getElementById('tachieContent'),
  };
  Object.entries(panels).forEach(([key, el]) => {
    if (el) el.style.display = key === tab ? '' : 'none';
  });

  document.getElementById('addBtn').style.display = (tab === 'sanpo' || tab === 'tachie') ? 'none' : '';
  if (tab === 'sanpo') renderSanpo();
  updateHeader();
}

function updateHeader() {
  const title = document.getElementById('headerTitle');
  const count = document.getElementById('totalCount');
  if (currentTab === 'swords') {
    title.textContent = '⚔ 刀剣管理帳';
    count.textContent = swords.filter(s => s.owned !== false).length + '振';
  } else if (currentTab === 'kaiso') {
    title.textContent = '💭 回想管理';
    const col = kaiso.filter(k => k.collected).length;
    count.textContent = col + '/' + kaiso.length + ' 回収';
  } else if (currentTab === 'missions') {
    title.textContent = '🗒 任務管理';
    const done = missions.filter(m => m.completed).length;
    count.textContent = done + '/' + missions.length + ' 達成';
  } else if (currentTab === 'shugyo') {
    title.textContent = '⛩ 修行管理';
    count.textContent = shugyo.length + '件 修行中';
  } else if (currentTab === 'sanpo') {
    title.textContent = '🐾 散歩';
    count.textContent = sanpo.count + '本';
  } else if (currentTab === 'tachie') {
    title.textContent = '🖼 立ち絵管理';
    const total = TACHIE_SWORDS.length * OVERVIEW_ART_TYPES.length;
    const collected = Object.values(tachieMap).reduce(
      (s, v) => s + Object.values(v).filter(Boolean).length, 0);
    count.textContent = `${collected}/${total}`;
  }
}

// ===== 刀剣: フィルタリング =====

function getFiltered() {
  let list = [...swords];
  if (!showUnowned) list = list.filter(s => s.owned !== false);
  if (filterType !== 'all') list = list.filter(s => s.type === filterType);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(s => s.name.toLowerCase().includes(q));
  }
  list.sort((a, b) => {
    if (a.favorite && !b.favorite) return -1;
    if (!a.favorite && b.favorite) return 1;
    switch (sortKey) {
      case 'kiwame':
        if (a.kiwame && !b.kiwame) return -1;
        if (!a.kiwame && b.kiwame) return 1;
        return (b.level || 1) - (a.level || 1);
      case 'initial':
        if (!a.kiwame && b.kiwame) return -1;
        if (a.kiwame && !b.kiwame) return 1;
        return (b.level || 1) - (a.level || 1);
      case 'shugyo':
        if (a.shugyoCandidate && !b.shugyoCandidate) return -1;
        if (!a.shugyoCandidate && b.shugyoCandidate) return 1;
        return (b.level || 1) - (a.level || 1);
      case 'level-desc': return (b.level || 1) - (a.level || 1);
      case 'level-asc':  return (a.level || 1) - (b.level || 1);
      case 'added':      return (b.addedAt || 0) - (a.addedAt || 0);
      default:           return a.name.localeCompare(b.name, 'ja');
    }
  });
  return list;
}

// ===== 刀剣: 統計・レンダリング =====

function renderStats() {
  const bar = document.getElementById('statsBar');
  const owned = swords.filter(s => s.owned !== false);
  const chips = TYPES.map(t => {
    const n = owned.filter(s => s.type === t).length;
    if (n === 0) return '';
    const st = TYPE_STYLE[t] || {};
    return `<span class="stat-chip">
      <span class="stat-type" style="color:${st.color}">${t}</span>
      <span class="stat-num">${n}</span>
    </span>`;
  }).join('');
  bar.innerHTML = chips || '<span class="stat-chip"><span class="stat-type">所持なし</span></span>';
}

function renderSwords() {
  const list   = document.getElementById('swordList');
  const empty  = document.getElementById('emptyState');
  const count  = document.getElementById('resultCount');
  updateHeader();
  renderStats();

  const filtered = getFiltered();
  count.textContent = filtered.length + '振';

  if (filtered.length === 0) {
    list.style.display = 'none';
    empty.style.display = 'flex';
    return;
  }
  list.style.display = 'grid';
  empty.style.display = 'none';

  list.innerHTML = filtered.map(s => {
    const st      = TYPE_STYLE[s.type] || {};
    const owned   = s.owned !== false;
    const iCount  = tachieCount(s.tachie?.initial);
    const kCount  = tachieCount(s.tachie?.kiwame);
    const tsLevel = formatTs(s.levelUpdatedAt);
    const tsExp   = formatTs(s.expUpdatedAt);
    const showExp = s.exp > 0 || s.expUpdatedAt;

    return `
    <div class="sword-card${s.favorite ? ' is-favorite' : ''}${!owned ? ' is-unowned' : ''}${s.shugyoCandidate ? ' is-shugyo-card' : ''}"
      data-id="${s.id}" role="button" tabindex="0">
      <div class="card-top">
        <div class="card-badges">
          <span class="badge badge-type" style="background:${st.bg};color:${st.color};border:1px solid ${st.border}">${s.type}</span>
          ${s.kiwame ? '<span class="badge badge-kiwame">極</span>' : ''}
          ${s.shugyoCandidate ? '<span class="badge badge-shugyo">修行</span>' : ''}
        </div>
        ${s.favorite ? '<span class="badge-fav">⭐</span>' : ''}
      </div>
      <div class="card-name">${esc(getDisplayName(s))}${!owned ? '<span class="unowned-tag">未入手</span>' : ''}</div>
      <div class="card-level">Lv.<strong>${s.level || 1}</strong>${tsLevel ? `<span class="ts">${tsLevel}</span>` : ''}</div>
      ${showExp ? `<div class="card-exp">Exp <strong>${formatExp(s.exp)}</strong>${tsExp ? `<span class="ts">${tsExp}</span>` : ''}</div>` : ''}
      ${s.ranbuLevel != null ? `<div class="card-ranbu">乱舞 Lv.<strong>${s.ranbuLevel}</strong></div>` : ''}
      <div class="card-tachie">
        <span class="tachie-pill${iCount === TACHIE_TOTAL ? ' is-complete' : ''}">初 ${iCount}/${TACHIE_TOTAL}</span>
        ${s.kiwame ? `<span class="tachie-pill${kCount === TACHIE_TOTAL ? ' is-complete' : ''}">極 ${kCount}/${TACHIE_TOTAL}</span>` : ''}
      </div>
      ${s.note ? `<div class="card-note">${esc(s.note)}</div>` : ''}
    </div>`;
  }).join('');

  list.querySelectorAll('.sword-card').forEach(card => {
    card.addEventListener('click', () => openEdit(card.dataset.id));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') openEdit(card.dataset.id);
    });
  });
}

// ===== 刀剣: 立ち絵ボタン =====

function buildTachieButtons() {
  ['Initial', 'Kiwame'].forEach(Group => {
    const container = document.getElementById('tachie' + Group);
    container.innerHTML = TACHIE_KEYS.map(k =>
      `<button type="button" class="tachie-btn" data-group="${Group.toLowerCase()}" data-key="${k}">${k}</button>`
    ).join('');
    container.querySelectorAll('.tachie-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        editingTachie[btn.dataset.group][btn.dataset.key] = !editingTachie[btn.dataset.group][btn.dataset.key];
        btn.classList.toggle('is-collected', editingTachie[btn.dataset.group][btn.dataset.key]);
        updateTachieCount();
      });
    });
  });
}

function syncTachieButtons() {
  ['initial', 'kiwame'].forEach(g => {
    const Group = g === 'initial' ? 'Initial' : 'Kiwame';
    document.querySelectorAll(`#tachie${Group} .tachie-btn`).forEach(btn => {
      btn.classList.toggle('is-collected', editingTachie[g][btn.dataset.key] === true);
    });
  });
  updateTachieCount();
}

function updateTachieCount() {
  const ic = tachieCount(editingTachie.initial);
  const kc = tachieCount(editingTachie.kiwame);
  const el = document.getElementById('tachieTotal');
  if (el) el.textContent = ` ${ic + kc}/${TACHIE_TOTAL * 2}`;
}

function syncOwnedButtons() {
  document.querySelectorAll('.owned-btn').forEach(btn => {
    btn.classList.toggle('is-selected', (btn.dataset.value === 'true') === selectedOwned);
  });
}

// ===== 刀剣: モーダル =====

function openAdd() {
  editingId = null;
  selectedType = '';
  selectedOwned = true;
  editingTachie = { initial: emptyTachie(), kiwame: emptyTachie() };
  document.getElementById('modalTitle').textContent = '刀剣を追加';
  document.getElementById('swordForm').reset();
  document.getElementById('inputLevel').value = 1;
  document.getElementById('inputExp').value   = 0;
  document.getElementById('levelTs').textContent = '';
  document.getElementById('expTs').textContent   = '';
  document.getElementById('inputRanbu').value         = 1;
  document.getElementById('deleteBtn').style.display = 'none';
  syncTypeButtons();
  syncOwnedButtons();
  syncTachieButtons();
  showSwordModal();
}

function openEdit(id) {
  const s = swords.find(x => x.id === id);
  if (!s) return;
  editingId     = id;
  selectedType  = s.type;
  selectedOwned = s.owned !== false;
  editingTachie = {
    initial: { ...emptyTachie(), ...(s.tachie?.initial || {}) },
    kiwame:  { ...emptyTachie(), ...(s.tachie?.kiwame  || {}) },
  };
  document.getElementById('modalTitle').textContent   = '刀剣を編集';
  document.getElementById('inputName').value          = s.name;
  document.getElementById('inputType').value          = s.type;
  document.getElementById('inputLevel').value         = s.level || 1;
  document.getElementById('inputExp').value           = s.exp   || 0;
  document.getElementById('levelTs').textContent      = formatTs(s.levelUpdatedAt) ? `更新: ${formatTs(s.levelUpdatedAt)}` : '';
  document.getElementById('expTs').textContent        = formatTs(s.expUpdatedAt)   ? `更新: ${formatTs(s.expUpdatedAt)}`   : '';
  document.getElementById('inputRanbu').value          = s.ranbuLevel      || 1;
  document.getElementById('inputKiwame').checked      = s.kiwame          || false;
  document.getElementById('inputShugyo').checked      = s.shugyoCandidate || false;
  document.getElementById('inputFavorite').checked    = s.favorite        || false;
  document.getElementById('inputNote').value          = s.note            || '';
  document.getElementById('deleteBtn').style.display  = 'block';
  syncTypeButtons();
  syncOwnedButtons();
  syncTachieButtons();
  showSwordModal();
}

function showSwordModal() {
  document.getElementById('modalOverlay').classList.add('is-open');
  setTimeout(() => document.getElementById('inputName').focus(), 300);
}
function hideSwordModal() {
  document.getElementById('modalOverlay').classList.remove('is-open');
}

function syncTypeButtons() {
  document.querySelectorAll('.type-btn').forEach(btn => {
    btn.classList.toggle('is-selected', btn.dataset.value === selectedType);
  });
  document.getElementById('inputType').value = selectedType;
}

// ===== 刀剣: 保存・削除 =====

function onSwordSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('inputName').value.trim();
  const type = document.getElementById('inputType').value;
  if (!name) { alert('刀剣名を入力してください'); return; }
  if (!type) { alert('刀種を選択してください'); return; }

  const newLevel = parseInt(document.getElementById('inputLevel').value) || 1;
  const newExp   = parseInt(document.getElementById('inputExp').value)   || 0;

  let levelUpdatedAt, expUpdatedAt, instance;
  if (editingId) {
    const orig = swords.find(s => s.id === editingId);
    levelUpdatedAt = newLevel !== (orig.level || 1) ? Date.now() : (orig.levelUpdatedAt || null);
    expUpdatedAt   = newExp   !== (orig.exp   || 0) ? Date.now() : (orig.expUpdatedAt   || null);
    instance = orig.instance || 1;
  } else {
    levelUpdatedAt = Date.now();
    expUpdatedAt   = Date.now();
    instance = swords.filter(s => s.name === name).length + 1;
  }

  const data = {
    name, type, instance,
    owned: selectedOwned,
    level: newLevel, levelUpdatedAt,
    exp:   newExp,   expUpdatedAt,
    ranbuLevel:      parseInt(document.getElementById('inputRanbu').value) || 1,
    kiwame:          document.getElementById('inputKiwame').checked,
    shugyoCandidate: document.getElementById('inputShugyo').checked,
    favorite:        document.getElementById('inputFavorite').checked,
    tachie: {
      initial: { ...editingTachie.initial },
      kiwame:  { ...editingTachie.kiwame  },
    },
    note: document.getElementById('inputNote').value.trim(),
  };

  if (editingId) {
    const idx = swords.findIndex(s => s.id === editingId);
    if (idx !== -1) swords[idx] = { ...swords[idx], ...data };
  } else {
    swords.push({ id: uid(), addedAt: Date.now(), ...data });
  }
  saveSwords(swords);
  renderSwords();
  hideSwordModal();
}

function onSwordDelete() {
  if (!editingId) return;
  const s = swords.find(x => x.id === editingId);
  if (!s) return;
  if (confirm(`「${s.name}」を削除しますか？`)) {
    swords = swords.filter(x => x.id !== editingId);
    saveSwords(swords);
    renderSwords();
    hideSwordModal();
  }
}

// ===== 回想: フィルタリング・レンダリング =====

function getKaisoFiltered() {
  let list = [...kaiso];
  if (kaisoFilter === 'uncollected') list = list.filter(k => !k.collected);
  if (kaisoFilter === 'collected')   list = list.filter(k =>  k.collected);
  return list;
}

function renderKaiso() {
  const list     = document.getElementById('kaisoList');
  const empty    = document.getElementById('kaisoEmpty');
  const progress = document.getElementById('kaisoProgress');

  updateHeader();

  const collected = kaiso.filter(k => k.collected).length;
  progress.textContent = `${collected} / ${kaiso.length} 回収済み`;

  const filtered = getKaisoFiltered();

  if (filtered.length === 0) {
    list.style.display = 'none';
    empty.style.display = 'flex';
    return;
  }
  list.style.display = 'block';
  empty.style.display = 'none';

  list.innerHTML = filtered.map(k => {
    const hasSwords = k.swords && k.swords.length > 0;
    return `
    <div class="kaiso-card${k.collected ? ' is-collected' : ''}" data-id="${k.id}" role="button" tabindex="0">
      <div class="kaiso-card-body">
        <div class="kaiso-num">回想${k.number ? ` #${esc(k.number)}` : ''}</div>
        ${hasSwords ? `
        <div class="kaiso-swords">
          ${k.swords.map(s => `<span class="kaiso-sword-chip">${esc(s)}</span>`).join('')}
        </div>` : ''}
        ${k.battlefield ? `
        <div class="kaiso-info">
          <span class="kaiso-info-label">戦場</span>${esc(k.battlefield)}
        </div>` : ''}
        ${k.otherConditions ? `
        <div class="kaiso-info">
          <span class="kaiso-info-label">タイトル</span>${esc(k.otherConditions)}
        </div>` : ''}
      </div>
      <button class="kaiso-check-btn${k.collected ? ' is-collected' : ''}"
        data-id="${k.id}" aria-label="回収状態を切り替え" type="button">
        ${k.collected ? '✓' : ''}
      </button>
    </div>`;
  }).join('');

  list.querySelectorAll('.kaiso-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('.kaiso-check-btn')) return;
      openKaisoEdit(card.dataset.id);
    });
  });

  list.querySelectorAll('.kaiso-check-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleKaisoCollected(btn.dataset.id);
    });
  });
}

function toggleKaisoCollected(id) {
  const idx = kaiso.findIndex(k => k.id === id);
  if (idx !== -1) {
    kaiso[idx].collected = !kaiso[idx].collected;
    saveKaiso(kaiso);
    renderKaiso();
  }
}

// ===== 回想: 刀剣タグ入力 =====

function renderKaisoSwordTags() {
  const container = document.getElementById('kaisoSwordTags');
  if (kaisoFormSwords.length === 0) {
    container.innerHTML = '';
    return;
  }
  container.innerHTML = kaisoFormSwords.map(name => `
    <span class="sword-tag">
      ${esc(name)}
      <button type="button" class="tag-remove" data-name="${esc(name)}" aria-label="${esc(name)}を削除">×</button>
    </span>
  `).join('');
  container.querySelectorAll('.tag-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      kaisoFormSwords = kaisoFormSwords.filter(n => n !== btn.dataset.name);
      renderKaisoSwordTags();
    });
  });
}

function addKaisoSword() {
  const input = document.getElementById('kaisoSwordInput');
  const name  = input.value.trim();
  if (name && !kaisoFormSwords.includes(name)) {
    kaisoFormSwords.push(name);
    renderKaisoSwordTags();
  }
  input.value = '';
  input.focus();
}

// ===== 回想: モーダル =====

function openKaisoAdd() {
  editingKaisoId = null;
  kaisoFormSwords = [];
  document.getElementById('kaisoModalTitle').textContent = '回想を追加';
  document.getElementById('kaisoForm').reset();
  document.getElementById('kaisoDeleteBtn').style.display = 'none';
  renderKaisoSwordTags();
  showKaisoModal();
}

function openKaisoEdit(id) {
  const k = kaiso.find(x => x.id === id);
  if (!k) return;
  editingKaisoId  = id;
  kaisoFormSwords = [...(k.swords || [])];
  document.getElementById('kaisoModalTitle').textContent    = '回想を編集';
  document.getElementById('kaisoNumber').value              = k.number           || '';
  document.getElementById('kaisoBattlefield').value         = k.battlefield       || '';
  document.getElementById('kaisoOther').value               = k.otherConditions   || '';
  document.getElementById('kaisoCollected').checked         = k.collected         || false;
  document.getElementById('kaisoDeleteBtn').style.display   = 'block';
  renderKaisoSwordTags();
  showKaisoModal();
}

function showKaisoModal() {
  document.getElementById('kaisoModalOverlay').classList.add('is-open');
  setTimeout(() => document.getElementById('kaisoNumber').focus(), 300);
}
function hideKaisoModal() {
  document.getElementById('kaisoModalOverlay').classList.remove('is-open');
}

// ===== 回想: 保存・削除 =====

function onKaisoSubmit(e) {
  e.preventDefault();
  const data = {
    number:          document.getElementById('kaisoNumber').value.trim(),
    swords:          [...kaisoFormSwords],
    battlefield:     document.getElementById('kaisoBattlefield').value.trim(),
    otherConditions: document.getElementById('kaisoOther').value.trim(),
    collected:       document.getElementById('kaisoCollected').checked,
  };

  if (editingKaisoId) {
    const idx = kaiso.findIndex(k => k.id === editingKaisoId);
    if (idx !== -1) kaiso[idx] = { ...kaiso[idx], ...data };
  } else {
    kaiso.push({ id: uid(), addedAt: Date.now(), ...data });
  }
  saveKaiso(kaiso);
  renderKaiso();
  hideKaisoModal();
}

function onKaisoDelete() {
  if (!editingKaisoId) return;
  const k = kaiso.find(x => x.id === editingKaisoId);
  if (!k) return;
  const label = k.number ? `回想 #${k.number}` : '回想';
  if (confirm(`「${label}」を削除しますか？`)) {
    kaiso = kaiso.filter(x => x.id !== editingKaisoId);
    saveKaiso(kaiso);
    renderKaiso();
    hideKaisoModal();
  }
}

// ===== 修行: ユーティリティ =====

function toDatetimeLocal(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

function formatCountdown(returnAt) {
  const diff = returnAt - Date.now();
  if (diff <= 0) return null;
  const days    = Math.floor(diff / 864e5);
  const hours   = Math.floor((diff % 864e5) / 36e5);
  const minutes = Math.floor((diff % 36e5) / 6e4);
  if (days > 0)  return `あと ${days}日 ${hours}時間`;
  if (hours > 0) return `あと ${hours}時間 ${minutes}分`;
  return `あと ${minutes}分`;
}

function countdownCls(returnAt) {
  const diff = returnAt - Date.now();
  if (diff <= 0)        return 'countdown-done';
  if (diff < 864e5)     return 'countdown-urgent'; // 1日未満
  if (diff < 3 * 864e5) return 'countdown-warn';   // 3日未満
  return 'countdown-ok';
}

// ===== 修行: レンダリング =====

function renderShugyo() {
  const list  = document.getElementById('shugyoList');
  const empty = document.getElementById('shugyoEmpty');
  const bar   = document.getElementById('shugyoHeaderBar');

  updateHeader();

  // 帰還予定が早い順
  const sorted = [...shugyo].sort((a, b) => a.returnAt - b.returnAt);

  // ヘッダーバー（帰還済みがいれば警告）
  const returned = sorted.filter(s => !formatCountdown(s.returnAt));
  bar.innerHTML = returned.length
    ? `<div class="shugyo-alert">帰還済みが ${returned.length}件 あります</div>`
    : '';

  if (sorted.length === 0) {
    list.style.display = 'none';
    empty.style.display = 'flex';
    return;
  }
  list.style.display = 'block';
  empty.style.display = 'none';

  list.innerHTML = sorted.map(s => {
    const countdown = formatCountdown(s.returnAt);
    const cls       = countdownCls(s.returnAt);
    const letters   = s.letters || [false, false, false];
    const letterBtns = ['一', '二', '三'].map((label, i) =>
      `<button class="letter-btn${letters[i] ? ' is-received' : ''}"
        data-id="${s.id}" data-idx="${i}" type="button">${label}</button>`
    ).join('');

    return `
    <div class="shugyo-card${!countdown ? ' is-returned' : ''}" data-id="${s.id}" role="button" tabindex="0">
      <div class="shugyo-name">${esc(s.swordName)}</div>
      <div class="shugyo-countdown ${cls}">${countdown || '帰還しました！'}</div>
      <div class="shugyo-dates">
        <span>帰還予定 ${formatTs(s.returnAt)}</span>
        <span>出発 ${formatTs(s.departureAt)}</span>
      </div>
      <div class="letter-row">
        <span class="letter-label">手紙</span>
        ${letterBtns}
      </div>
    </div>`;
  }).join('');

  list.querySelectorAll('.shugyo-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('.letter-btn')) return;
      openShugyoEdit(card.dataset.id);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') openShugyoEdit(card.dataset.id);
    });
  });

  list.querySelectorAll('.letter-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleLetter(btn.dataset.id, parseInt(btn.dataset.idx));
    });
  });
}

function toggleLetter(id, idx) {
  const s = shugyo.find(x => x.id === id);
  if (!s) return;
  if (!s.letters) s.letters = [false, false, false];
  s.letters[idx] = !s.letters[idx];
  saveShugyo(shugyo);
  renderShugyo();
}

// ===== 修行: モーダル =====

function openShugyoAdd() {
  editingShugyoId = null;
  document.getElementById('shugyoModalTitle').textContent = '修行を追加';
  document.getElementById('shugyoForm').reset();
  document.getElementById('shugyoDeparture').value = toDatetimeLocal(Date.now());
  document.getElementById('shugyoReturn').value    = '';
  document.getElementById('shugyoDeleteBtn').style.display = 'none';
  showShugyoModal();
}

function openShugyoEdit(id) {
  const s = shugyo.find(x => x.id === id);
  if (!s) return;
  editingShugyoId = id;
  const letters = s.letters || [false, false, false];
  document.getElementById('shugyoModalTitle').textContent = '修行を編集';
  document.getElementById('shugyoSwordName').value        = s.swordName || '';
  document.getElementById('shugyoDeparture').value        = toDatetimeLocal(s.departureAt);
  document.getElementById('shugyoReturn').value           = toDatetimeLocal(s.returnAt);
  for (let i = 0; i < 3; i++) {
    document.getElementById(`shugyoLetter${i}`).checked = letters[i];
  }
  document.getElementById('shugyoDeleteBtn').style.display = 'block';
  showShugyoModal();
}

function showShugyoModal() {
  document.getElementById('shugyoModalOverlay').classList.add('is-open');
  setTimeout(() => document.getElementById('shugyoSwordName').focus(), 300);
}
function hideShugyoModal() {
  document.getElementById('shugyoModalOverlay').classList.remove('is-open');
}

// ===== 修行: 保存・削除 =====

function onShugyoSubmit(e) {
  e.preventDefault();
  const name   = document.getElementById('shugyoSwordName').value.trim();
  const depVal = document.getElementById('shugyoDeparture').value;
  const retVal = document.getElementById('shugyoReturn').value;
  if (!name)   { alert('刀剣名を入力してください'); return; }
  if (!depVal) { alert('出発日時を入力してください'); return; }
  if (!retVal) { alert('帰還予定日時を入力してください'); return; }

  const letters = [0, 1, 2].map(i => document.getElementById(`shugyoLetter${i}`).checked);
  const data = {
    swordName:   name,
    departureAt: new Date(depVal).getTime(),
    returnAt:    new Date(retVal).getTime(),
    letters,
  };

  if (editingShugyoId) {
    const idx = shugyo.findIndex(s => s.id === editingShugyoId);
    if (idx !== -1) shugyo[idx] = { ...shugyo[idx], ...data };
  } else {
    shugyo.push({ id: uid(), addedAt: Date.now(), ...data });
  }
  saveShugyo(shugyo);
  renderShugyo();
  hideShugyoModal();
}

function onShugyoDelete() {
  if (!editingShugyoId) return;
  const s = shugyo.find(x => x.id === editingShugyoId);
  if (!s) return;
  if (confirm(`「${s.swordName}」の修行記録を削除しますか？`)) {
    shugyo = shugyo.filter(x => x.id !== editingShugyoId);
    saveShugyo(shugyo);
    renderShugyo();
    hideShugyoModal();
  }
}

// ===== 散歩 =====

function renderSanpo() {
  sanpo = loadSanpo(); // 日付が変わっていればリセット済みの値を取得
  const d = new Date(sanpo.date);
  document.getElementById('sanpoDate').textContent =
    `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`;
  document.getElementById('sanpoCount').textContent = sanpo.count;
  updateHeader();
}

function incrementSanpo() {
  sanpo = loadSanpo();
  sanpo.count++;
  saveSanpo(sanpo);
  document.getElementById('sanpoCount').textContent = sanpo.count;
  updateHeader();
}

function decrementSanpo() {
  sanpo = loadSanpo();
  if (sanpo.count <= 0) return;
  sanpo.count--;
  saveSanpo(sanpo);
  document.getElementById('sanpoCount').textContent = sanpo.count;
  updateHeader();
}

function resetSanpo() {
  sanpo.count = 0;
  saveSanpo(sanpo);
  document.getElementById('sanpoCount').textContent = 0;
  updateHeader();
}

// ===== 立ち絵タブ =====

function renderTachieTab() {
  const wrap = document.getElementById('tachieTableWrap');
  if (!wrap) return;

  // ヘッダー行: 刀剣名コーナー + 立ち絵種別 5列
  let html = '<table class="tachie-tbl"><thead><tr><th class="tachie-corner">刀剣男士</th>';
  for (const art of OVERVIEW_ART_TYPES) {
    html += `<th class="tachie-col-h">${esc(art)}</th>`;
  }
  html += '</tr></thead><tbody>';

  // データ行: 各刀剣 1行 × 5チェックボックス
  for (const s of TACHIE_SWORDS) {
    let baseName, stageHtml = '';
    if (!s.stage) {
      baseName = s.key;
    } else if (s.stage === '初') {
      baseName = s.key;
      stageHtml = `<span class="tachie-stage">初</span>`;
    } else if (s.stage === '極') {
      baseName = s.key.slice(0, -1);
      stageHtml = `<span class="tachie-stage is-kiwame">極</span>`;
    } else {
      baseName = s.key.slice(0, -2); // 特一・特二・特三 (2文字)
      stageHtml = `<span class="tachie-stage">${esc(s.stage)}</span>`;
    }

    html += `<tr><th class="tachie-row-h">${esc(baseName)}${stageHtml}</th>`;
    for (const art of OVERVIEW_ART_TYPES) {
      const checked = tachieMap[s.key]?.[art] ? ' checked' : '';
      html += `<td class="tachie-cell"><input type="checkbox" class="tachie-cb" data-key="${esc(s.key)}" data-art="${esc(art)}"${checked}></td>`;
    }
    html += '</tr>';
  }
  html += '</tbody></table>';
  wrap.innerHTML = html;
  updateHeader();
}

// ===== 任務: フィルタリング・レンダリング =====

function getFilteredMissions() {
  let list = [...missions];
  if (missionFilter === 'incomplete') list = list.filter(m => !m.completed);
  if (missionFilter === 'completed')  list = list.filter(m =>  m.completed);
  return list;
}

function renderMissions() {
  const list     = document.getElementById('missionList');
  const empty    = document.getElementById('missionEmpty');
  const progress = document.getElementById('missionProgress');

  updateHeader();

  const done = missions.filter(m => m.completed).length;
  progress.textContent = `${done} / ${missions.length} 達成済み`;

  const filtered = getFilteredMissions();

  if (filtered.length === 0) {
    list.style.display = 'none';
    empty.style.display = 'flex';
    return;
  }
  list.style.display = 'block';
  empty.style.display = 'none';

  list.innerHTML = filtered.map(m => `
    <div class="item-card${m.completed ? ' is-done' : ''}" data-id="${m.id}" role="button" tabindex="0">
      <div class="item-card-body">
        <div class="item-name">${esc(m.name)}</div>
        ${m.conditions ? `<div class="item-info"><span class="item-info-label">条件</span>${esc(m.conditions)}</div>` : ''}
        ${m.rewards    ? `<div class="item-info"><span class="item-info-label">報酬</span>${esc(m.rewards)}</div>`    : ''}
      </div>
      <button class="item-check-btn${m.completed ? ' is-done' : ''}"
        data-id="${m.id}" aria-label="達成状態を切り替え" type="button">
        ${m.completed ? '✓' : ''}
      </button>
    </div>
  `).join('');

  list.querySelectorAll('.item-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('.item-check-btn')) return;
      openMissionEdit(card.dataset.id);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') openMissionEdit(card.dataset.id);
    });
  });

  list.querySelectorAll('.item-check-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleMissionCompleted(btn.dataset.id);
    });
  });
}

function toggleMissionCompleted(id) {
  const idx = missions.findIndex(m => m.id === id);
  if (idx !== -1) {
    missions[idx].completed = !missions[idx].completed;
    saveMissions(missions);
    renderMissions();
  }
}

// ===== 任務: モーダル =====

function openMissionAdd() {
  editingMissionId = null;
  document.getElementById('missionModalTitle').textContent = '任務を追加';
  document.getElementById('missionForm').reset();
  document.getElementById('missionDeleteBtn').style.display = 'none';
  showMissionModal();
}

function openMissionEdit(id) {
  const m = missions.find(x => x.id === id);
  if (!m) return;
  editingMissionId = id;
  document.getElementById('missionModalTitle').textContent    = '任務を編集';
  document.getElementById('missionName').value                = m.name        || '';
  document.getElementById('missionConditions').value          = m.conditions  || '';
  document.getElementById('missionRewards').value             = m.rewards     || '';
  document.getElementById('missionCompleted').checked         = m.completed   || false;
  document.getElementById('missionDeleteBtn').style.display   = 'block';
  showMissionModal();
}

function showMissionModal() {
  document.getElementById('missionModalOverlay').classList.add('is-open');
  setTimeout(() => document.getElementById('missionName').focus(), 300);
}
function hideMissionModal() {
  document.getElementById('missionModalOverlay').classList.remove('is-open');
}

// ===== 任務: 保存・削除 =====

function onMissionSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('missionName').value.trim();
  if (!name) { alert('任務名を入力してください'); return; }

  const data = {
    name,
    conditions: document.getElementById('missionConditions').value.trim(),
    rewards:    document.getElementById('missionRewards').value.trim(),
    completed:  document.getElementById('missionCompleted').checked,
  };

  if (editingMissionId) {
    const idx = missions.findIndex(m => m.id === editingMissionId);
    if (idx !== -1) missions[idx] = { ...missions[idx], ...data };
  } else {
    missions.push({ id: uid(), addedAt: Date.now(), ...data });
  }
  saveMissions(missions);
  renderMissions();
  hideMissionModal();
}

function onMissionDelete() {
  if (!editingMissionId) return;
  const m = missions.find(x => x.id === editingMissionId);
  if (!m) return;
  if (confirm(`「${m.name}」を削除しますか？`)) {
    missions = missions.filter(x => x.id !== editingMissionId);
    saveMissions(missions);
    renderMissions();
    hideMissionModal();
  }
}

// ===== 初期化 =====

function init() {
  // datalist（刀剣名：両モーダルで共有）
  const dl = document.getElementById('swordNames');
  PRESET_NAMES.forEach(n => {
    const opt = document.createElement('option');
    opt.value = n;
    dl.appendChild(opt);
  });

  // 立ち絵ボタンを構築
  buildTachieButtons();

  // ---- タブ切り替え ----
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // ---- FAB: 現在タブに応じたアクション ----
  document.getElementById('addBtn').addEventListener('click', () => {
    if      (currentTab === 'swords')   openAdd();
    else if (currentTab === 'kaiso')    openKaisoAdd();
    else if (currentTab === 'missions') openMissionAdd();
    else                                openShugyoAdd();
  });

  // ---- 刀剣: フィルター ----
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filterType = btn.dataset.type;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSwords();
    });
  });
  document.getElementById('showUnowned').addEventListener('change', e => {
    showUnowned = e.target.checked;
    renderSwords();
  });
  document.getElementById('searchInput').addEventListener('input', e => {
    searchQuery = e.target.value;
    renderSwords();
  });
  document.getElementById('sortSelect').addEventListener('change', e => {
    sortKey = e.target.value;
    renderSwords();
  });

  // ---- 刀剣: モーダル ----
  document.getElementById('modalClose').addEventListener('click', hideSwordModal);
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modalOverlay')) hideSwordModal();
  });
  document.querySelectorAll('.type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedType = btn.dataset.value;
      syncTypeButtons();
    });
  });
  document.querySelectorAll('.owned-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedOwned = btn.dataset.value === 'true';
      syncOwnedButtons();
    });
  });
  document.getElementById('swordForm').addEventListener('submit', onSwordSubmit);
  document.getElementById('deleteBtn').addEventListener('click', onSwordDelete);

  // ---- 回想: フィルター ----
  document.querySelectorAll('.kaiso-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      kaisoFilter = btn.dataset.filter;
      document.querySelectorAll('.kaiso-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderKaiso();
    });
  });

  // ---- 回想: モーダル ----
  document.getElementById('kaisoModalClose').addEventListener('click', hideKaisoModal);
  document.getElementById('kaisoModalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('kaisoModalOverlay')) hideKaisoModal();
  });
  document.getElementById('kaisoForm').addEventListener('submit', onKaisoSubmit);
  document.getElementById('kaisoDeleteBtn').addEventListener('click', onKaisoDelete);

  // 刀剣タグ追加
  document.getElementById('kaisoSwordAdd').addEventListener('click', addKaisoSword);
  document.getElementById('kaisoSwordInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); addKaisoSword(); }
  });

  // ---- 任務: フィルター ----
  document.querySelectorAll('.toolbar-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      // 回想フィルターと任務フィルターを区別してタブごとに切り替え
      const parent = btn.closest('#kaisoContent, #missionContent');
      if (parent && parent.id === 'kaisoContent') {
        kaisoFilter = btn.dataset.filter;
        parent.querySelectorAll('.toolbar-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderKaiso();
      } else {
        missionFilter = btn.dataset.filter;
        parent.querySelectorAll('.toolbar-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderMissions();
      }
    });
  });

  // ---- 任務: モーダル ----
  document.getElementById('missionModalClose').addEventListener('click', hideMissionModal);
  document.getElementById('missionModalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('missionModalOverlay')) hideMissionModal();
  });
  document.getElementById('missionForm').addEventListener('submit', onMissionSubmit);
  document.getElementById('missionDeleteBtn').addEventListener('click', onMissionDelete);

  // ---- 修行: モーダル ----
  document.getElementById('shugyoModalClose').addEventListener('click', hideShugyoModal);
  document.getElementById('shugyoModalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('shugyoModalOverlay')) hideShugyoModal();
  });
  document.getElementById('shugyoForm').addEventListener('submit', onShugyoSubmit);
  document.getElementById('shugyoDeleteBtn').addEventListener('click', onShugyoDelete);

  // 修行カウントダウンを1分ごとに自動更新
  setInterval(() => {
    if (currentTab === 'shugyo') renderShugyo();
  }, 60000);

  // ---- 散歩: カウント ----
  document.getElementById('sanpoIncrBtn').addEventListener('click', incrementSanpo);
  document.getElementById('sanpoDecrBtn').addEventListener('click', decrementSanpo);
  document.getElementById('sanpoResetBtn').addEventListener('click', () => {
    if (confirm('今日のカウントをリセットしますか？')) resetSanpo();
  });

  // ---- 立ち絵: チェックボックス（イベント委任） ----
  document.getElementById('tachieTableWrap').addEventListener('change', e => {
    const cb = e.target;
    if (!cb.classList.contains('tachie-cb')) return;
    const { key, art } = cb.dataset;
    if (!tachieMap[key]) tachieMap[key] = {};
    tachieMap[key][art] = cb.checked;
    saveTachieMap(tachieMap);
    updateHeader();
  });

  // Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  renderSwords();

  // 回想プリセット（初回のみ）
  if (kaiso.length === 0) {
    const now = Date.now();
    kaiso = KAISO_PRESETS.map((p, i) => ({
      id: uid(),
      addedAt: now + i,
      number: p.n,
      swords: p.s,
      battlefield: p.b,
      otherConditions: p.t,
      collected: false,
    }));
    saveKaiso(kaiso);
  }

  renderKaiso();
  renderMissions();
  renderShugyo();
  renderSanpo();
  renderTachieTab();
}

document.addEventListener('DOMContentLoaded', init);
