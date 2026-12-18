
/* =========================================================
   MITROSCAN — Complete website script
   Albanian-first language, stories, maps and QR access
========================================================= */

const BASE_LOCATIONS = [
{
 id:'monument',name:'Trepça Monument',albanianName:'Përmendorja e Trepçës',
 cat:'culture',icon:'⚔︎',coords:[42.89614195059986,20.86022381420541],
 address:'VVW6+838, Mitrovica e Veriut 40000',
 short:'The Miners’ Monument on Miners’ Hill, commemorating miners and resistance fighters.',
 generalOverview:'The famous Miners’ Monument in Mitrovica was designed by Serbian architect Bogdan Bogdanović and completed in 1973. It was built to remember Albanian and Serbian miners and resistance fighters who fought against Nazi occupation during the Second World War. Its two enormous concrete pillars support a structure resembling a mining cart. The monument still overlooks a city shaped by both its mining heritage and later political division.',
 history:'The monument was completed in 1973 to remember Albanian and Serbian miners and resistance fighters who fought against Nazi occupation during the Second World War. It was designed by Serbian architect Bogdan Bogdanović.',
 culture:'The monument represents the importance of mining to Mitrovica and the history of workers who risked their lives. When it was built, it also symbolised cooperation between Albanian and Serbian communities against a common enemy. Today, its meaning is more complicated because the city has experienced conflict and division.',
 nature:'The monument stands on Miners’ Hill, also known as Partisan Hill, overlooking Mitrovica. From this elevated position, visitors can see parts of the city and the surrounding landscape. The hill is also a reminder of how closely Mitrovica’s identity is connected to its mineral-rich mountains.',
 deepDetails:'The monument is an example of monumental concrete architecture, often associated with Yugoslav memorial design. Bogdanović was known for creating memorials that used abstract shapes instead of conventional realistic statues. The project took years of planning and discussion before completion. The monument is reported to stand approximately 19 metres tall and to incorporate concrete, reinforcing steel, and copper.'
},
{
 id:'trepca-mine',name:'Trepça Mine',albanianName:'Miniera e Trepçës',
 cat:'history',icon:'☆',coords:[42.939382516055176,20.918154067023977],
 address:'WWQ9+M6G, R129, Stantërg 40000',
 short:'A historic mining complex known for its lead, zinc, and silver deposits.',
 generalOverview:'The Trepça Mine is a large mining complex near Mitrovica that has been used since ancient Roman times. During the 20th century, it became one of Europe’s major lead, zinc, and silver mining complexes and employed thousands of people, making it a major part of the regional economy. It is also remembered for the miners’ 1989 hunger strike, which became an important moment in Kosovo’s history. Although its activity is much lower today, Trepça remains a major symbol of Mitrovica’s industrial heritage.',
 history:'Trepça Mine is one of Kosovo’s most important mining complexes, with mining activity dating back to Roman times and written records mentioning it in 1303. In 1926, the British company Selection Trust obtained mining rights, and modern industrial production expanded in 1930. After the Second World War, Trepça grew into one of Europe’s major producers of lead and zinc. In 1989, its miners organised an eight-day hunger strike to protest against the removal of Kosovo’s autonomy, making the mine an important part of Kosovo’s history.',
 culture:'Trepça Mine is an important symbol of Mitrovica’s identity and industrial heritage. For generations, thousands of workers depended on the mine to support their families, shaping the city’s economy and working-class culture. The miners are remembered for their hard work, unity, and courage, especially during the 1989 hunger strike. Today, Trepça represents both the industrial history of Mitrovica and the struggles and achievements of its mining community.',
 nature:'The Trepça Mine is surrounded by the steep hills and wooded slopes of the Shala e Bajgorës area. The industrial buildings and mine structures sit within a mountainous landscape where natural vegetation and rocky terrain are still visible. Because mining can affect the land and water around it, responsible environmental monitoring and management are important for the area’s future.',
 deepDetails:'Trepça is one of the oldest mining areas in Europe, with mining activity dating back to the Roman period. It developed significantly during the Middle Ages, when it became an important centre for lead, zinc, silver, and gold mining. The mine was first mentioned in written records in 1303. Under Ottoman rule, Trepça gradually declined, and the mine was destroyed in 1685, causing mining activities to stop. Trepça experienced a revival in the 20th century. In 1926, the British company Selection Trust obtained mining rights, and production began in 1930. During World War II, the mine supplied lead for the German war industry. After World War II, Trepça was nationalised and greatly expanded. By the 1980s, it had become one of Europe’s largest lead-producing complexes and an important part of Yugoslavia’s economy. In 1989, Trepça miners organised an eight-day hunger strike to protest against the removal of Kosovo’s autonomy. During the 1990s, political tensions, outdated equipment, and declining investment contributed to the complex’s deterioration. Following the Kosovo War in 1999, Trepça faced further difficulties, including disputes over management and ownership. Despite these challenges, Trepça remains an important symbol of Mitrovica’s industrial history and economic development.'
},
{
 id:'bridge',name:'Ibri Bridge',albanianName:'Ura e Ibrit',
 cat:'culture',icon:'⚔︎',coords:[42.891599035607065,20.866017385889066],
 address:'VVR8+G9H, Mitrovica e Veriut 40000',
 short:'A landmark crossing the Ibar River and connecting the northern and southern parts of Mitrovica.',
 generalOverview:'The Ibri Bridge crosses the Ibar River in Mitrovica and connects the northern and southern parts of the city. It was reconstructed with French government funding and engineering work associated with the French company Freyssinet, and it reopened in June 2001. It was intended to help the city rebuild, support movement, and reconnect its two sides.',
 history:'The main Ibri Bridge crosses the Ibar River in Mitrovica, connecting the northern and southern parts of the city. It was reconstructed with French government funding and reopened in June 2001. The engineering work was associated with the French company Freyssinet.',
 culture:'The bridge has become one of the most recognisable symbols of Kosovo’s post-war divisions. South Mitrovica has a predominantly Albanian population, while North Mitrovica has a predominantly Serbian population. Although the bridge was intended to improve movement and help rebuild the city, it became a symbol of political tension and separation. It also represents the continuing hope that people from both communities can live and travel together peacefully.',
 nature:'The bridge crosses the Ibar River, an important part of Mitrovica’s natural landscape. The river and its valley have influenced the city’s settlement, transport routes, and economic development. However, the municipality has reported environmental problems, including river pollution and a decline in fish populations.',
 deepDetails:'The 2000–2001 reconstruction involved work on the bridge structure, deck, pavements, bearings, and expansion joints, alongside additional features such as lighting and viewpoints. The project also included a requirement for a multi-ethnic construction team. These details show that the reconstruction was not simply an engineering project: it was also an attempt to support cooperation and restore infrastructure after conflict.'
},
{
 id:'isa-boletini',name:'Isa Boletini Statue',albanianName:'Shtatorja e Isa Boletinit',
 cat:'history',icon:'☆',coords:[42.890053717163156,20.866880336455722],
 address:'VVR8+2Q6, Rruga Agim Hajrizi, Mitrovica e Veriut 40000',
 short:'A statue commemorating Isa Boletini, an important figure in the Albanian national movement.',
 generalOverview:'The statue of Isa Boletini honours one of the best-known Albanian nationalist leaders and fighters. Born in 1864 in the village of Boletin near Mitrovica, he became involved in resistance against Ottoman rule and supported Albania’s independence movement. He is especially remembered for his role in the events surrounding Albania’s declaration of independence in 1912. His remains were eventually returned to Kosovo and reburied in his birthplace in 2015.',
 history:'Isa Boletini was a prominent Albanian nationalist leader and fighter, born in 1864 in the village of Boletin near Mitrovica. He played an important role in uprisings against Ottoman rule and supported Albania’s independence movement. In November 1912, he joined Ismail Qemali and other leaders in the movement surrounding Albania’s declaration of independence. He was killed in Podgorica in January 1916.',
 culture:'The statue of Isa Boletini was unveiled in Mitrovica on 28 November 2012, marking the centenary of Albania’s independence. He is remembered by many Albanians as a symbol of courage, patriotism, freedom, and national identity. His traditional Albanian clothing and distinctive white cap are also closely associated with his public image. The statue serves as a place where people can remember his contribution to Albanian history.',
 nature:'The statue is located in the urban environment of Mitrovica, rather than in a natural landscape. Its wider geographical connection is to the nearby village of Boletin and the mountainous Shala region, where Isa Boletini was born and where traditional rural life has long shaped local identity.',
 deepDetails:'Boletini’s political life involved changing circumstances under Ottoman rule, armed resistance, and the emerging Albanian national movement. In 1912, he travelled to Vlora and stood alongside Ismail Qemali during the events surrounding Albania’s declaration of independence. His remains were eventually returned to Kosovo and reburied in his birthplace in 2015, adding another important chapter to the story of his commemoration.'
},
{
 id:'bajgora',name:'Bajgora Wind Farm',albanianName:'Parku i Erës në Bajgorë',
 cat:'nature',icon:'⛰︎',coords:[42.97319869275008,21.017914815054027],
 address:'Bajgora 40000',
 short:'Kosovo’s largest wind farm, set in the mountains near Mitrovica.',
 generalOverview:'Bajgora Wind Farm is a major wind-energy project in the mountains near Mitrovica. It has 27 wind turbines and is an important step in Kosovo’s development of renewable energy. The project combines modern energy technology with the mountainous landscape of the Bajgora region.',
 history:'Bajgora Wind Farm is located in the mountains near Mitrovica, Kosovo. Its construction started in 2019, and the wind farm was officially opened on 11 March 2022. It has 27 wind turbines that produce electricity using wind energy. It is the largest wind farm in Kosovo and an important step toward using more renewable energy instead of relying only on coal. The project also brought new investment to the region and made Bajgora known for its impressive wind turbines and mountain views.',
 culture:'Bajgora is known for its mountainous landscape, rural villages, and natural beauty. The wind farm has added a modern landmark to this traditional landscape, connecting the region’s rural character with Kosovo’s efforts to develop cleaner energy. It also brought major investment and infrastructure improvements to the area. Today, the turbines symbolise technological progress and a changing energy future, while the surrounding mountains remain an important part of the region’s natural identity.',
 nature:'The wind turbines are located in a mountainous landscape where wind conditions can support electricity generation. Wind power generates electricity without directly burning coal, although construction and operation can still have environmental effects, including potential impacts on birds, bats, habitats, and landscapes. The surrounding hills and open views are important parts of the area’s visual identity.',
 deepDetails:'The wind park has 27 turbines and an installed capacity of 105 megawatts (MW). The project also included a substation in Bajgora and approximately 19.4 kilometres of overhead transmission infrastructure, alongside upgrades to the electricity network. The Kosovo Ministry of Economy reported that the project was expected to reduce carbon dioxide emissions by approximately 247,000 tonnes. This should be described as a reported or projected reduction, rather than an independently verified measurement of current annual savings.'
}
];

