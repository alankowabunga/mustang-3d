// 零件目錄：id | 系統 | 中文 | 英文 | 功能與運作 | 復車時看什麼
const SYS = { body: ['車身外板', '#8b9298'], glass: ['玻璃與飾件', '#6d9a9b'], unibody: ['車體結構', '#9a6a55'], cabin: ['內裝與操作', '#7b6f8e'], engine: ['引擎本體', '#c0392b'], valve: ['汽門與正時', '#d0762b'], oil: ['機油潤滑', '#c79a2a'], fuel: ['供油與進氣', '#b0843f'], elec: ['點火與電系', '#3b6fb5'], cool: ['冷卻與暖氣', '#3c8f9e'], exh: ['排氣', '#6f7478'], clutch: ['離合器', '#a8563c'], trans: ['變速箱', '#5b8a4a'], final: ['傳動軸與後軸', '#487a6b'], susp: ['懸吊', '#4d63a6'], steer: ['轉向', '#8a5aa3'], brake: ['煞車', '#c4412f'], wheel: ['輪胎輪圈', '#4a4f55'] };
const RAW = `
fender|body|前葉子板|Front fender|蓋住前輪並連接車頭與車門。以螺栓鎖在內葉子板與水箱架上，可單獨拆換。|下緣後方與輪弧容易積泥生鏽。車身 VIN 可先從駕駛側引擎室內葉子板上緣找。
door|body|車門|Door|鉸鏈在前緣，內部藏著昇降機、門鎖與玻璃導槽。原廠側面凹槽線條從葉子板一路穿過車門。|原稿第一階段要拆開兩側門板，去除舊油脂並重新潤滑。檢查門底排水孔。
doorhandle|body|外門把|Door handle|按下圓形按鈕，推桿帶動門內鎖扣鬆開。|筆記裡那對拆下的門把跨多個年份通用，不能用來判斷年份。
regulator|cabin|車窗昇降機|Window regulator|搖動把手轉動小齒輪，帶動扇形齒與交叉臂，把玻璃往上推。|老化油脂會變硬，搖起來沉重。清掉再上新油。
latch|cabin|門鎖機構|Door latch|外把手、內把手與鎖鈕都用拉桿接到這裡，由棘爪扣住門柱上的鎖銷。|確認兩段鎖扣都能咬住，再上路。
doorglass|glass|車門玻璃|Door glass|由昇降機推動，沿前後導槽上下滑動。|檢查導槽絨布與底部密封條是否硬化。
ventL|glass|駕駛側三角窗|Vent window, driver side|可獨立轉開的小窗。沒有冷氣的年代，用它把風導進車內。|已知破損。原稿第一階段列為更換項目。
ventR|glass|乘客側三角窗|Vent window, passenger side|與駕駛側對稱的可轉小窗。|可當作駕駛側更換時的對照樣本，拆裝前先拍照。
quarter|body|後葉子板|Quarter panel|與車體焊成一體，從車門後緣延伸到車尾。Fastback 的板件與硬頂不同。|輪弧內側與後廂角落容易鏽。補件要買 Fastback 專用。
scoop|glass|側面飾條|Side scoop ornament|裝在後輪前方凹槽末端的裝飾。原廠街車沒有實際導風作用。|鍍鉻件，原稿記錄有輕微表面鏽。
rockermold|glass|門檻飾條|Rocker molding|遮住門檻外側的金屬飾條。|拆下時順便檢查後面的門檻是否生鏽。
louver|body|C 柱通風百葉|Quarter vent louvers|Fastback 專有。後座位置沒有側窗，改用百葉把車內空氣排出。|檢查排水與內側導風盒的密封。
headlamp|elec|頭燈|Headlamp|7 吋密封式圓燈，燈絲、反射鏡與玻璃是一體，壞了整顆換。|確認遠近光切換、接地與線束接頭。
turnsignal|elec|前方向燈|Turn signal|位於保險桿下方，兼作示寬燈。|燈座接地生鏽是不亮的常見原因。
taillamp|elec|三條式尾燈|Tail lamp|每側三道直條，是第一代 Mustang 的識別特徵。煞車、尾燈、方向燈共用。|確認燈殼、墊片與燈座是否進水。
seatF|cabin|前桶椅|Bucket seat|獨立前座，坐墊下是鋼骨架、彈簧與泡棉。|原稿稱黑色內裝近乎全新。Survivor 路線下，先清潔保存。
seatbelt|cabin|安全帶|Lap belt|兩點式腰帶，鎖在底板上。|織帶會隨年份失去強度，上路前檢查標籤與織帶狀況。
sill|unibody|門檻結構|Rocker panel|封閉的箱型斷面，是單體式車身最重要的縱向受力件之一。|從內部鏽起，外觀看不出來。用內視鏡或敲擊檢查。
tower|unibody|避震塔|Shock tower|承受前輪上方彈簧與避震器的力，再傳到車體。|檢查焊點與上控制臂孔周圍有沒有裂紋。原稿寫「shock tower 下移 1 吋」，沒說鑽哪裡。這台車常見的做法是把塔上的上控制臂安裝孔下移約 1 吋，要向車主確認。鑽下去不能復原。
apron|unibody|引擎室內葉子板|Inner fender apron|連接防火牆與車頭，隔開輪拱泥水與引擎室。|電瓶下方最容易被酸液腐蝕。
railF|unibody|前縱樑|Front frame rail|沿引擎兩側往後接到底板下，引擎、懸吊與轉向機都鎖在上面。|有變形或補焊痕跡，要先量車架再談其他工程。
railR|unibody|後縱樑|Rear frame rail|後避震與板片彈簧的力由它承受，越過後軸上方。|彈簧前後吊點附近是檢查重點。
mirrorX|glass|外後視鏡|Outside mirror|駕駛側圓形後視鏡。|確認底座墊片。
wiper|glass|雨刷|Wiper|由儀表台下的連桿帶動兩支雨刷。|先確認連桿襯套，再換雨刷片。
fenderbadge|glass|葉子板徽飾|Fender emblem|奔馬三色條與車名字樣。|K-code 車另有 289 High Performance 標示，本模型未細刻文字。
roof|body|車頂與 C 柱|Roof and sail panel|Fastback 的車頂一路斜到後廂蓋前緣，與後葉子板焊成一體。|落水槽接縫與後窗下緣容易積水。
backlight|glass|後擋玻璃|Backlight|大面積斜置的固定玻璃，不隨廂蓋掀起。|檢查下緣膠條滲水，會鏽到後廂底板。
drip|glass|落水槽飾條|Drip rail molding|遮住車頂側緣的落水槽。|飾條下常藏鏽。
windshield|glass|前擋玻璃|Windshield|膠合玻璃，以膠條與卡扣固定。|膠條老化會漏水到儀表台與前底板。
wstrim|glass|前擋飾條|Windshield trim|壓住前擋膠條邊緣的亮條。|拆卸容易凹折，要用專用鉤。
apillar|body|A 柱|A-pillar|連接前圍板與車頂，也承受車門鉸鏈的力。|關門時如有下沉，先看鉸鏈襯套再看柱體。
hood|body|引擎蓋|Hood|後緣鉸鏈，車頭往上掀開。|檢查鉸鏈彈簧與鎖扣是否確實扣住。
cowl|unibody|前圍通風箱|Cowl|擋風玻璃前方的雙層鈑件，兼作外氣進風與排水通道。|這代 Mustang 的經典鏽點。倒水測試，看乘客腳邊有沒有漏水。
decklid|body|後廂蓋|Decklid|Fastback 的廂蓋較短，玻璃不跟著開。|與硬頂不通用。
nose|body|車頭面板|Front face panel|圍住水箱罩與頭燈的鈑件，本模型把頭燈框與葉子板延伸件合成一體表示。|葉子板延伸件是鑄件，常見起泡。
valF|body|前下擾|Front valance|保險桿下方的鈑件。|最容易碰撞與石擊變形。
grille|glass|水箱罩與奔馬|Grille and corral|蜂巢網、外框與中央奔馬標誌。空氣從這裡進入水箱。|鍍鉻件，輕微表面鏽可先試清潔再決定重鍍。
bumperF|glass|前保險桿|Front bumper|鍍鉻鋼製，用支架鎖在前縱樑。|原稿記錄鍍鉻件輕微表面鏽。
radsupport|unibody|水箱架|Radiator support|車頭的橫向框架，固定水箱、頭燈與葉子板前端。|電瓶側先檢查。
tailpanel|body|車尾面板|Tail panel|固定尾燈與中央油箱蓋。|油箱蓋周圍要能密封，避免油氣進車內。
valR|body|後下擾|Rear valance|後保險桿下方鈑件。|排氣尾管附近容易燻黑與腐蝕。
bumperR|glass|後保險桿|Rear bumper|鍍鉻鋼製，左右包到側面。|輕微表面鏽先清潔評估。
gascap|fuel|油箱蓋|Fuel cap|位於車尾正中央，加油管直通油箱。|蓋子要能通氣，否則油箱會形成負壓而供油不足。
floor|unibody|乘客艙底板|Floor pan|單體式車身的主要底面，中央隆起是傳動通道。|掀地毯檢查前座腳踏處與座椅固定點。
firewall|unibody|防火牆|Firewall|隔開引擎室與車室，煞車總泵、離合器拉桿與轉向柱穿過這裡。|踏板支架周圍如有裂紋要先補強。
trunkfloor|unibody|後座與後廂底板|Rear floor and trunk|連接後縱樑，油箱從後廂上方放入，上緣就是後廂底的一部分。|備胎位置與油箱法蘭周圍容易積水。
xmember|unibody|橫樑|Crossmember|左右縱樑之間的連接件，也支撐引擎前方與變速箱。|核對螺栓與焊點。
brace|unibody|避震塔拉桿|Export brace|把避震塔拉回防火牆，減少車頭扭曲。|資料記載美國國內車用左右兩支分離式拉桿，一體式多見於外銷車與 Shelby。看實車裝的是哪種。
dash|cabin|儀表台|Dash panel|鋼製面板加軟墊，後方藏著暖氣箱、線束與儀表。|軟墊龜裂很常見，Survivor 路線先保存原件。
gauges|cabin|儀表組|Instrument cluster|橫式時速表，兩側是油量與水溫。機油壓力與充電用警示燈。|標準是這種橫式儀表。GT 套件或豪華內裝則是五圓錶，另有加購的 Rally-Pac 轉速表與時鐘。以現車照片核對。
glovebox|cabin|手套箱|Glove box|乘客側置物箱。|原始文件、保固牌可能還在裡面。
radio|cabin|收音機|Radio|選配 AM 收音機。|通電前先確認喇叭有接，空載可能燒毀輸出級。
carpet|cabin|地毯|Carpet|成型地毯，蓋住底板與傳動通道。|掀開檢查底板，是鏽蝕初檢最快的一步。
seatR|cabin|後座|Rear seat|Fastback 後座椅背可前折，露出平整的載物面。|確認鉸鏈與鎖扣。
headliner|cabin|車頂內襯|Headliner|弓形鋼條撐起的布面。|拆過前後擋玻璃才能完整更換。
rearview|cabin|車內後視鏡|Rear-view mirror|固定在前擋上方。|確認支架沒有鬆脫。
spare|wheel|備胎|Spare tire|放在後廂。原稿提到原廠輪圈共五只。|備胎可能是原始輪胎，可用來核對規格，但不要拿來上路。
weather|glass|車門密封條|Weatherstrip|擋雨、擋風與隔音。|原稿第三階段提到橡膠老化，是否全換尚未決定。
block|engine|汽缸體|Engine block|鑄鐵 V8，左右兩列各四缸、夾角 90°。缸徑 4.00 吋、行程 2.87 吋，總排氣量 289 立方吋。|先用內視鏡看缸壁，再用手慢慢轉曲軸。鑄號與日期碼可核對是否為原配引擎。
headgasket|engine|汽缸床墊|Head gasket|夾在缸體與汽缸蓋之間，同時密封燃燒壓力、冷卻水與機油。|久放後第一次發動，注意排白煙、水箱冒泡或機油變乳白。
head|engine|汽缸蓋|Cylinder head|構成燃燒室上半部，裡面有進排氣道、水道與汽門。|開蓋與否看缸壓與漏氣測試結果，不要預設要拆。
valvecover|engine|汽門室蓋|Valve cover|蓋住搖臂，防止機油外濺，加油口也在上面。|拆這兩片就能看到搖臂與彈簧，是低成本的檢查窗口。
piston|engine|活塞|Piston|承受燃燒壓力並推動連桿。289 HI-PO 用平頂活塞，Ford 公布的壓縮比是 10.5:1。|高壓縮比需要高辛烷值燃油，Ford 規格表寫的是 premium。原稿第一階段打算用 104 辛烷值。
rings|engine|活塞環|Piston rings|上兩道封住燃燒氣體，第三道刮除缸壁多餘機油。|久放可能黏死。先滴入滲透油浸泡，再用手轉動引擎。
rod|engine|連桿|Connecting rod|把活塞的直線運動變成曲軸的旋轉。HI-PO 用較粗的連桿螺栓。|大修時量測大端真圓度與螺栓狀態。
rodbearing|engine|連桿軸瓦|Rod bearing|薄薄一層軟金屬，靠油膜把連桿與曲軸隔開，正常運轉時不直接接觸。|沒有油壓就發動，最先傷的是這裡。
crank|engine|曲軸|Crankshaft|四個曲柄銷互成 90°，每根銷接左右各一支連桿。平衡塊抵消往復質量。|前端另有一塊 HI-PO 專用配重，拆修時不能漏裝。發動前用長扳手轉動前端螺栓，確認能順轉兩圈。
mainbearing|engine|主軸承|Main bearing|五道軸承托住曲軸，機油從主油道先送到這裡。|油壓低常與這裡的間隙有關。
maincap|engine|主軸承蓋|Main bearing cap|從下方把曲軸鎖在缸體上，一般認為 HI-PO 用較強壯的版本。|拆過要照原位與方向裝回。
balancer|engine|曲軸減震器|Harmonic balancer|外圈隔著橡膠，吸收曲軸扭轉振動，外圈刻有點火正時記號。HI-PO 的比較厚。|橡膠老化會讓外圈滑動，正時記號就不準。
crankpulley|cool|曲軸皮帶盤|Crank pulley|用 V 型皮帶帶動水泵、風扇與發電機。|檢查皮帶盤是否偏擺。
crankgear|valve|曲軸鏈輪|Crank sprocket|齒數是凸輪鏈輪的一半，讓凸輪軸以一半轉速旋轉。|鏈條鬆弛時，正時會飄。
camshaft|valve|凸輪軸|Camshaft|16 個凸輪各管一支汽門。每轉一圈，引擎剛好完成一次四行程。|Ford 規格表記載進、排氣各開啟 282°，重疊 54°，汽門揚程 0.457 吋。首次運轉要確保機油品質與油壓。
camgear|valve|凸輪鏈輪|Cam sprocket|直徑是曲軸鏈輪的兩倍，轉速減半。|Ford 規格表記載為鑄鐵。若以前換過尼龍齒面的零件，老化後會碎裂掉進油底殼，拆開時確認。
fuelcam|fuel|汽油泵偏心輪|Fuel pump eccentric|裝在凸輪軸前端，每轉一圈推動一次汽油泵搖臂。|換泵時確認搖臂壓在偏心輪上。
timingchain|valve|正時鏈條|Timing chain|讓活塞位置與汽門開關保持固定關係。|左右轉曲軸，看分電盤轉子延遲幾度才跟上，就能估計鏈條鬆弛。
timingcover|valve|正時蓋|Timing cover|封住鏈條，也是水泵與汽油泵的安裝座。|前油封漏油很常見。
valveI|valve|進汽門|Intake valve|開啟時讓油氣進入汽缸，尺寸比排汽門大。|久放可能生鏽卡在導管。
valveE|valve|排汽門|Exhaust valve|放出燃燒後的高溫廢氣，工作溫度遠高於進汽門。|舊引擎改用無鉛汽油時，汽門座磨耗是常被討論的題目，請引擎師傅評估。
retainer|valve|汽門彈簧座與鎖片|Retainer and keepers|兩片錐形鎖片把彈簧座卡在汽門桿上。|拆裝要用彈簧壓縮器，小心彈飛。
vspring|valve|汽門彈簧|Valve spring|把汽門拉回座面。HI-PO 轉速高，彈簧也較硬。|久放受壓的彈簧可能失去彈力，需量測。
rocker|valve|搖臂|Rocker arm|像蹺蹺板。推桿頂起一端，另一端把汽門壓開，並把行程放大約 1.6 倍。|原廠汽門間隙為熱車 0.020 吋，要定期調整。規律的滴答聲是正常的。
stud|valve|搖臂螺柱|Rocker stud|搖臂的支點，螺帽高低決定汽門間隙。|HI-PO 用鎖入式螺柱，不像一般 289 的壓入式會被拉高。檢查螺紋、螺帽是否鬆動及支點磨耗。
lifter|valve|機械式挺桿|Solid lifter|騎在凸輪上，把旋轉變成上下運動。實心挺桿在高轉速不會像液壓挺桿那樣失準。|這是 K-code 與一般 289 的關鍵差異，買零件時不要買成液壓式。
pushrod|valve|推桿|Pushrod|把挺桿的動作往上傳給搖臂。|在玻璃上滾一下，就能看出有沒有彎。
oilpan|oil|油底殼|Oil pan|儲存機油，前方較深的部位是集油槽。|含濾芯共 5 夸脫。放油時檢查金屬屑、水分與沉積物。
oilpump|oil|機油泵|Oil pump|由分電盤軸下方的六角桿帶動，把機油加壓送往全引擎。|可拆下分電盤，用電鑽帶動油泵先建立油壓，再第一次發動。原廠正常油壓為 2,000 rpm 時 50–60 psi。
oilpickup|oil|吸油濾網|Oil pickup|從集油槽底部吸油，擋住大顆雜質。|積碳堵塞會造成油壓不足。
oilfilter|oil|機油濾芯|Oil filter|機油離開油泵後先過濾再進主油道。|原稿第一階段要換機油與濾芯。Motorcraft FL-1A 已列在價格表。
dipstick|oil|機油尺|Dipstick|量集油槽油位。|管子從引擎前方的正時蓋伸出，在乘客側。發動前先看油色與油位。
intake|fuel|進氣歧管|Intake manifold|把化油器的油氣分配到八個進氣口，前端也有冷卻水通道。|檢查真空漏氣。怠速不穩時常是墊片問題。
carb|fuel|四桶化油器|Autolite 4100 4V|空氣流過喉管時壓力下降，把汽油吸出並霧化。小油門只用前兩桶，踩深後桶才加入。|原稿要拆下整修。Ford 規格表記載 HI-PO 四個桶徑相同，都是 1.562 吋。一般稱 600 cfm，480 cfm 是較小的另一款。買料以本體標牌為準。
throttleplate|fuel|節氣門片|Throttle plate|油門踏板實際控制的東西。開得越大，進氣越多。|軸孔磨耗會漏真空。
throttlelink|fuel|油門連桿|Throttle linkage|把踏板動作傳到化油器。|確認放開後能完全回位，這是安全項目。
airfilter|fuel|空氣濾芯|Air filter|擋住灰塵。HI-PO 是開放式濾芯，四周都能進氣。|換新。
aircleaner|fuel|空氣濾清器蓋|Air cleaner lid|鍍鉻圓蓋，HI-PO 引擎室的外觀特徵。|原件值得保存。
choke|fuel|阻風門|Choke|冷車時限制空氣，讓油氣變濃方便發動。|Ford 規格表記載 HI-PO 用手動阻風門，其他 289 用自動式。
fuelpump|fuel|機械式汽油泵|Mechanical fuel pump|凸輪軸偏心輪推動搖臂與膜片，把汽油從車尾吸到車頭。|膜片破裂時汽油可能漏進油底殼。原稿要整修或更換。
fuelline|fuel|油泵到化油器油管|Pump-to-carb line|鋼管，把汽油從油泵送到化油器。|橡膠段全部換新，並用耐乙醇材質。原廠濾芯在油泵上和油箱內，管路中間若有濾芯，應是後來加裝的。
exhmanifold|exh|排氣歧管|Exhaust manifold|HI-PO 專用鑄鐵件，流道比一般 289 順暢，外形接近頭段。|原件有價值。拆螺栓前先泡滲透油，斷在缸蓋裡很難處理。
distributor|elec|分電盤本體|Distributor|由凸輪軸驅動，轉速是曲軸一半。決定哪一缸在什麼時候點火。|Ford 規格表只列離心提前，沒有真空提前。原廠點火正時為上死點前 12°。
distshaft|elec|分電盤軸|Distributor shaft|軸上八個凸角負責頂開白金，下端再帶動機油泵。|檢查軸襯晃動，晃動會讓點火時間飄移。
rotor|elec|分火頭|Rotor|旋轉時把高壓電依序送到各缸的接點。|原稿第一階段列為更換。
points|elec|雙白金接點|Dual points|機械開關。打開的瞬間切斷線圈電流，引發高壓。兩組接點可延長線圈充電時間。|原廠間隙 0.018–0.022 吋、閉角 32–35°。久放表面氧化，發動不了先看這裡。
condenser|elec|電容器|Condenser|吸收接點打開時的火花，保護白金並讓磁場快速崩潰。|便宜但壞了就不發動，備一顆。
distcap|elec|分電盤蓋|Distributor cap|中央進高壓電，周圍八個接點通往各缸。|裂紋與受潮會讓高壓電亂跳。
plugwire|elec|高壓線|Spark plug wire|點火順序 1-5-4-2-6-3-7-8。第 1–4 缸在乘客側，第 5–8 缸在駕駛側。|拆之前逐條標號，裝錯順序會回火。原廠 HI-PO 用鋼芯線，其他引擎用電阻線。
plug|elec|火星塞|Spark plug|高壓電跳過電極間隙，點燃油氣。|原廠為 Autolite BF-32，間隙 0.032–0.036 吋。原稿建議保留舊火星塞作第一次試發動，拆下後的顏色能看出各缸燃燒狀況。
coil|elec|點火線圈|Ignition coil|把 12V 變成上萬伏特。|注意鎮流電阻線，直接給 12V 會燒白金。
waterpump|cool|水泵|Water pump|把水箱下方較冷的水推進缸體。|久放後軸封容易漏，下方小孔滴水就是要換。
impeller|cool|水泵葉輪|Impeller|與風扇同軸，用離心力推動冷卻水。|拆下時檢查葉片腐蝕。
fanpulley|cool|風扇皮帶盤|Fan pulley|由曲軸皮帶帶動。|檢查 V 槽磨耗。
fan|cool|風扇|Cooling fan|低速或塞車時，靠它把空氣吸過水箱。HI-PO 是固定式四葉風扇，葉片間距不相等。|原稿第二階段目標是走走停停不過熱，風扇、導風罩與水箱要一起看。
fanbelt|cool|V 型皮帶|Fan belt|同時帶動水泵、風扇與發電機。|斷掉會同時失去冷卻與充電。
thermostat|cool|節溫器|Thermostat|冷車時關閉，讓引擎快點熱起來。到工作溫度才放水去水箱。|便宜，沖洗水路時一起換。
thermohousing|cool|出水口|Thermostat housing|連接上水管。|接合面腐蝕會漏水。
alternator|elec|發電機|Alternator|引擎轉動時供電並回充電瓶。1964 年 8 月前的早期車用直流發電機。|看現裝的是 GEN 或 ALT，是判斷生產時期的旁證。
altpulley|elec|發電機皮帶盤與風扇|Alternator pulley|轉速比曲軸快，讓怠速也有電。|檢查軸承異音。
starter|elec|起動馬達|Starter motor|用大電流帶動飛輪，讓引擎轉到能自行燃燒的轉速。|先手轉引擎確認沒卡死，再用起動馬達。
bendix|elec|起動馬達齒輪|Starter drive|起動時推出去咬住飛輪齒圈，發動後自動退回。|空轉或磨齒聲多半是這裡。
enginemount|engine|引擎腳|Engine mount|橡膠夾層，托住引擎並吸收震動。|橡膠斷裂時，急加速引擎會抬起。
pcv|engine|曲軸箱通風|PCV hose|把曲軸箱的竄氣排出去。模型畫的是把竄氣導回進氣系統的軟管。|Ford 規格表把直接排到大氣列為標準，導回進氣是選配。這台裝哪一種要看實車，若有軟管就檢查老化漏氣。
flywheel|clutch|飛輪|Flywheel|鎖在曲軸尾端，儲存動能讓轉動平順，也是離合器的摩擦面。|外圈齒圈供起動馬達使用，看有無缺齒。
pressureplate|clutch|壓盤|Pressure plate|彈簧把離合器片緊壓在飛輪上。HI-PO 的壓力為 1,611 磅，其他 V8 是 1,269 磅。|車主談大馬力改裝車時提到 90 磅力的離合器，這台車的踏板力還沒量過。踏板沉重主要來自這裡的彈簧與連桿。
fingers|clutch|壓盤撥爪|Release fingers|被釋放軸承推動時，像槓桿一樣把壓盤拉開。|三支高度要一致，否則起步會抖。
clutchdisc|clutch|離合器片|Clutch disc|夾在飛輪與壓盤之間，中央花鍵套在變速箱輸入軸上。小彈簧緩衝起步衝擊。|久放可能鏽黏在飛輪上，踩下踏板仍無法分離。
releasebearing|clutch|釋放軸承|Release bearing|踩離合器時往前移動，推旋轉中的撥爪。|踩下時有尖銳聲，多半是它。
clutchfork|clutch|離合器撥叉|Clutch fork|把外側連桿的動作轉成軸承的前後移動。|防塵套破裂會進水進灰。
bellhousing|clutch|鐘形殼|Bellhousing|連接引擎與變速箱，包住飛輪與離合器。|早期 289 用五顆螺栓，1964 年 8 月後多為六顆。Fastback 約在那時才開始生產，所以模型畫六顆，訂料前仍要數一次。
zbar|clutch|離合器平衡桿|Equalizer bar (Z-bar)|純機械連桿。橫跨引擎與車體，把踏板力量送到撥叉。|襯套磨耗會讓踏板行程變虛。
clutchpedal|clutch|離合器踏板|Clutch pedal|踩下時切斷引擎與變速箱的連結。|檢查踏板支架與回位彈簧。
inputshaft|trans|輸入軸與常嚙齒輪|Input shaft|離合器片帶著它轉。永遠咬著下方副軸，也能與第四檔直接鎖定。|前軸承磨耗會在踩放離合器時改變噪音。
cluster|trans|副軸齒輪組|Cluster gear|一體的多段齒輪，隨時把動力分給上方各檔齒輪。離合器接合時它就會轉。|齒面剝落會在放出的齒輪油裡看到碎屑。
gear1|trans|一檔齒輪|1st gear|平時在主軸上空轉，被同步器鎖住才帶動主軸。近比版 2.32:1。|Ford 規格表記載 HI-PO 標配近比版。變速箱可能換過，仍要核對標牌與二檔齒數。
gear2|trans|二檔齒輪|2nd gear|近比版 1.69:1。28 齒是近比、31 齒是寬比。|不開箱時，用標牌判斷。
gear3|trans|三檔齒輪|3rd gear|近比版 1.29:1。|同步環磨耗會在降檔時磨齒。
gearR|trans|倒檔齒輪|Reverse gear|套在惰輪上，往前滑就咬住一、二檔同步器滑套外圈的齒。多經過一顆齒輪，轉向就反了。|倒檔沒有同步器，要停穩再入檔。
idlerR|trans|倒檔惰輪|Reverse idler|一直與副軸咬合，並帶著倒檔滑動齒輪轉。作用是反轉方向。|長年硬入檔會讓齒端磨圓。
mainshaft|trans|主軸|Main shaft|輸出動力到傳動軸。轉速等於引擎轉速除以檔位齒比。|早期 25 齒槽的輸出軸有問題，後來改成 28 齒槽。買傳動軸接頭前先數。
synchro|trans|同步器|Synchronizer|先用錐面摩擦讓齒輪與主軸同速，再用滑套鎖死。四個前進檔都有。|換檔磨齒時，先確認離合器有完全分離，再懷疑同步環。
shiftfork|trans|換檔撥叉|Shift fork|卡在同步器滑套的溝槽，推它前後移動。|磨耗會讓檔位跳脫。
transcase|trans|變速箱殼體|Toploader case|檢修蓋在上方，這就是 Toploader 名稱的由來。|標牌與鑄號可核對是否原配。原稿要換變速箱油。
tailhousing|trans|尾殼|Tailshaft housing|支撐主軸後段與傳動軸滑套，換檔桿座也在上面。|後油封漏油很常見。
shifter|trans|排檔桿|Shifter|H 型檔位。左右選軌道，前後選檔位。|晃動太大多半是襯套磨耗。
shiftboot|trans|排檔防塵套|Shift boot|封住地板開口，擋噪音與熱氣。|橡膠硬裂就換。
shiftrods|trans|外部換檔拉桿|Shift rods|三支拉桿從排檔桿座接到箱體側面的撥臂。|用對位銷調整中立位置，解決卡檔。
transmount|trans|變速箱腳|Transmission mount|支撐變速箱尾端。|油浸後會軟爛。
speedocable|elec|時速表軟軸|Speedometer cable|由變速箱主軸帶動，一路轉到時速表。里程表也靠它。|不到 4 萬英里的里程要靠磨損狀況與文件互相印證。
driveshaft|final|傳動軸|Driveshaft|把變速箱輸出送到後軸。前端滑套讓後軸上下移動時長度能改變。|檢查彎曲、凹痕與平衡片。
ujointF|final|前萬向接頭|Front U-joint|十字軸讓兩段軸在有角度時仍能傳力。|前後拉動如有間隙，就更換。
ujointR|final|後萬向接頭|Rear U-joint|後軸隨路面跳動，角度一直在變。|起步「喀」一聲常是它。
axlehousing|final|後軸殼|Axle housing|整支實心後軸，左右輪連動。|車輪軸承與油封漏油會沾到煞車蹄片。
thirdmember|final|差速器總成座|Third member|從前方整顆拆下的設計，換齒比或修差速器不必在車底調整。|這是維修好消息。整顆拆下送修即可。
pinion|final|小齒輪|Drive pinion|傳動軸帶動它，再帶動環齒輪。位置比車軸中心低。|齒輪油變質會先傷這裡。
ringgear|final|環齒輪|Ring gear|把動力轉 90° 並減速。3.50 表示傳動軸轉 3.5 圈，車輪轉 1 圈。|原稿寫 8.75 吋，與 Ford 規格表的 HI-PO 欄位一致。一般人說的 K-code「9 吋後軸」是指這個後軸家族。HI-PO 標配齒比是 3.89，3.50 與 4.11 為選配。
diffcase|final|差速器殼|Differential case|跟著環齒輪轉，帶著十字軸與行星齒輪。限滑或鎖定機構也裝在這裡。|原稿說鎖定機構故障。Ford 規格表的限滑欄位是空白，HiPo 論壇也有人說 1965 年 HiPo 沒有這個選項，所以可能是後來改裝。看車門資料牌的後軸代碼：3.50 開放式為 5，限滑為 E，再核對後軸標牌。
spiderpin|final|行星齒輪軸|Differential pin|推著兩顆行星齒輪公轉。|磨耗會產生起步撞擊聲。
spider|final|行星齒輪|Spider gear|直行時只公轉、不自轉。轉彎時自轉，讓外側輪轉得比內側快。|開放式差速器只要有一輪打滑，另一輪也沒力。
sidegear|final|半軸齒輪|Side gear|各接一支半軸，由行星齒輪帶動。|花鍵磨耗會有間隙。
axleshaft|final|半軸|Axle shaft|把差速器的動力送到車輪，外端法蘭鎖輪圈。K-code 後軸一般為 28 齒。|拆下時檢查花鍵扭曲。
leafspring|susp|板片彈簧|Leaf spring|每側四片鋼板疊起，長 53 吋。同時負責彈性、定位後軸與承受驅動扭力。|左右高度不同，代表疲乏或斷片。
ubolt|susp|U 型螺栓與底板|U-bolts and plate|把後軸夾在板片彈簧上。|拆過就換新，按規定扭力鎖緊。
shackle|susp|彈簧吊耳|Spring shackle|彈簧壓平時會變長，吊耳擺動吸收長度變化。|襯套老化會讓車尾飄。
shockR|susp|後避震器|Rear shock|用油的阻力吸收彈簧來回晃動。|原稿四支都要更新。Koni 仍未決定。
lca|susp|下控制臂|Lower control arm|內端固定在橫樑，外端接轉向節下方，決定車輪下端位置。|球頭與襯套一起檢查。
uca|susp|上控制臂|Upper control arm|這代 Mustang 的彈簧壓在上控制臂上，不在下臂。|軸套乾掉會發出老車特有的吱嘎聲。
strutrod|susp|下臂拉桿|Strut rod|從下臂斜拉到車頭，擋住車輪前後移動。|前端橡膠襯套壞掉時，煞車會跑偏。
coilspring|susp|前螺旋彈簧|Coil spring|撐住車頭重量，上端頂在避震塔。|拆卸有致命風險，一定要用正確的彈簧壓縮器。
shockF|susp|前避震器|Front shock|從避震塔上方穿過彈簧中央，接到上控制臂彈簧座。|從引擎室上方就能拆，屬於簡單工項。
balljoint|susp|球接頭|Ball joint|讓車輪既能上下動，也能左右轉。|頂起車輪上下搖，有間隙就換。
swaybar|susp|前防傾桿|Front sway bar|轉彎時一側壓縮，它扭轉起來把另一側也往下帶，減少側傾。|HI-PO 前桿直徑 0.84 吋。Ford 規格表記載原廠沒有後防傾桿，原稿提到的後桿若存在，就是加裝品。
swaylink|susp|防傾桿連桿|Sway bar link|接到下控制臂。|橡膠墊壞了會喀喀響，便宜好換。
spindle|steer|轉向節|Spindle|車輪的旋轉軸，也是轉向拉桿、煞車卡鉗的安裝座。|V8 與直六不通用。
steeringwheel|steer|方向盤|Steering wheel|三輻式方向盤。沒有動力輔助時，大直徑能省力。|裂紋可修補，不必急著換。
steeringshaft|steer|轉向軸|Steering shaft|從方向盤直通轉向機。早期車沒有吸收撞擊能量的轉向柱。|正面撞擊時的已知風險，是否改裝由車主決定。
column|steer|轉向柱外管|Steering column|固定轉向軸，方向燈撥桿也在上面。|方向燈自動回位件容易斷。
worm|steer|蝸桿與滾珠螺帽|Worm and ball nut|方向盤轉很多圈，只讓搖臂轉一點，用圈數換力量。|過緊調整會卡在中間位置。
steeringbox|steer|轉向機|Steering box|循環滾珠式，內部有潤滑。原廠手動轉向從一邊打到底要轉 4.64 圈。|先查油位與固定螺栓，再考慮調整間隙。
sector|steer|扇形齒軸|Sector shaft|被滾珠螺帽帶動，輸出到搖臂。|下方油封漏油很常見。
pitman|steer|轉向搖臂|Pitman arm|把旋轉變成左右擺動。|要用專用拉拔器拆。
idlerarm|steer|惰臂|Idler arm|在乘客側撐住中央拉桿，與搖臂對稱擺動。|老 Mustang 方向虛位的常見來源。
centerlink|steer|中央拉桿|Center link|把左右輪連在一起。|接頭防塵套破裂就會磨耗。
tierod|steer|橫拉桿|Tie rod|推拉轉向節臂。中間套管可調長度，用來調前束。|換完一定要做四輪定位。
pads|brake|來令片|Brake pads|兩片夾住碟盤，用摩擦把車速變成熱。|原稿第一階段列為更換。
disc|brake|前煞車碟盤|Brake rotor|隨車輪轉動，中間有通風道散熱。直徑約 11.3 吋。原廠標配前後都是鼓煞，前碟煞是選配。|先確認這台車真的裝碟煞。原稿要車修碟盤面，先量厚度是否還在下限以上。
caliper|brake|四活塞卡鉗|4-piston caliper|Kelsey-Hayes 固定式卡鉗，左右各兩顆活塞同時夾住碟盤。|久放活塞容易鏽卡。可整修或換不鏽鋼襯套。
calpiston|brake|卡鉗活塞|Caliper piston|油壓推出，壓住來令片。放開踏板靠油封彈性退回。|表面有鏽坑就會漏油。
hubF|wheel|前輪轂|Front hub|支撐碟盤與輪圈，V8 是五孔。|檢查螺柱螺紋。
wheelbearing|wheel|前輪軸承|Wheel bearing|內外兩顆錐形滾子軸承。|久放油脂會乾，拆下清洗重新上油。
brakehose|brake|煞車軟管|Brake hose|連接車體硬管與會移動的車輪。前輪各一條，後軸中央一條。|外表完好也可能內部脹塞，全部換新。
drum|brake|後煞車鼓|Brake drum|隨車輪轉動，蹄片從內側往外撐開摩擦。|原廠直徑 10 吋。原稿要車修內面，先量直徑上限。
backplate|brake|煞車底板|Backing plate|固定分泵、蹄片與彈簧。|蹄片接觸點磨出凹槽會卡住。
shoes|brake|煞車蹄片|Brake shoes|被分泵往兩側推開，貼住煞車鼓。|原稿列為更換。
wheelcyl|brake|後輪分泵|Wheel cylinder|把油壓變成往兩側的推力。|久放必查漏油。原稿要整修。
drumsprings|brake|回位彈簧與調整器|Springs and adjuster|放開踏板時把蹄片拉回，星形輪調整間隙。|整組更換很便宜，拆前拍照。
brakepedal|brake|煞車踏板|Brake pedal|用槓桿把腳力放大，推動總泵。|踩下慢慢往下沉，代表總泵內漏。
mastercyl|brake|煞車總泵|Master cylinder|把踏板力變成油壓。1965 年為單迴路設計，一處漏油就可能全車失去煞車。|本車安全第一優先。原稿要整修。可與師傅討論改雙迴路，屬可復原的改裝。
mcpiston|brake|總泵活塞|Master cylinder piston|被推桿推動，壓縮煞車油。|皮碗老化會內漏。
brakeline|brake|煞車硬管|Brake line|把油壓送到四輪。|內鏽看不到。原稿只寫用空氣吹通，請師傅評估是否直接換新。
parkbrake|brake|手煞車|Parking brake|儀表板下方、轉向柱左側的 T 型拉把，經鋼索拉動後輪蹄片，與油壓系統分開。|鋼索常鏽死在套管裡。
gaspedal|fuel|油門踏板|Accelerator pedal|經連桿打開化油器節氣門。|確認地毯不會卡住踏板。
tire|wheel|輪胎|Tire|四片巴掌大的接地面積，決定加速、煞車與轉彎的極限。|原廠 HI-PO 胎規是 6.95-14。原稿胎規寫法前後不一致，下單前要核對。不論胎紋，久放輪胎都要換。
rim|wheel|輪圈|Wheel|模型畫五輻鋼圈示意，實車樣式未確認。|原廠為 14×5 吋。原稿稱五只原廠輪圈都在，要清潔整修。
lugnut|wheel|輪圈螺帽|Lug nut|五顆，錐面讓輪圈自動置中。|行駛約 80 公里後要再鎖一次。
radiator|cool|水箱|Radiator|熱水流過扁管，散熱片把熱交給空氣。|原稿想從三排改成四排管。換下的原件要保留，符合 Survivor 路線。
radcap|cool|水箱蓋|Radiator cap|維持壓力，讓水的沸點升高。|熱車絕對不要打開。
hoseU|cool|上水管|Upper hose|把熱水從引擎送到水箱上方。|全部換新，含管束。
hoseL|cool|下水管|Lower hose|把冷卻後的水送回水泵。內有彈簧防止吸扁。|確認新管內有支撐彈簧。
heaterbox|cool|暖氣箱|Heater box|小水箱加鼓風機，用引擎熱水加熱空氣。|內部小水箱漏水會弄濕乘客側地毯。
heaterhose|cool|暖氣水管|Heater hose|從引擎接到防火牆。|原稿列為更換。
fueltank|fuel|汽油箱|Fuel tank|容量約 16 加侖，箱體上緣直接鎖在後廂底。|久放汽油會變成膠狀物。原稿要拆下檢查，必要時換新。
sender|fuel|油量感知器|Fuel sender|浮筒改變電阻，油表跟著動。出油管也在這裡。|濾網堵塞會造成高速斷油。
fillerneck|fuel|加油管|Filler neck|從車尾中央斜向進入油箱。|橡膠接頭老化會有油味。
fuelfeed|fuel|車底主油管|Main fuel line|沿車底從油箱走到引擎室。|原稿要用空氣吹通並換所有橡膠段。
headpipe|exh|前段排氣管|Head pipe|接在歧管下方。|檢查法蘭與墊片漏氣。
hpipe|exh|H 型連通管|H-pipe|左右排氣互通，平衡壓力脈衝，聲音也比較柔和。|焊道裂開會漏氣。
muffler|exh|消音器|Muffler|用腔室與反射抵消聲波。模型簡化成左右各一顆。|K-code 的原廠排氣依生產時期不同：較早的是兩顆共鳴器加一顆橫置消音器，後來改過。先查門牌日期再訂料。
tailpipe|exh|尾管|Tailpipe|越過後軸上方通到車尾。|注意與油箱、煞車管的距離。
hanger|exh|排氣吊架|Hanger|橡膠吊帶，允許引擎晃動。|斷裂會讓排氣管敲底盤。
battery|elec|電瓶|Battery|提供起動大電流。12V、負極接地。|先不要接。確認線束沒有短路後，再加保險絲測試。
solenoid|elec|起動繼電器|Starter solenoid|鑰匙只控制小電流，由它接通大電流。Ford 把它裝在內葉子板上。|喀一聲但馬達不轉，先量電瓶與接點。
regulatorV|elec|電壓調節器|Voltage regulator|控制發電機輸出，避免過充。|原廠位置在駕駛側水箱架上。更換時要確認接地。
cables|elec|電瓶線|Battery cables|粗線承受起動電流。|接頭清到見亮，接地一樣重要。
harness|elec|主線束|Wiring harness|車頭、儀表台、車尾三段。|絕緣硬化脆裂時不要硬扯，分段更換。
fusebox|elec|保險絲盒|Fuse box|保護大部分迴路。頭燈和雨刷另用斷路器，不走保險絲。|接點氧化會造成間歇故障。
ignswitch|elec|點火開關|Ignition switch|供電給點火系統，轉到底時觸發起動繼電器。|鑰匙可能還是原配，先打備份。
horn|elec|喇叭|Horn|一高一低兩顆。|驗車項目，確認接地。
`.trim().split('\n').map(l => l.split('|'));
const CAT = Object.fromEntries(RAW.map(([id, sys, zh, en, what, look]) => [id, { id, sys, zh, en, what, look }]));

