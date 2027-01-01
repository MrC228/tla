// 避難包清單：TLA 首頁和分享頁 bag.html 共用。依《臺灣全民安全指引》（小橘書）整理，第五格是 1 的是另外建議的
// 人數 a 大人、k 小孩、b 包尿布的小孩、e 長輩、p 寵物。代號不要改，打勾紀錄會用到
window.BAG=({a=2,k=1,b=1,e=0,p=0}={})=>{const kid=k+b,n=a+kid+e;return[
['今天在家就能做','不用花錢，先完成這幾樣',[
['50','和家人約好集合地點','3 個',(kid?'小孩也要記得，':'')+'寫下每個人的聯絡方式'],
['51','查附近的避難處所','1 次','用「消防防災e點通」App 下載離線地圖'],
['06','證件影本','每人 1 份','身分證、健保卡、存摺，紙本或存手機都可以'],
['07','現金和零錢','少量','停電時提款機可能不能用'],
['44','鞋子和手電筒放床邊','每人 1 雙鞋','半夜地震時用',1],
kid&&['36','小孩的聯絡卡和全家合照',kid+' 份','姓名、爸媽電話、過敏和用藥',1],
['24','紙筆、防災地圖','1 份','']]],
['先買最要緊的','有這些，包包就能用了',[
['52','雙肩背包',a+' 個','選輕的，外面貼上更新日期'],
['04','飲用水 600ml',a*2+' 瓶','每個包 2 瓶'],
['05','餅乾、巧克力、即食乾糧','約 3 天份','不用煮就能吃的'],
['08','每天要吃的藥、常備藥','依需要','注意效期'],
['09','急救用品','1 組','優碘、紗布、棉花棒、體溫計'],
['18','手電筒和電池',a+' 組',''],
['20','行動電源和充電線','1 組','定期充電']]],
kid&&['小孩的東西','先放進大人的包',[
b&&['25','尿布',`${15*b}～${20*b} 片`,'約 3 天份，注意尺寸'],
b&&['28','奶粉、奶瓶、奶嘴','約 3 天份','沒在用就直接打勾'],
b&&['27','嬰兒背帶',b+' 個','放在隨手拿得到的地方'],
['35','兒童退燒藥','1 份','連盒子和說明書一起放，劑量照標示或問藥師',1],
['33','小孩愛吃的零食','約 3 天份','不要堅果、硬糖、果凍，容易噎到',1],
['32','小孩換洗衣物','每人 2 套','每半年換尺寸',1],
['31','小孩雨衣和口罩',kid+' 份','',1],
b&&['26','屁屁膏','1 條','',1],
['34','安撫物或小玩具',kid+' 個',''],
k&&['29','小孩好走的鞋',k+' 雙','',1],
k&&['30','小孩的小背包',k+' 個','只放水、餅乾、小玩具、哨子',1]]],
e&&['長輩的東西','依平常需要準備',[
['61','好咬的食物','約 3 天份',''],['62','成人紙尿褲、免洗內褲','依需要',''],['63','老花眼鏡、假牙、助聽器','依需要','助聽器電池和假牙清潔劑也要'],['64','拐杖','依需要','']]],
p&&['寵物的東西','每隻都要算到',[
['65','寵物的食物和水','約 3 天份',''],['66','外出籠、牽繩',p+' 組',''],['67','寵物常備藥、保暖毯','依需要',''],['68','排泄用品、餐具','1 組','']]],
['保暖和清潔','多半家裡就有，找出來裝進去',[
['13','外套、內衣、襪子','每人 1 套',''],['53','輕便耐走的鞋',a+e+' 雙',''],['16','鋁毯或小毛毯',n+' 條',''],['15','大人雨衣',a+e+' 件',''],['17','暖暖包','數個','不要直接貼在皮膚上'],['14','毛巾',a+e+' 條',''],['11','濕紙巾、面紙、乾洗手','各 1 份',''],['10','口罩','1 包',''],['12','生理用品','依需要',''],['54','帽子、雨傘、防曬乳','依需要','夏天防中暑'],['55','小型睡袋','依需要','背得動再帶']]],
['補齊工具','避難包到這步就完成',[
['21','哨子',a+' 個','求救用'],['19','可攜式收音機','1 台',''],['23','防切割手套',a+' 雙',''],['22','瑞士刀、打火機','各 1 個',kid?'放小孩拿不到的地方':'']]],
['家裡存一週份','放家裡，不用背，可以分次買',[
['37','飲用水',n*21+' 公升',`每人每天至少 3 公升，${n} 人 7 天`],
['38','罐頭、調理包、泡麵、米','1 週份','加上油、鹽、糖'],
b&&['43','尿布、濕紙巾、奶粉','1 週份',''],
['60','常備藥和處方藥','1 週份',''],
['39','卡式爐和瓦斯罐','1 組','使用時要通風'],
['40','頭燈或提燈、電池','1～2 組',''],
['58','濾水工具','1 組',''],
['41','急救箱','1 個',''],
['57','口罩、酒精、消毒濕紙巾','1 週份',''],
['42','衛生紙、塑膠袋、保鮮膜、膠帶','1 週份','']]]
].filter(Boolean).map(([t,s,l])=>({t,s,l:l.filter(Boolean).map(([id,t,q,s,x])=>({id,t,q,s,x}))}))};
window.BAGSHARE=async(done,id)=>{const url=new URL('bag.html',location.origin+location.pathname).href+(id?'#'+id:'');
try{if(navigator.share){await navigator.share({title:'避難包準備順序',text:id?'一起準備避難包，打勾會同步':'照順序準備避難包，可以打勾看進度',url});return}}catch(x){if(x.name==='AbortError')return}
try{await navigator.clipboard.writeText(url);done('連結已複製，貼給對方就可以')}catch{done('請複製這個連結：'+url)}};
// 從網址或代號取出同步點代號
window.BAGID=t=>/(AKfycb[\w-]{20,})/.exec(String(t||''))?.[1]||'';
// 和同步點對齊：變更先排隊存在裝置裡，連上後送出。apply 收到 {done:{},n}
window.BAGSYNC=(id,apply,state=()=>{})=>{const K='bagq-'+id;let q={set:{}},run=false,again=false,t;try{q=JSON.parse(localStorage.getItem(K))||q}catch{}
const keep=()=>{try{localStorage.setItem(K,JSON.stringify(q))}catch{}},waiting=()=>!!(q.n||Object.keys(q.set).length);
const sync=async()=>{if(run){again=true;return}run=true;again=false;const sent=JSON.parse(JSON.stringify(q));
try{const r=await fetch(`https://script.google.com/macros/s/${id}/exec`,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(sent),signal:AbortSignal.timeout?.(25000)}),j=await r.json();
if(!j.done)throw j;for(const k in sent.set)if(q.set[k]===sent.set[k])delete q.set[k];if(JSON.stringify(q.n)===JSON.stringify(sent.n))delete q.n;keep();
const d={...j.done};for(const k in q.set)if(q.set[k])d[k]=1;else delete d[k];apply({done:d,n:q.n||j.n});state(waiting()?'wait':'ok')}catch{state('off')}finally{run=false;if(again)soon()}};
const soon=()=>{clearTimeout(t);t=setTimeout(sync,500)};
addEventListener('online',sync);
return{id,sync,put:(set,n)=>{Object.assign(q.set,set);if(n)q.n=n;keep();state('wait');soon()}}};