/* Albanian versions of every location story field */
const ALBANIAN_STORIES = {
 monument:{
  short:'Përmendorja e Minatorëve në Kodrën e Minatorëve, kushtuar minatorëve dhe luftëtarëve të rezistencës.',
  generalOverview:'Përmendorja e njohur e Minatorëve në Mitrovicë është projektuar nga arkitekti serb Bogdan Bogdanović dhe është përfunduar në vitin 1973. Ajo u ndërtua për të përkujtuar minatorët shqiptarë dhe serbë, si dhe luftëtarët e rezistencës që luftuan kundër pushtimit nazist gjatë Luftës së Dytë Botërore. Dy shtylla të mëdha prej betoni mbështesin një strukturë që i ngjan një vagoni miniere. Përmendorja vazhdon të qëndrojë mbi një qytet të formësuar nga trashëgimia minerare dhe ndarjet politike të mëvonshme.',
  history:'Përmendorja u përfundua në vitin 1973 për të përkujtuar minatorët shqiptarë dhe serbë dhe luftëtarët e rezistencës që luftuan kundër pushtimit nazist gjatë Luftës së Dytë Botërore. Ajo u projektua nga arkitekti serb Bogdan Bogdanović.',
  culture:'Përmendorja paraqet rëndësinë e minierave për Mitrovicën dhe historinë e punëtorëve që rrezikuan jetën e tyre. Në kohën kur u ndërtua, ajo simbolizonte gjithashtu bashkëpunimin ndërmjet komuniteteve shqiptare dhe serbe kundër një armiku të përbashkët. Sot, kuptimi i saj është më i ndërlikuar, për shkak se qyteti ka përjetuar konflikt dhe ndarje.',
  nature:'Përmendorja ndodhet në Kodrën e Minatorëve, e njohur edhe si Kodra e Partizanëve, me pamje nga Mitrovica. Nga kjo pozitë e lartë, vizitorët mund të shohin pjesë të qytetit dhe peizazhin përreth. Kodra kujton gjithashtu lidhjen e ngushtë të identitetit të Mitrovicës me malet e pasura me minerale.',
  deepDetails:'Përmendorja është shembull i arkitekturës monumentale prej betoni, e lidhur shpesh me projektimin e memorialeve jugosllave. Bogdanović njihej për memorialet me forma abstrakte, në vend të shtatoreve tradicionale realiste. Projekti kaloi nëpër vite planifikimi dhe diskutimi para përfundimit. Sipas të dhënave të publikuara, përmendorja është rreth 19 metra e lartë dhe përfshin beton, çelik përforcues dhe bakër.'
 },
 'trepca-mine':{
  short:'Një kompleks historik minerar i njohur për xehet e plumbit, zinkut dhe argjendit.',
  generalOverview:'Miniera e Trepçës është një kompleks i madh minerar pranë Mitrovicës, i shfrytëzuar që nga koha e lashtë romake. Gjatë shekullit XX, ajo u bë një nga komplekset kryesore të Evropës për nxjerrjen e plumbit, zinkut dhe argjendit dhe punësoi mijëra njerëz, duke pasur rëndësi të madhe për ekonominë e rajonit. Ajo kujtohet edhe për grevën e urisë së minatorëve në vitin 1989, e cila u bë një moment i rëndësishëm në historinë e Kosovës. Edhe pse veprimtaria e saj sot është shumë më e kufizuar, Trepça mbetet simbol i trashëgimisë industriale të Mitrovicës.',
  history:'Miniera e Trepçës është një nga komplekset më të rëndësishme minerare të Kosovës. Aktiviteti minerar daton që nga koha romake, ndërsa në dokumentet e shkruara përmendet në vitin 1303. Në vitin 1926, kompania britanike Selection Trust siguroi të drejtat minerare, kurse prodhimi modern industrial u zgjerua në vitin 1930. Pas Luftës së Dytë Botërore, Trepça u zhvillua në një nga prodhuesit kryesorë të plumbit dhe zinkut në Evropë. Në vitin 1989, minatorët organizuan një grevë urie tetëditore në shenjë proteste kundër heqjes së autonomisë së Kosovës.',
  culture:'Trepça është simbol i rëndësishëm i identitetit dhe trashëgimisë industriale të Mitrovicës. Për breza të tërë, mijëra punëtorë u mbështetën te miniera për të siguruar jetesën e familjeve të tyre, duke ndikuar në ekonominë e qytetit dhe kulturën punëtore. Minatorët kujtohen për punën, unitetin dhe guximin e tyre, veçanërisht gjatë grevës së urisë së vitit 1989. Sot, Trepça përfaqëson historinë industriale të Mitrovicës dhe përpjekjet e komunitetit të minatorëve.',
  nature:'Miniera e Trepçës rrethohet nga kodrat e pjerrëta dhe shpatet e pyllëzuara të zonës së Shalës së Bajgorës. Ndërtesat industriale dhe strukturat minerare ndodhen në një peizazh malor ku shihen ende bimësia natyrore dhe terreni shkëmbor. Meqë aktiviteti minerar mund të ndikojë në tokën dhe ujin përreth, monitorimi dhe menaxhimi i përgjegjshëm mjedisor janë të rëndësishëm për të ardhmen e zonës.',
  deepDetails:'Trepça është një nga zonat më të vjetra minerare në Evropë, me aktivitet që daton nga periudha romake. Ajo u zhvillua ndjeshëm gjatë Mesjetës dhe u bë qendër e rëndësishme për nxjerrjen e plumbit, zinkut, argjendit dhe arit. Miniera përmendet në dokumente të shkruara në vitin 1303. Gjatë sundimit osman, Trepça pësoi rënie dhe miniera u shkatërrua në vitin 1685, duke ndërprerë aktivitetin minerar. Ajo u rigjallërua në shekullin XX. Në vitin 1926, kompania britanike Selection Trust siguroi të drejtat minerare dhe prodhimi filloi në vitin 1930. Gjatë Luftës së Dytë Botërore, miniera furnizoi industrinë gjermane të luftës me plumb. Pas luftës, Trepça u shtetëzua dhe u zgjerua shumë. Deri në vitet 1980, ishte bërë një nga komplekset më të mëdha të prodhimit të plumbit në Evropë. Në vitin 1989, minatorët organizuan grevë urie tetëditore kundër heqjes së autonomisë së Kosovës. Gjatë viteve 1990, tensionet politike, pajisjet e vjetruara dhe mungesa e investimeve kontribuuan në përkeqësimin e kompleksit. Pas Luftës së Kosovës në vitin 1999, Trepça u përball me vështirësi të tjera, përfshirë mosmarrëveshjet për menaxhimin dhe pronësinë. Pavarësisht këtyre sfidave, Trepça mbetet simbol i rëndësishëm i historisë industriale dhe zhvillimit ekonomik të Mitrovicës.'
 },
 bridge:{
  short:'Një urë mbi lumin Ibër që lidh pjesët veriore dhe jugore të Mitrovicës.',
  generalOverview:'Ura e Ibrit kalon mbi lumin Ibër në Mitrovicë dhe lidh pjesët veriore dhe jugore të qytetit. Ajo u rindërtua me financim të Qeverisë së Francës dhe me punë inxhinierike të lidhura me kompaninë franceze Freyssinet. U rihap në qershor të vitit 2001. Qëllimi ishte të ndihmonte rindërtimin e qytetit, të lehtësonte lëvizjen dhe të rilidhte dy pjesët e tij.',
  history:'Ura kryesore e Ibrit kalon mbi lumin Ibër në Mitrovicë dhe lidh pjesët veriore dhe jugore të qytetit. Ajo u rindërtua me financim të Qeverisë së Francës dhe u rihap në qershor të vitit 2001. Punimet inxhinierike u lidhën me kompaninë franceze Freyssinet.',
  culture:'Ura është bërë një nga simbolet më të njohura të ndarjeve të Kosovës pas luftës. Mitrovica e Jugut ka shumicë shqiptare, ndërsa Mitrovica e Veriut ka shumicë serbe. Edhe pse ura synonte të lehtësonte lëvizjen dhe të ndihmonte rindërtimin e qytetit, ajo u bë simbol i tensioneve politike dhe ndarjes. Ajo përfaqëson gjithashtu shpresën që njerëzit nga të dy komunitetet të mund të jetojnë dhe të udhëtojnë së bashku në paqe.',
  nature:'Ura kalon mbi lumin Ibër, një pjesë e rëndësishme e peizazhit natyror të Mitrovicës. Lumi dhe lugina e tij kanë ndikuar në vendbanimet, rrugët e transportit dhe zhvillimin ekonomik të qytetit. Megjithatë, komuna ka raportuar probleme mjedisore, përfshirë ndotjen e lumit dhe rënien e numrit të peshqve.',
  deepDetails:'Rindërtimi i viteve 2000–2001 përfshiu punime në strukturën e urës, sipërfaqen e kalimit, trotuaret, mbështetëset dhe nyjet e zgjerimit. Projekti përfshiu gjithashtu elemente shtesë si ndriçimi dhe pikat e vëzhgimit. U kërkua edhe pjesëmarrja e një ekipi ndërtimor shumëetnik. Këto hollësi tregojnë se rindërtimi nuk ishte vetëm projekt inxhinierik, por edhe përpjekje për të mbështetur bashkëpunimin dhe për të rikthyer infrastrukturën pas konfliktit.'
 },
 'isa-boletini':{
  short:'Një shtatore kushtuar Isa Boletinit, figurë e rëndësishme e lëvizjes kombëtare shqiptare.',
  generalOverview:'Shtatorja e Isa Boletinit nderon një nga udhëheqësit dhe luftëtarët më të njohur të lëvizjes kombëtare shqiptare. Ai lindi në vitin 1864 në fshatin Boletin, pranë Mitrovicës. U përfshi në qëndresën kundër sundimit osman dhe mbështeti lëvizjen për pavarësinë e Shqipërisë. Ai kujtohet veçanërisht për rolin e tij në ngjarjet që çuan drejt shpalljes së pavarësisë së Shqipërisë në vitin 1912. Eshtrat e tij u kthyen në Kosovë dhe u rivarrosën në vendlindjen e tij në vitin 2015.',
  history:'Isa Boletini ishte udhëheqës dhe luftëtar i njohur i lëvizjes kombëtare shqiptare. Ai lindi në vitin 1864 në fshatin Boletin, pranë Mitrovicës. Mori pjesë në kryengritjet kundër sundimit osman dhe mbështeti lëvizjen për pavarësinë e Shqipërisë. Në nëntor të vitit 1912, iu bashkua Ismail Qemalit dhe udhëheqësve të tjerë në ngjarjet që shoqëruan shpalljen e pavarësisë së Shqipërisë. U vra në Podgoricë në janar të vitit 1916.',
  culture:'Shtatorja e Isa Boletinit u përurua në Mitrovicë më 28 nëntor 2012, në shënim të 100-vjetorit të pavarësisë së Shqipërisë. Shumë shqiptarë e kujtojnë atë si simbol të guximit, atdhedashurisë, lirisë dhe identitetit kombëtar. Veshja tradicionale shqiptare dhe plisi i bardhë janë gjithashtu pjesë e imazhit të tij të njohur. Shtatorja shërben si vend ku njerëzit mund të kujtojnë kontributin e tij në historinë shqiptare.',
  nature:'Shtatorja ndodhet në mjedisin urban të Mitrovicës dhe jo në një peizazh natyror. Lidhja e saj më e gjerë gjeografike është me fshatin e afërt të Boletinit dhe rajonin malor të Shalës, ku lindi Isa Boletini dhe ku jeta tradicionale rurale ka ndikuar prej kohësh në identitetin lokal.',
  deepDetails:'Jeta politike e Boletinit u zhvillua në rrethana të ndryshme të sundimit osman, qëndresës së armatosur dhe lindjes së lëvizjes kombëtare shqiptare. Në vitin 1912, ai udhëtoi drejt Vlorës dhe qëndroi përkrah Ismail Qemalit gjatë ngjarjeve që shoqëruan shpalljen e pavarësisë së Shqipërisë. Eshtrat e tij u kthyen në Kosovë dhe u rivarrosën në vendlindjen e tij në vitin 2015, duke shtuar një kapitull tjetër të rëndësishëm në historinë e përkujtimit të tij.'
 },
 bajgora:{
  short:'Parku më i madh i erës në Kosovë, i vendosur në malet pranë Mitrovicës.',
  generalOverview:'Parku i Erës në Bajgorë është një projekt i rëndësishëm i energjisë së erës në malet pranë Mitrovicës. Ai ka 27 turbina me erë dhe përfaqëson një hap të rëndësishëm në zhvillimin e energjisë së ripërtëritshme në Kosovë. Projekti ndërthur teknologjinë moderne të energjisë me peizazhin malor të rajonit të Bajgorës.',
  history:'Parku i Erës në Bajgorë ndodhet në malet pranë Mitrovicës, në Kosovë. Ndërtimi i tij filloi në vitin 2019 dhe parku u përurua zyrtarisht më 11 mars 2022. Ai ka 27 turbina që prodhojnë energji elektrike nga era. Është parku më i madh i erës në Kosovë dhe një hap i rëndësishëm drejt përdorimit të energjisë së ripërtëritshme, në vend të mbështetjes vetëm te qymyri. Projekti solli gjithashtu investime të reja në rajon dhe e bëri Bajgorën të njohur për turbinat dhe pamjet malore.',
  culture:'Bajgora njihet për peizazhin malor, fshatrat rurale dhe bukurinë natyrore. Parku i erës ka shtuar një element modern në këtë peizazh tradicional, duke lidhur karakterin rural të rajonit me përpjekjet e Kosovës për zhvillimin e energjisë më të pastër. Projekti solli investime të mëdha dhe përmirësime në infrastrukturë. Sot, turbinat simbolizojnë përparimin teknologjik dhe ndryshimin e së ardhmes energjetike, ndërsa malet përreth mbeten pjesë e rëndësishme e identitetit natyror të rajonit.',
  nature:'Turbinat ndodhen në një peizazh malor ku kushtet e erës mundësojnë prodhimin e energjisë elektrike. Energjia e erës prodhon rrymë pa djegur drejtpërdrejt qymyr, megjithëse ndërtimi dhe funksionimi mund të kenë ndikime mjedisore, përfshirë ndikime të mundshme te shpendët, lakuriqët e natës, habitatet dhe peizazhi. Kodrat përreth dhe pamjet e hapura janë pjesë e rëndësishme e pamjes së zonës.',
  deepDetails:'Parku i erës ka 27 turbina dhe kapacitet të instaluar prej 105 megavatësh (MW). Projekti përfshiu gjithashtu një nënstacion në Bajgorë dhe rreth 19.4 kilometra infrastrukturë të transmetimit të energjisë, si dhe përmirësime në rrjetin elektrik. Ministria e Ekonomisë e Kosovës raportoi se projekti pritej të ulte emetimet e dioksidit të karbonit me rreth 247,000 tonë. Kjo duhet të përshkruhet si ulje e raportuar ose e parashikuar, dhe jo si matje e pavarur e kursimeve aktuale vjetore.'
 }
};