const all = (...s) => RAW.filter(r => s.includes(r[1])).map(r => r[0]);
const SHELL = ['block', 'head', 'valvecover', 'oilpan', 'timingcover', 'intake', 'bellhousing', 'transcase', 'tailhousing', 'axlehousing', 'thirdmember', 'steeringbox', 'column', 'distcap', 'drum', 'tire'];
const eng = ['crank', 'piston', 'rings', 'rod', 'camshaft', 'valveI', 'valveE', 'vspring', 'retainer', 'rocker', 'pushrod', 'lifter', 'stud', 'plug', 'timingchain', 'camgear', 'crankgear'];
const drv = ['flywheel', 'clutchdisc', 'pressureplate', 'inputshaft', 'cluster', 'gear1', 'gear2', 'gear3', 'gearR', 'idlerR', 'mainshaft', 'synchro', 'driveshaft', 'ujointF', 'ujointR', 'pinion', 'ringgear', 'diffcase', 'spider', 'spiderpin', 'sidegear', 'axleshaft'];

// 運作導覽。demo：rpm 引擎轉速、gear 檔位、clutch/brake/steer/bump 可為 'osc'（來回示範）。cam：[相機, 目標]
const TOURS = [
  { id: 'four', zh: '四行程與曲軸', sub: '汽油怎麼變成旋轉', show: eng, ghost: ['block', 'head'], cam: [[92, 46, 46], [43, 19, 0]], demo: { rpm: 600, gas: 1 }, steps: [
    ['一次看懂四種顏色', '每個汽缸依序進氣、壓縮、做功、排氣，曲軸轉兩圈才完成一輪。藍色是進氣，紫色是壓縮，橘紅是燃燒做功，灰色是排氣。', { labels: ['piston', 'crank'] }],
    ['看第 1 缸：做功', '第 1 缸在乘客側最前面。火星塞點燃後，高壓氣體把活塞往下推，連桿再把力量轉給曲軸。四個行程只有這一個真正產生動力。', { cam: [[74, 34, 30], [51, 20, 4]], labels: ['piston', 'rod', 'plug'] }],
    ['八缸接力', '點火順序是 1-5-4-2-6-3-7-8。曲軸每轉 90° 就有一缸點火，所以八缸引擎聽起來連續又平順。', { cam: [[43, 74, 1], [43, 18, 0]], cyl: 1 }],
    ['曲軸與平衡塊', '四根曲柄銷互成 90°，每根接左右兩支連桿。旁邊厚重的扇形是平衡塊，用來抵消活塞來回的慣性。', { show: ['crank', 'rod', 'piston', 'rodbearing', 'mainbearing', 'balancer'], ghost: ['block'], cam: [[76, 8, 34], [43, 15, 0]], labels: ['crank', 'rodbearing', 'mainbearing', 'balancer'] }]] },
  { id: 'valve', zh: '汽門機構', sub: 'HI-PO 的機械式挺桿', show: ['camshaft', 'lifter', 'pushrod', 'rocker', 'stud', 'valveI', 'valveE', 'vspring', 'retainer', 'timingchain', 'camgear', 'crankgear', 'crank'], ghost: ['head', 'piston'], cam: [[82, 42, 26], [45, 22, 0]], demo: { rpm: 420 }, steps: [
    ['從曲軸到凸輪', '正時鏈條帶動凸輪軸。凸輪鏈輪比曲軸鏈輪大一倍，所以曲軸轉兩圈、凸輪軸轉一圈，正好對應一次四行程。', { cam: [[90, 24, 12], [54, 18, 0]], labels: ['crankgear', 'camgear', 'timingchain'] }],
    ['凸輪頂起挺桿', '凸輪尖端轉到挺桿下方時，把挺桿與推桿往上頂。K-code 用實心挺桿，沒有液壓緩衝，所以高轉速比較精準，也需要人工調整間隙。', { cam: [[60, 34, 22], [46, 21, 0]], labels: ['camshaft', 'lifter', 'pushrod'] }],
    ['搖臂打開汽門', '推桿頂起搖臂內側，外側就往下壓開汽門。凸輪轉過去後，彈簧把汽門關回來。', { cam: [[58, 42, 26], [46, 27, 7]], labels: ['rocker', 'vspring', 'valveI', 'valveE'] }]] },
  { id: 'fuelair', zh: '供油、進氣與排氣', sub: '從油箱到尾管', show: [...all('fuel', 'exh')], ghost: ['block', 'head', 'floor', 'tire'], cam: [[120, 120, 190], [-2, 14, 0]], demo: { rpm: 700, thr: 'osc' }, flows: ['fuel', 'air', 'exh'], steps: [
    ['汽油往前走', '油箱在車尾，機械泵在引擎左前方。凸輪軸每轉一圈，偏心輪就推一次泵，把汽油吸過整台車。', { cam: [[-80, 110, -215], [-14, 14, 0]], flows: ['fuel'], labels: ['fueltank', 'fuelfeed', 'fuelpump', 'carb'] }],
    ['化油器混合油氣', '空氣從濾芯四周進入，往下流過四個喉管，把汽油吸出來霧化。踩油門就是打開底部的節氣門片。', { show: ['carb', 'throttleplate', 'throttlelink', 'intake', 'airfilter', 'fuelpump', 'fuelline', 'choke'], ghost: ['aircleaner', 'head', 'block'], cam: [[72, 50, 34], [44, 29, 0]], flows: ['air', 'fuel'], labels: ['airfilter', 'carb', 'throttleplate', 'intake'] }],
    ['廢氣往後排', '兩側歧管各收集四缸廢氣，經 H 型管平衡，再過消音器，從後軸上方繞到車尾。', { cam: [[30, 95, 190], [-24, 10, 0]], flows: ['exh'], labels: ['exhmanifold', 'hpipe', 'muffler', 'tailpipe'] }]] },
  { id: 'spark', zh: '點火系統', sub: '雙白金怎麼控制火花', show: ['battery', 'solenoid', 'cables', 'coil', 'distributor', 'distshaft', 'rotor', 'points', 'condenser', 'plugwire', 'plug', 'ignswitch'], ghost: ['block', 'head', 'distcap', 'piston'], cam: [[92, 52, 44], [50, 26, 2]], demo: { rpm: 300, gas: 1 }, flows: ['ign'], steps: [
    ['低壓電到線圈', '鑰匙打開、白金閉合時，電瓶的電經過一段電阻線流進點火線圈，在裡面建立磁場。', { labels: ['battery', 'ignswitch', 'coil'] }],
    ['白金打開的瞬間', '分電盤軸上的凸角頂開接點，電流中斷，線圈磁場崩潰，感應出上萬伏特。雙白金讓線圈在高轉速仍有足夠充電時間。', { show: ['distshaft', 'rotor', 'points', 'condenser', 'distributor'], ghost: ['distcap'], cam: [[66, 36, 12], [52, 27.5, .4]], labels: ['points', 'condenser', 'rotor'] }],
    ['分火頭送到正確汽缸', '分火頭以曲軸一半的速度旋轉，把高壓電依 1-5-4-2-6-3-7-8 送出。看高壓線亮起的順序，與汽缸燃燒同步。', { cam: [[56, 72, 6], [44, 26, 0]], cyl: 1, hv: 1, labels: ['rotor'] }]] },
  { id: 'oil', zh: '機油潤滑', sub: '發動前最該顧的系統', show: ['oilpump', 'oilpickup', 'oilfilter', 'crank', 'camshaft', 'lifter', 'pushrod', 'rocker', 'mainbearing', 'rodbearing', 'dipstick', 'distshaft'], ghost: ['block', 'oilpan', 'head'], cam: [[80, 20, -52], [44, 17, 0]], demo: { rpm: 600 }, flows: ['oil'], steps: [
    ['吸油、加壓、過濾', '機油泵由分電盤軸帶動，從油底殼吸油，先經濾芯再進主油道。', { labels: ['oilpickup', 'oilpump', 'oilfilter'] }],
    ['油膜托住曲軸', '機油先送到主軸承與凸輪軸承，再經曲軸內的油孔到連桿軸瓦。金屬靠油膜隔開。', { labels: ['mainbearing', 'rodbearing'], cam: [[72, 8, -36], [44, 14, 0]] }],
    ['往上到搖臂再流回', '一部分機油經挺桿與空心推桿到搖臂，再靠重力流回油底殼。這台車停放多年，第一次發動前應先用外力帶動油泵建立油壓。', { labels: ['pushrod', 'rocker'] }]] },
  { id: 'cool', zh: '冷卻循環', sub: '塞車不過熱靠什麼', show: all('cool'), ghost: ['block', 'head', 'intake'], cam: [[112, 48, 46], [56, 22, 0]], demo: { rpm: 700 }, flows: ['cool'], steps: [
    ['冷水進引擎', '水泵從水箱下方抽水，推進兩側汽缸列。藍色是較冷的水，紅色是吸熱後的水。', { labels: ['radiator', 'hoseL', 'waterpump'] }],
    ['節溫器決定何時放行', '冷車時節溫器關閉，水只在引擎內循環。達到工作溫度才打開，熱水從上水管回到水箱。', { cam: [[82, 44, 26], [56, 26, 1]], labels: ['thermostat', 'thermohousing', 'hoseU'] }],
    ['低速靠風扇', '行駛時有自然風，塞車時只剩風扇。原稿第二階段的目標「走走停停不過熱」，要一起檢查水箱、風扇、節溫器與點火正時。', { labels: ['fan', 'fanbelt', 'radcap', 'heaterbox'] }]] },
  { id: 'clutch', zh: '離合器', sub: '為什麼要踩左腳', show: ['flywheel', 'clutchdisc', 'pressureplate', 'fingers', 'releasebearing', 'clutchfork', 'zbar', 'clutchpedal', 'inputshaft'], ghost: ['bellhousing', 'crank'], cam: [[8, 36, 58], [29, 16, -3]], demo: { rpm: 500, gear: '2', clutch: 'osc' }, steps: [
    ['放開踏板：接合', '壓盤彈簧把離合器片緊壓在飛輪上，三者一起轉，引擎動力進入變速箱。', { demo: { rpm: 500, gear: '2', clutch: 0 }, labels: ['flywheel', 'clutchdisc', 'pressureplate', 'inputshaft'] }],
    ['踩下踏板：分離', '踏板經平衡桿與撥叉推動釋放軸承，壓下撥爪，壓盤鬆開。離合器片停下來時，飛輪仍在轉，這時才能換檔。', { labels: ['clutchpedal', 'zbar', 'clutchfork', 'releasebearing', 'fingers'] }]] },
  { id: 'trans', zh: 'Toploader 四速變速箱', sub: '點檔位看動力路徑', show: ['inputshaft', 'cluster', 'gear1', 'gear2', 'gear3', 'gearR', 'idlerR', 'mainshaft', 'synchro', 'shiftfork', 'shifter', 'shiftrods'], ghost: ['transcase', 'tailhousing', 'bellhousing'], cam: [[34, 34, 40], [17, 14, 0]], demo: { rpm: 260, gear: '1' }, gears: 1, steps: [
    ['齒輪一直咬著', '前進檔的齒輪永遠互相咬合。沒入檔時，它們在主軸上空轉。換檔不是把齒輪推去咬合，而是用同步器把其中一顆鎖到主軸上。', { demo: { rpm: 260, gear: 'N' }, labels: ['inputshaft', 'cluster', 'mainshaft'] }],
    ['一檔：慢但有力', '輸入軸帶副軸，副軸小齒輪帶動大的一檔齒輪。輸入轉 2.32 圈，輸出才轉 1 圈，扭力也放大約 2.32 倍。', { demo: { rpm: 260, gear: '1' }, labels: ['gear1', 'cluster', 'synchro'] }],
    ['四檔：直接連通', '同步器往前滑，把輸入軸與主軸直接鎖在一起，速比 1:1。副軸還在轉，但不傳動力。', { demo: { rpm: 260, gear: '4' }, labels: ['synchro', 'inputshaft', 'mainshaft'] }],
    ['倒檔：多一顆齒輪', '惰輪一直跟著副軸轉。入倒檔時，它上面的滑動齒輪往前咬住一、二檔滑套外圈，讓主軸反轉。倒檔沒有同步器，所以要停穩才入檔。', { demo: { rpm: 260, gear: 'R' }, labels: ['idlerR', 'gearR'] }]] },
  { id: 'diff', zh: '後軸與差速器', sub: '這台車已知故障的位置', show: ['driveshaft', 'ujointR', 'pinion', 'ringgear', 'diffcase', 'spider', 'spiderpin', 'sidegear', 'axleshaft'], ghost: ['axlehousing', 'thirdmember', 'tire', 'drum'], cam: [[-22, 30, 26], [-52, 12, 0]], demo: { rpm: 420, gear: '2' }, steps: [
    ['轉 90 度再減速', '小齒輪帶動環齒輪。後軸比 3.50，傳動軸轉 3.5 圈，車輪才轉 1 圈。', { labels: ['pinion', 'ringgear', 'driveshaft'] }],
    ['直行：行星齒輪不自轉', '左右輪同速，行星齒輪只跟著差速器殼公轉，像一塊固定的楔子推著兩支半軸。', { cam: [[-38, 26, 20], [-54, 12.6, 1]], labels: ['spider', 'sidegear', 'spiderpin'] }],
    ['轉彎：左右輪不同速', '外側輪走的路比較長。行星齒輪開始自轉，把多出來的轉速分給外側。', { cam: [[-38, 26, 20], [-54, 12.6, 1]], demo: { rpm: 420, gear: '2', diff: .45 }, labels: ['spider', 'sidegear', 'axleshaft'] }],
    ['單輪打滑：鎖定機構的用途', '開放式差速器遇到一輪打滑，動力全跑去打滑那側，車子不動。鎖定或限滑機構就是用來避免這件事。原稿說這台的鎖定機構故障。摩擦片式的限滑磨耗後，通常會退化成這樣。機械鎖定式壞掉時，轉彎可能跳動。', { cam: [[-20, 34, 50], [-54, 12, 6]], demo: { rpm: 420, gear: '2', diff: 1 }, labels: ['diffcase', 'tire'] }]] },
  { id: 'steer', zh: '轉向', sub: '圈數換力量', show: all('steer'), ghost: ['tire', 'rim', 'lca', 'uca', 'oilpan'], cam: [[-4, 50, -52], [36, 16, -4]], demo: { rpm: 0, steer: 'osc' }, steps: [
    ['從方向盤到轉向機', '方向盤直接轉動蝸桿。蝸桿與滾珠螺帽把很多圈的旋轉，變成搖臂的小角度擺動。', { labels: ['steeringwheel', 'steeringshaft', 'worm', 'pitman'] }],
    ['拉桿推動兩側車輪', '搖臂推中央拉桿左右移動，乘客側的惰臂負責撐住另一端，再由橫拉桿推轉向節。任何一個球頭鬆動，方向盤都會有虛位。', { cam: [[14, 44, 0], [46, 9, 0]], labels: ['pitman', 'idlerarm', 'centerlink', 'tierod', 'spindle'] }]] },
  { id: 'susp', zh: '懸吊', sub: '路面顛簸怎麼吸收', show: [...all('susp'), 'spindle', 'axlehousing'], ghost: ['tire', 'rim', 'tower', 'railF', 'railR'], cam: [[104, 40, 74], [30, 14, 0]], demo: { rpm: 0, bump: 'osc' }, steps: [
    ['前懸吊：雙臂', '上下兩支控制臂讓車輪沿弧線上下移動。這代 Mustang 的彈簧在上控制臂上方，力量直接進避震塔，所以塔座結構很重要。', { cam: [[96, 36, 48], [54, 16, 14]], labels: ['uca', 'lca', 'coilspring', 'shockF', 'strutrod'] }],
    ['防傾桿', '兩輪一起跳動時它幾乎不作用。只有左右高低不同時才扭轉，減少側傾。', { cam: [[110, 30, 20], [60, 11, 0]], demo: { rpm: 0, bump: 'roll' }, labels: ['swaybar', 'swaylink'] }],
    ['後懸吊：板片彈簧', '一整支後軸掛在兩組板片彈簧上。彈簧壓平會變長，後端吊耳跟著擺動。', { cam: [[-20, 30, 74], [-54, 13, 8]], labels: ['leafspring', 'shackle', 'shockR', 'ubolt'] }]] },
  { id: 'brake', zh: '煞車', sub: '單迴路是最大風險', show: all('brake'), ghost: ['tire', 'floor'], cam: [[62, 66, -92], [4, 14, 0]], demo: { rpm: 0, brake: 'osc', roll: 1 }, flows: ['brake'], steps: [
    ['腳力變成油壓', '踏板槓桿推動總泵活塞，煞車油幾乎不可壓縮，壓力同時傳到四輪。', { cam: [[60, 48, -46], [30, 22, -12]], labels: ['brakepedal', 'mastercyl', 'mcpiston', 'brakeline'] }],
    ['前輪：碟煞（選配）', '原廠標配是鼓煞，模型依原稿畫選配的前碟煞。固定式卡鉗左右各兩顆活塞，兩片來令同時夾住碟盤。', { ghost: ['tire', 'rim'], show: ['disc', 'caliper', 'pads', 'calpiston', 'brakehose', 'hubF', 'spindle'], cam: [[34, 26, 50], [53, 13, 25]], labels: ['disc', 'caliper', 'pads', 'calpiston'] }],
    ['後輪：鼓煞', '分泵把兩片蹄片往外撐，貼住旋轉的煞車鼓內壁。放開後由彈簧拉回。', { show: ['shoes', 'wheelcyl', 'drumsprings', 'backplate', 'axleshaft'], ghost: ['drum', 'tire'], cam: [[-46, 22, 60], [-54, 13, 24]], labels: ['shoes', 'wheelcyl', 'drumsprings'] }],
    ['為什麼先處理總泵', '這是單迴路系統。任何一條管路、軟管或分泵漏油，四個輪子可能同時失去油壓。恢復行駛前，煞車的順位應該在引擎之前。', { labels: ['mastercyl', 'brakehose', 'wheelcyl', 'parkbrake'] }]] },
  { id: 'start', zh: '起動與充電', sub: '轉鑰匙後發生什麼', show: ['battery', 'solenoid', 'cables', 'starter', 'bendix', 'flywheel', 'alternator', 'altpulley', 'fanbelt', 'regulatorV', 'ignswitch', 'crankpulley'], ghost: ['block', 'crank', 'bellhousing'], cam: [[78, 58, 74], [54, 20, 8]], demo: { rpm: 180, crank: 1 }, flows: ['start'], steps: [
    ['小電流控制大電流', '鑰匙送小電流到內葉子板上的繼電器，繼電器再把電瓶的大電流送進起動馬達。', { labels: ['ignswitch', 'solenoid', 'battery', 'cables'] }],
    ['小齒輪咬住飛輪', '起動馬達齒輪推出，帶動飛輪齒圈，讓引擎轉到能自行燃燒。', { cam: [[20, 26, 34], [33, 14, 6]], labels: ['starter', 'bendix', 'flywheel'] }],
    ['發動後換發電機供電', '皮帶帶動發電機，供應全車用電並回充電瓶。調節器控制電壓。', { demo: { rpm: 700 }, flows: ['charge'], cam: [[104, 44, 50], [60, 21, 8]], labels: ['alternator', 'fanbelt', 'regulatorV', 'battery'] }]] }
];