/* =========================================================
   MITROSCAN — Updated website functions
========================================================= */

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const SITE_URL = 'https://rvitaku.github.io/MitroScan/';

let locations = [...BASE_LOCATIONS];
let currentFilter = 'all';
let currentStoryId = null;
let map = null;
let exploreMap = null;
let scanner = null;
let isScanning = false;
let adminMode = false;
let lang = localStorage.getItem('mitroscan-lang') || 'sq';

const read = (key, fallback = []) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) =>
  localStorage.setItem(key, JSON.stringify(value));

function loadCustom() {
  const custom = read('mitroscan-custom', []);
  locations = [...BASE_LOCATIONS, ...custom];
}

function t(en, sq) {
  return lang === 'sq' ? sq : en;
}

function displayName(l) {
  return lang === 'sq' ? (l.albanianName || l.name) : l.name;
}

function storyValue(l, field) {
  if (lang === 'sq' && ALBANIAN_STORIES[l.id]?.[field]) {
    return ALBANIAN_STORIES[l.id][field];
  }
  return l[field] || '';
}

function categoryName(cat) {
  const names = {
    history: t('History', 'Historia'),
    culture: t('Culture', 'Kultura'),
    nature: t('Nature', 'Natyra')
  };
  return names[cat] || cat;
}

function categorySymbol(cat) {
  return cat === 'nature' ? '⛰︎' :
         cat === 'culture' ? '⚔︎' : '☆';
}

function toast(message) {
  const el = $('#toast');
  if (!el) return;

  el.textContent = message;
  el.classList.add('show');

  setTimeout(() => el.classList.remove('show'), 2400);
}

/* LANGUAGE */

function toggleLanguage() {
  lang = lang === 'sq' ? 'en' : 'sq';
  localStorage.setItem('mitroscan-lang', lang);
  applyLanguage();
}

function applyLanguage() {
  document.documentElement.lang = lang;

  const headerButton = $('#language-toggle');
  const accessButton = $('#access-language-toggle');

  if (headerButton) {
    headerButton.textContent = lang === 'sq' ? 'ENG' : 'ALB';
  }

  if (accessButton) {
    accessButton.textContent = lang === 'sq' ? 'ENG' : 'ALB';
  }

  /*
    Update only direct text nodes.
    This prevents language switching from deleting
    inputs, textareas, and other nested HTML elements.
  */
  $$('[data-en][data-sq]').forEach(el => {
    const translated = el.dataset[lang];

    const textNode = [...el.childNodes].find(
      node => node.nodeType === Node.TEXT_NODE &&
      node.textContent.trim() !== ''
    );

    if (textNode) {
      textNode.textContent = translated;
    } else if (!el.children.length) {
      el.textContent = translated;
    }
  });

  renderExploreGrid();
  renderFavorites();
  renderDemos();
  renderAdminList();

  if (currentStoryId) {
    renderStoryContent(currentStoryId);
  }

  refreshMapPopups(map);
  refreshMapPopups(exploreMap);

  const status = $('#status');
  if (status && !isScanning) {
    status.textContent = t(
      'Click “Start Camera Scanner” to activate your camera.',
      'Kliko “Nis skanerin me kamerë” për ta aktivizuar kamerën.'
    );
  }
}