// 車況：依車主原稿與既有筆記整理
const STATUS = [
  ['已知問題', [
    ['後軸鎖定機構故障', ['diffcase', 'ringgear', 'spider', 'sidegear'], '原稿記為 8.75 吋、3.50 鎖定式後軸。8.75 吋與 Ford 規格表相符，但該表沒有列限滑配備。先讀車門資料牌與後軸標牌，確認是不是原配。'],
    ['駕駛側三角窗破損', ['ventL'], '第一階段更換。乘客側可當樣本。'],
    ['鍍鉻件輕微表面鏽', ['bumperF', 'bumperR', 'grille', 'scoop', 'rockermold'], '先清潔評估，再決定是否重鍍。'],
    ['橡膠件老化', ['hoseU', 'hoseL', 'heaterhose', 'brakehose', 'weather'], '車主說橡膠件與墊片需要更換。兩份規劃稿點名水管、油管、煞車管與門窗膠條。']]],
  ['尚未檢查，會影響整個計畫', [
    ['引擎能不能轉動', ['crank', 'piston', 'rings'], '2005 年時未卡死，現況未知。先手轉，不要直接用起動馬達。'],
    ['車體結構鏽蝕', ['sill', 'floor', 'railF', 'railR', 'cowl', 'trunkfloor', 'tower'], '車主說一直停在室內、沒有生鏽，但還沒上舉升機檢查。這些件決定車殼是否穩固。'],
    ['引擎與變速箱是否原配', ['block', 'transcase'], '讀鑄號、日期碼與標牌，與 VIN 核對。']]],
  ['第一階段會碰到的零件', [
    ['引擎與點火', ['plug', 'plugwire', 'points', 'condenser', 'rotor', 'distcap', 'oilfilter', 'oilpan'], '換機油與濾芯，更新點火耗材。舊火星塞留著做初次試發動。'],
    ['供油', ['fueltank', 'fuelfeed', 'fuelpump', 'carb', 'fuelline'], '拆檢油箱、吹通油管、整修油泵與化油器。'],
    ['冷卻與暖氣', ['radiator', 'hoseU', 'hoseL', 'waterpump', 'heaterhose', 'thermostat'], '更新水箱與水管，沖洗缸體水路。'],
    ['煞車', ['mastercyl', 'caliper', 'pads', 'disc', 'wheelcyl', 'shoes', 'drum', 'brakehose', 'brakeline'], '總泵、分泵、軟管與摩擦材。'],
    ['懸吊與底盤油液', ['shockF', 'shockR', 'swaybar', 'swaylink', 'transcase', 'thirdmember'], '避震器、防傾桿、橡膠件，更換變速箱與差速器油。'],
    ['車門與輪組', ['regulator', 'latch', 'rim', 'tire'], '門內機構清潔潤滑，整修原廠輪圈並換胎。']]]
];