function refreshMapPopups(targetMap) {
  if (!targetMap || !window.L) return;

  targetMap.eachLayer(layer => {
    if (!(layer instanceof L.Marker)) return;

    const found = locations.find(l =>
      layer.getLatLng().equals(L.latLng(l.coords))
    );

    if (found) {
      layer.setPopupContent(mapPopup(found));
    }
  });
}

/* WELCOME SCREEN */

function enterFromAccess(page = 'explore') {
  document.body.classList.remove('access-mode');
  showPage(page);
}

/* NAVIGATION */

function showPage(id) {
  if (id === 'admin' && !adminMode) {
    const pin = prompt(
      t('Enter admin PIN:', 'Shkruani PIN-in e administratorit:')
    );

    if (pin !== '2026') {
      toast(t('Admin access not granted.', 'Qasja u refuzua.'));
      return;
    }

    adminMode = true;
    $$('.admin-link').forEach(el => el.hidden = false);
  }

  if (isScanning && id !== 'scan') {
    stopScanner();
  }

  $$('.page').forEach(page => {
    page.classList.toggle('active', page.id === id);
  });

  $$('.nav-item').forEach(button => {
    button.classList.toggle('active', button.dataset.page === id);
  });

  $('#mobile-drawer')?.classList.remove('open');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (id === 'home') {
    setTimeout(() => {
      initMap();
      map?.invalidateSize();
    }, 100);
  }

  if (id === 'explore') {
    renderExploreGrid();

    setTimeout(() => {
      initExploreMap();
      exploreMap?.invalidateSize();
    }, 100);
  }

  if (id === 'favorites') renderFavorites();
  if (id === 'admin') renderAdminList();
  if (id === 'scan') renderDemos();
}

function toggleMobileNav() {
  $('#mobile-drawer')?.classList.toggle('open');
}

/* THEME */

function toggleTheme() {
  const light = document.body.classList.toggle('light');

  localStorage.setItem(
    'mitroscan-theme',
    light ? 'light' : 'dark'
  );

  updateThemeIcon();
}

function updateThemeIcon() {
  const button = $('#theme-toggle');
  if (!button) return;

  const light = document.body.classList.contains('light');

  button.textContent = light ? '⏾' : '☀︎';
  button.classList.toggle('moon-symbol', light);
  button.classList.toggle('sun-symbol', !light);
}

/* MAP */

function mapTiles() {
  return L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    {
      maxZoom: 19,
      attribution: 'Tiles © Esri'
    }
  );
}

function mapPopup(l) {
  return `
    <b>${escapeHtml(displayName(l))}</b><br>
    ${escapeHtml(storyValue(l, 'short'))}<br>
    <button onclick="openStory('${l.id}')">
      ${t('Read story', 'Lexo historinë')}
    </button>
    <a target="_blank" rel="noopener"
       href="https://www.google.com/maps/dir/?api=1&destination=${l.coords[0]},${l.coords[1]}">
      ${t('Directions', 'Udhëzime')}
    </a>
  `;
}

function addMapMarkers(targetMap) {
  locations.forEach(l => {
    L.marker(l.coords)
      .addTo(targetMap)
      .bindPopup(mapPopup(l));
  });
}

function initMap() {
  if (map || !$('#homeMap') || !window.L) return;

  map = L.map('homeMap', {
    scrollWheelZoom: true
  }).setView([42.919, 20.91], 12);

  mapTiles().addTo(map);
  addMapMarkers(map);

  map.fitBounds(
    L.latLngBounds(locations.map(l => l.coords)).pad(.12)
  );

  const pins = $('#home-quick-pins');

  if (pins) {
    pins.innerHTML = locations.map(l => `
      <button onclick="showOnMap('${l.id}')">
        ${l.icon || categorySymbol(l.cat)}
        ${escapeHtml(displayName(l))}
      </button>
    `).join('');
  }
}

function initExploreMap() {
  if (exploreMap || !$('#exploreMap') || !window.L) return;

  exploreMap = L.map('exploreMap').setView([42.919, 20.91], 12);

  mapTiles().addTo(exploreMap);
  addMapMarkers(exploreMap);

  exploreMap.fitBounds(
    L.latLngBounds(locations.map(l => l.coords)).pad(.12)
  );
}

function showOnMap(id) {
  showPage('home');

  setTimeout(() => {
    const l = locations.find(x => x.id === id);

    if (!l || !map) return;

    map.setView(l.coords, 16);

    map.eachLayer(layer => {
      if (
        layer instanceof L.Marker &&
        layer.getLatLng().equals(L.latLng(l.coords))
      ) {
        layer.openPopup();
      }
    });
  }, 250);
}

/* EXPLORE */

function setFilter(filter, button) {
  currentFilter = filter;

  $$('.filter-pill').forEach(el => {
    el.classList.toggle('active', el === button);
  });

  renderExploreGrid();
}

function renderExploreGrid() {
  const grid = $('#grid');
  if (!grid) return;

  const list = locations.filter(l =>
    currentFilter === 'all' || l.cat === currentFilter
  );

  grid.innerHTML = list.map(cardHtml).join('');

  const empty = $('#emptyGrid');
  if (empty) empty.hidden = list.length > 0;
}

function cardHtml(l) {
  const fav = read('mitroscan-favorites', []).includes(l.id);

  return `
    <article class="location-card">
      <div class="loc-icon">${l.icon || categorySymbol(l.cat)}</div>
      <span class="category">${escapeHtml(categoryName(l.cat))}</span>
      <h3>${escapeHtml(displayName(l))}</h3>
      <p>${escapeHtml(storyValue(l, 'short'))}</p>

      <div class="card-actions">
        <button class="btn btn-primary"
          onclick="openStory('${l.id}')">
          ${t('Explore story', 'Eksploro historinë')}
        </button>

        <button class="favorite-btn"
          aria-label="${t('Favorite', 'Të preferuarat')}"
          onclick="toggleFavorite('${l.id}')">
          ${fav ? '♥' : '♡'}
        </button>

        <button class="btn btn-outline"
          onclick="reportLocation('${l.id}')">
          ⚑ ${t('Report', 'Raporto')}
        </button>
      </div>
    </article>
  `;
}

function renderFavorites() {
  const grid = $('#favorites-grid');
  if (!grid) return;

  const fav = read('mitroscan-favorites', []);
  const list = locations.filter(l => fav.includes(l.id));

  grid.innerHTML = list.map(cardHtml).join('');

  const empty = $('#favorites-empty');
  if (empty) empty.hidden = list.length > 0;
}

function toggleFavorite(id) {
  if (!id) return;

  let fav = read('mitroscan-favorites', []);

  fav = fav.includes(id)
    ? fav.filter(x => x !== id)
    : [...fav, id];

  write('mitroscan-favorites', fav);

  renderExploreGrid();
  renderFavorites();

  if (currentStoryId === id) {
    const button = $('#story-favorite');

    if (button) {
      button.textContent = fav.includes(id)
        ? t('♥ Saved', '♥ U ruajt')
        : t('♡ Favorite', '♡ Të preferuarat');
    }
  }

  toast(
    fav.includes(id)
      ? t('Added to favorites', 'U shtua te të preferuarat')
      : t('Removed from favorites', 'U hoq nga të preferuarat')
  );
}

/* STORIES */

function openStory(id) {
  const l = locations.find(x => x.id === id);
  if (!l) return;

  currentStoryId = id;

  document.body.classList.remove('access-mode');

  showPage('story');
  renderStoryContent(id);
}

function renderStoryContent(id) {
  const l = locations.find(x => x.id === id);
  if (!l) return;

  const fav = read('mitroscan-favorites', []).includes(id);

  const favoriteButton = $('#story-favorite');

  if (favoriteButton) {
    favoriteButton.textContent = fav
      ? t('♥ Saved', '♥ U ruajt')
      : t('♡ Favorite', '♡ Të preferuarat');
  }

  const section = (symbol, title, field) => {
    const content = storyValue(l, field);
    if (!content) return '';

    return `
      <div class="story-section">
        <h2><span class="section-symbol">${symbol}</span> ${title}</h2>
        <p>${escapeHtml(content)}</p>
      </div>
    `;
  };

  const story = $('#storyContent');
  if (!story) return;

  story.innerHTML = `
    <article class="story-content">
      <div class="story-meta">
        ${escapeHtml(categoryName(l.cat).toUpperCase())} · MITROSCAN
      </div>

      <h1>${escapeHtml(displayName(l))}</h1>
      <p>${escapeHtml(storyValue(l, 'short'))}</p>

      ${section('⚙︎', t('General Overview', 'Përmbledhje e përgjithshme'), 'generalOverview')}
      ${section('☆', t('History', 'Historia'), 'history')}
      ${section('⚔︎', t('Culture', 'Kultura'), 'culture')}
      ${section('⛰︎', t('Nature', 'Natyra'), 'nature')}
      ${section('✍︎', t('Deep Details', 'Detaje të hollësishme'), 'deepDetails')}

      <div class="story-section">
        <h2>${t('Location details', 'Detajet e lokacionit')}</h2>
        <p>${escapeHtml(l.address || 'Mitrovica, Kosovo')}</p>
        <p>${l.coords[0].toFixed(6)}, ${l.coords[1].toFixed(6)}</p>

        <a class="btn btn-primary" target="_blank" rel="noopener"
          href="https://www.google.com/maps/dir/?api=1&destination=${l.coords[0]},${l.coords[1]}">
          ${t('Get directions', 'Merr udhëzime')}
        </a>
      </div>

      <div class="story-section">
        <button class="btn btn-outline"
          onclick="reportLocation('${l.id}')">
          ⚑ ${t('Report incorrect information', 'Raporto informacion të pasaktë')}
        </button>
      </div>
    </article>
  `;
}

function jumpToStoryOnMap() {
  if (currentStoryId) showOnMap(currentStoryId);
}

/* QR CODES */

function locationUrl(id) {
  const url = new URL(SITE_URL);
  url.searchParams.set('location', id);
  return url.toString();
}

function renderDemos() {
  const demos = $('#demos');

  if (demos) {
    demos.innerHTML = locations.map(l => `
      <button onclick="openStory('${l.id}')">
        <span class="demo-location-symbol">
          ${l.icon || categorySymbol(l.cat)}
        </span>
        ${escapeHtml(displayName(l))}
      </button>
    `).join('');
  }

  renderSampleQr('monument');
  renderLocationQrCodes();
}

function renderSampleQr(id = 'monument') {
  const holder = $('#demo-qr-graphic');
  if (!holder || !window.QRCode) return;

  const l = locations.find(x => x.id === id);
  if (!l) return;

  holder.innerHTML = '';

  new QRCode(holder, {
    text: locationUrl(l.id),
    width: 145,
    height: 145,
    correctLevel: QRCode.CorrectLevel.H
  });

  const label = $('#demo-qr-label');

  if (label) {
    label.textContent = displayName(l);
  }
}

function renderLocationQrCodes() {
  const holder = $('#location-qr-list');

  if (!holder || !window.QRCode) return;

  holder.innerHTML = '';

  locations.forEach(l => {
    const card = document.createElement('div');
    card.className = 'location-qr-card';

    const image = document.createElement('div');
    image.className = 'location-qr-image';

    const qr = document.createElement('div');
    image.appendChild(qr);

    const info = document.createElement('div');
    info.className = 'location-qr-info';

    const name = document.createElement('strong');
    name.textContent = displayName(l);

    const link = document.createElement('a');
    link.href = locationUrl(l.id);
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = t('Open location page →', 'Hap lokacionin →');

    info.append(name, link);
    card.append(image, info);
    holder.appendChild(card);

    new QRCode(qr, {
      text: locationUrl(l.id),
      width: 100,
      height: 100,
      correctLevel: QRCode.CorrectLevel.H
    });
  });
}

function parseQr(text) {
  let id = String(text || '').trim();

  try {
    const url = new URL(text);

    id =
      url.searchParams.get('location') ||
      url.searchParams.get('place') ||
      url.searchParams.get('id') ||
      url.pathname.split('/').filter(Boolean).pop() ||
      id;
  } catch {
    id = id
      .replace(/^mitroscan:\/\//, '')
      .replace(/^\//, '');
  }

  const l = locations.find(x => x.id === id || x.boardId === id);

  if (l) {
    document.body.classList.remove('access-mode');
    openStory(l.id);
    return true;
  }

  const status = $('#status');

  if (status) {
    status.textContent = t(
      'QR code not recognized as a MitroScan location.',
      'Kodi QR nuk u njoh si lokacion i MitroScan.'
    );
  }

  return false;
}

/* CAMERA SCANNER */

async function startScanner() {
  if (!window.Html5Qrcode) {
    $('#status').textContent = t(
      'Scanner library did not load. Check your internet connection.',
      'Biblioteka e skanerit nuk u ngarkua. Kontrollo lidhjen me internetin.'
    );
    return;
  }

  if (isScanning) return;

  try {
    scanner = new Html5Qrcode('reader');

    await scanner.start(
      { facingMode: 'environment' },
      { fps: 10, qrbox: { width: 230, height: 230 } },
      text => {
        stopScanner();
        parseQr(text);
      },
      () => {}
    );

    isScanning = true;

    $('#status').textContent = t(
      'Camera scanner is active.',
      'Skaneri i kamerës është aktiv.'
    );

    $('#start-scan').disabled = true;
    $('#stop-scan').disabled = false;

  } catch (error) {
    $('#status').textContent = t(
      'Could not start camera. Allow camera access or upload a QR image.',
      'Kamera nuk mund të aktivizohet. Lejo qasjen në kamerë ose ngarko një fotografi QR.'
    );
  }
}

async function stopScanner() {
  if (scanner && isScanning) {
    try {
      await scanner.stop();
      await scanner.clear();
    } catch (error) {
      console.warn('Scanner stop error:', error);
    }
  }

  isScanning = false;
  scanner = null;

  if ($('#start-scan')) $('#start-scan').disabled = false;
  if ($('#stop-scan')) $('#stop-scan').disabled = true;
}

async function handleQrFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  if (!window.Html5Qrcode) {
    $('#status').textContent = t(
      'QR reader did not load.',
      'Lexuesi QR nuk u ngarkua.'
    );
    return;
  }

  try {
    const reader = new Html5Qrcode('reader');
    const result = await reader.scanFile(file, true);

    parseQr(result);
    await reader.clear();

  } catch {
    $('#status').textContent = t(
      'Could not read this QR image. Try a clearer image.',
      'Nuk mund të lexohet kjo fotografi QR. Provo një fotografi më të qartë.'
    );
  }

  event.target.value = '';
}

/* REPORTS */

function reportLocation(id) {
  const l = locations.find(x => x.id === id);
  if (!l) return;

  $('#report-location-name').textContent = displayName(l);
  $('#report-form').elements.locationId.value = id;
  $('#report-message').textContent = '';

  $('#report-modal').classList.add('open');
  $('#report-modal').setAttribute('aria-hidden', 'false');
}

function closeReport() {
  $('#report-modal').classList.remove('open');
  $('#report-modal').setAttribute('aria-hidden', 'true');
}

$('#report-form')?.addEventListener('submit', event => {
  event.preventDefault();

  const data = new FormData(event.target);
  const reports = read('mitroscan-reports', []);

  reports.push({
    locationId: data.get('locationId'),
    message: data.get('message'),
    email: data.get('email'),
    createdAt: new Date().toISOString()
  });

  write('mitroscan-reports', reports);

  $('#report-message').textContent = t(
    'Thank you. Your report has been saved on this device for review.',
    'Faleminderit. Raporti u ruajt në këtë pajisje për shqyrtim.'
  );

  event.target.reset();

  setTimeout(closeReport, 1800);
});

/* ADMIN */

$('#location-form')?.addEventListener('submit', event => {
  event.preventDefault();

  if (!adminMode) {
    toast(t(
      'Admin mode is required.',
      'Kërkohet qasja si administrator.'
    ));
    return;
  }

  const f = new FormData(event.target);

  const name = String(f.get('name') || '').trim();
  const lat = Number(f.get('lat'));
  const lng = Number(f.get('lng'));

  if (!name || !Number.isFinite(lat) || !Number.isFinite(lng)) {
    return;
  }

  const id = 'custom-' +
    name.toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') +
    '-' + Date.now().toString(36);

  const item = {
    id,
    name,
    albanianName: String(f.get('albanianName') || '').trim() || name,
    cat: f.get('cat'),
    icon: f.get('icon') || categorySymbol(f.get('cat')),
    coords: [lat, lng],
    address: String(f.get('address') || '').trim(),
    short: String(f.get('short') || '').trim(),
    generalOverview: String(f.get('general') || '').trim(),
    boardId: 'CUSTOM'
  };

  const custom = read('mitroscan-custom', []);
  custom.push(item);

  write('mitroscan-custom', custom);

  loadCustom();
  event.target.reset();

  $('#admin-message').textContent = t(
    'Location added to this browser.',
    'Lokacioni u shtua në këtë shfletues.'
  );

  $('#location-count').textContent =
    String(locations.length).padStart(2, '0');

  renderAdminList();
  renderExploreGrid();
  renderFavorites();
  renderDemos();

  if (map) {
    map.remove();
    map = null;
  }

  if (exploreMap) {
    exploreMap.remove();
    exploreMap = null;
  }

  toast(t('New location added.', 'Lokacioni i ri u shtua.'));
});

function renderAdminList() {
  const holder = $('#admin-locations');
  if (!holder) return;

  const custom = read('mitroscan-custom', []);

  holder.innerHTML = custom.length
    ? custom.map(l => `
        <div class="admin-row">
          <span>${escapeHtml(displayName(l))}</span>
          <button class="text-button"
            onclick="removeCustomLocation('${l.id}')">
            ${t('Remove', 'Hiq')}
          </button>
        </div>
      `).join('')
    : `<p class="section-desc">
        ${t('No additional locations yet.', 'Ende nuk ka lokacione shtesë.')}
      </p>`;
}

function removeCustomLocation(id) {
  write(
    'mitroscan-custom',
    read('mitroscan-custom', []).filter(l => l.id !== id)
  );

  loadCustom();

  renderAdminList();
  renderExploreGrid();
  renderFavorites();
  renderDemos();

  if (map) {
    map.remove();
    map = null;
  }

  if (exploreMap) {
    exploreMap.remove();
    exploreMap = null;
  }

  toast(t('Location removed.', 'Lokacioni u hoq.'));
}

function adminLogout() {
  adminMode = false;

  $$('.admin-link').forEach(el => {
    el.hidden = true;
  });

  showPage('home');
}

/* HELPERS */

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

/* INITIALIZATION */

function init() {
  loadCustom();

  document.body.classList.toggle(
    'light',
    localStorage.getItem('mitroscan-theme') === 'light'
  );

  updateThemeIcon();

  const count = $('#location-count');

  if (count) {
    count.textContent = String(locations.length).padStart(2, '0');
  }

  applyLanguage();

  const params = new URLSearchParams(window.location.search);

  const directId =
    params.get('location') ||
    params.get('place') ||
    params.get('id');

  const found = directId
    ? locations.find(l => l.id === directId || l.boardId === directId)
    : null;

  if (found) {
    document.body.classList.remove('access-mode');
    openStory(found.id);
  } else {
    document.body.classList.add('access-mode');
  }

  /*
    Keep the loading screen visible briefly on every page load.
    This also runs when a QR code opens a specific story.
  */
  setTimeout(() => {
    $('#loading-screen')?.classList.add('loading-hidden');
  }, 1300);
}

window.addEventListener('load', init);