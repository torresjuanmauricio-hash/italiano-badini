// Internal data. Badini is stored in Latin letters only as source code;
// the app always displays it in the Kurdish Arabic-based alphabet.
// Phrase: [Italian, pronunciation guide, Badini meaning, icon]
const CATEGORIES = [
  { id:"greet", icon:"👋", name:"Silav û xwe nasandin", phrases:[
    ["Buongiorno.","bon-*cor*-no","Spêda baş / Roj baş","☀️"],
    ["Buonasera.","bo-na-*sê*-ra","Êvar baş","🌆"],
    ["Ciao.","*çao*","Silav","👋"],
    ["Come stai?","*ko*-mê stay","Tu çawanî?","🙂"],
    ["Sto bene, grazie.","sto *bê*-nê, *gra*-tsyê","Ez yê başim, spas","✅"],
    ["Mi chiamo…","mî *kya*-mo","Navê min … e","🪪"],
    ["Ho ventitré anni.","o vên-tî-*trê* *an*-nî","Ez bîst û sê salî me","🎂"],
    ["Sono kurdo.","*so*-no *kûr*-do","Ez kurdim","🌄"],
    ["Vengo dal Kurdistan.","*vên*-go dal kûr-dîs-*tan*","Ez xelkê Kurdistanê me","🏔️"],
    ["Ora vivo in Italia.","*o*-ra *vî*-vo în î-*ta*-lya","Ez niha li Îtalyayê me","🇮🇹"],
    ["Parlo solo badini.","*par*-lo *so*-lo ba-dî-*nî*","Ez tenê badînî dizanim","🗣️"],
    ["Sto imparando l'italiano.","sto îm-pa-*ran*-do lî-ta-*lya*-no","Ez yê fêrî îtalî dibim","📚"]
  ]},
  { id:"help", icon:"🆘", name:"Alîkarî", phrases:[
    ["Non capisco.","non ka-*pîs*-ko","Ez fêm nakim","❓"],
    ["Puoi ripetere, per favore?","pwoy rî-*pê*-tê-rê, pêr fa-*vo*-rê","Tu dişêî careka dî bêjî, ji kerema xwe?","🔁"],
    ["Parla lentamente, per favore.","*par*-la lên-ta-*mên*-tê, pêr fa-*vo*-rê","Hêdî biaxive, ji kerema xwe","🐢"],
    ["Puoi aiutarmi?","pwoy a-yû-*tar*-mî","Tu dişêî alîkariya min bikî?","🤝"],
    ["Ho bisogno di aiuto.","o bî-*zo*-nyo dî a-*yû*-to","Ez hewceyî alîkariyê me","🆘"],
    ["Dov'è…?","do-*vê*","… li kîrê ye?","📍"],
    ["Quanto costa?","*kwan*-to *kos*-ta","Ev bi çendê ye?","💶"],
    ["Scusa.","*skû*-za","Bibore","🙏"],
    ["Aspetta un momento.","as-*pêt*-ta ûn mo-*mên*-to","Hinekî bisekine","✋"],
    ["Grazie mille.","*gra*-tsyê *mîl*-lê","Gelek spas","🙏"]
  ]},
  { id:"daily", icon:"🏠", name:"Jiyana rojane", phrases:[
    ["Abito qui vicino.","*a*-bî-to kwî vî-*çî*-no","Ez nêzîkî vêrê me","🏠"],
    ["Come arrivo in centro?","*ko*-mê ar-*rî*-vo în *çên*-tro","Ez çawa bigihim navenda bajêr?","🏙️"],
    ["Dov'è la fermata dell'autobus?","do-*vê* la fêr-*ma*-ta dêl-*law*-to-bûs","Rawestgeha otobûsê li kîrê ye?","🚌"],
    ["Un biglietto, per favore.","ûn bî-*lyêt*-to, pêr fa-*vo*-rê","Bilêtek, ji kerema xwe","🎫"],
    ["A che ora parte?","a kê *o*-ra *par*-tê","Saet çendê diçe?","🕐"],
    ["Vorrei andare a…","vor-*rêy* an-*da*-rê a","Ez dixwazim biçim …","🧭"],
    ["È lontano?","ê lon-*ta*-no","Ev dûr e?","🛣️"],
    ["È vicino?","ê vî-*çî*-no","Ev nêzîk e?","📍"],
    ["A destra, a sinistra, dritto.","a *dês*-tra, a sî-*nîs*-tra, *drît*-to","Li rastê, li çepê, rast biçe","↔️"],
    ["Ho perso la strada.","o *pêr*-so la *stra*-da","Min rê winda kir","🧭"],
    ["Puoi mostrarmelo sulla mappa?","pwoy mos-*trar*-mê-lo *sûl*-la *map*-pa","Tu dişêî li ser nexşeyê nîşanî min bidî?","🗺️"],
    ["Torno a casa.","*tor*-no a *ka*-za","Ez vedigerim malê","🏠"]
  ]},
  { id:"shop", icon:"🛒", name:"Kirîn û xwarin", phrases:[
    ["Vorrei questo.","vor-*rêy* *kwês*-to","Ez vî dixwazim","👉"],
    ["Quanto costa in tutto?","*kwan*-to *kos*-ta în *tût*-to","Hemû bi çendê ye?","💶"],
    ["Posso pagare con la carta?","*pos*-so pa-*ga*-rê kon la *kar*-ta","Ez dişêm bi kartê bidim?","💳"],
    ["Pago in contanti.","*pa*-go în kon-*tan*-tî","Ez kaş didim","💵"],
    ["Un chilo di…","ûn *kî*-lo dî","Kîloyek …","⚖️"],
    ["Vorrei un caffè.","vor-*rêy* ûn kaf-*fê*","Ez qehweyekê dixwazim","☕"],
    ["Vorrei dell'acqua.","vor-*rêy* dêl-*la*-kwa","Ez avê dixwazim","💧"],
    ["Il conto, per favore.","îl *kon*-to, pêr fa-*vo*-rê","Hesab, ji kerema xwe","🧾"],
    ["È troppo caro.","ê *trop*-po *ka*-ro","Ev gelek giran e","💸"],
    ["Avete…?","a-*vê*-tê","We … heye?","❓"],
    ["Senza zucchero, grazie.","*sên*-tsa *tsûk*-kê-ro, *gra*-tsyê","Bê şekir, spas","🍬"],
    ["È molto buono.","ê *mol*-to *bwo*-no","Gelek xoş e","😋"]
  ]},
  { id:"health", icon:"🏥", name:"Tenduristî", phrases:[
    ["Mi sento male.","mî *sên*-to *ma*-lê","Ez xwe ne baş hîs dikim","🤒"],
    ["Ho mal di testa.","o mal dî *tês*-ta","Serê min diêşe","🤕"],
    ["Ho mal di stomaco.","o mal dî *sto*-ma-ko","Zikê min diêşe","🤢"],
    ["Ho la febbre.","o la *fêb*-brê","Taya min heye","🌡️"],
    ["Ho bisogno di un medico.","o bî-*zo*-nyo dî ûn *mê*-dî-ko","Ez hewceyî duktorêkî me","🩺"],
    ["Chiamate un'ambulanza.","kya-*ma*-tê ûn-am-bû-*lan*-tsa","Gazî ambulansê bikin","🚑"],
    ["Sono allergico a…","*so*-no al-*lêr*-cî-ko a","Alerjiya min ji … heye","⚠️"],
    ["Mi fa male qui.","mî fa *ma*-lê kwî","Vêrê diêşe","👉"]
  ]},
  { id:"docs", icon:"📄", name:"Belge û karên fermî", phrases:[
    ["Ho un appuntamento.","o ûn ap-pûn-ta-*mên*-to","Randevûya min heye","📅"],
    ["Ecco i miei documenti.","*êk*-ko î myêy do-kû-*mên*-tî","Ev belgeyên min in","🪪"],
    ["Dove devo firmare?","*do*-vê *dê*-vo fîr-*ma*-rê","Ez li kîrê îmze bikim?","✍️"],
    ["Non ho capito questo documento.","non o ka-*pî*-to *kwês*-to do-kû-*mên*-to","Ez vî belgeyî fêm nakim","📄"],
    ["Ho bisogno di un interprete.","o bî-*zo*-nyo dî ûn în-*têr*-prê-tê","Ez hewceyî tercumanekî me","🗣️"],
    ["Quando devo tornare?","*kwan*-do *dê*-vo tor-*na*-rê","Ez kengî vegerim?","↩️"],
    ["Qual è il mio numero?","kwal ê îl *mî*-o *nû*-mê-ro","Numreya min çi ye?","🔢"],
    ["Puoi scrivermelo?","pwoy skrî-*vêr*-mê-lo","Tu dişêî ji min re binivîsî?","✏️"]
  ]},
  { id:"time", icon:"⏰", name:"Dem û hevdîtin", phrases:[
    ["Che giorno è oggi?","kê *cor*-no ê *oc*-cî","Avro çi roj e?","📅"],
    ["A che ora?","a kê *o*-ra","Saet çendê?","🕐"],
    ["Oggi, domani, ieri.","*oc*-cî, do-*ma*-nî, *yê*-rî","Avro, sibê, duhî","🗓️"],
    ["Sono in ritardo, scusa.","*so*-no în rî-*tar*-do, *skû*-za","Ez dereng mam, bibore","⏰"],
    ["Arrivo tra dieci minuti.","ar-*rî*-vo tra *dyê*-çî mî-*nû*-tî","Ez piştî deh deqeyan têm","🚶"],
    ["Non posso venire.","non *pos*-so vê-*nî*-rê","Ez neşêm bêm","🚫"],
    ["Cerco lavoro.","*çêr*-ko la-*vo*-ro","Ez li kar digerim","💼"],
    ["Quando comincio?","*kwan*-do ko-*mîn*-ço","Ez kengî dest pê bikim?","▶️"]
  ]},
  { id:"pizza", icon:"🍕", name:"Karê pîzayê", phrases:[
    ["Sono un pizzaiolo.","*so*-no ûn pît-tsa-*yo*-lo","Ez çêkerê pîzayê me","🍕"],
    ["Ho esperienza.","o ês-pê-*ryên*-tsa","Tecrubeya min heye","⭐"],
    ["So preparare l'impasto.","so prê-pa-*ra*-rê lîm-*pas*-to","Ez dizanim hevîr çêbikim","🥣"],
    ["So stendere la pizza.","so *stên*-dê-rê la *pît*-tsa","Ez dizanim hevîr vekim","👐"],
    ["So usare il forno.","so û-*za*-rê îl *for*-no","Ez dizanim firnê bi kar bînim","🔥"],
    ["Vorrei lavorare in una pizzeria.","vor-*rêy* la-vo-*ra*-rê în *û*-na pît-tsê-*rî*-a","Ez dixwazim li cihê pîzayê kar bikim","🏪"],
    ["Posso fare una prova?","*pos*-so *fa*-rê *û*-na *pro*-va","Ez dişêm xwe biceribînim?","✅"],
    ["A che ora comincia il turno?","a kê *o*-ra ko-*mîn*-ça îl *tûr*-no","Nobeta karî saet çendê dest pê dike?","🕐"],
    ["Lavoro la sera.","la-*vo*-ro la *sê*-ra","Ez êvarê kar dikim","🌆"],
    ["Lavoro anche il fine settimana.","la-*vo*-ro *an*-kê îl *fî*-nê sêt-tî-*ma*-na","Ez dawiya hefteyê jî kar dikim","📅"],
    ["Dove sono gli ingredienti?","*do*-vê *so*-no lyî în-grê-*dyên*-tî","Pêkhate li kîrê ne?","🧺"],
    ["Mi serve la farina.","mî *sêr*-vê la fa-*rî*-na","Ez hewceyî ard im","🌾"],
    ["Mi serve il lievito.","mî *sêr*-vê îl *lyê*-vî-to","Ez hewceyî xamîr im","🍞"],
    ["L'impasto è pronto.","lîm-*pas*-to ê *pron*-to","Hevîr amade ye","🥣"],
    ["L'impasto deve lievitare.","lîm-*pas*-to *dê*-vê lyê-vî-*ta*-rê","Hevîr divê rabe","⬆️"],
    ["Il forno è caldo.","îl *for*-no ê *kal*-do","Firin germ e","🔥"],
    ["La pizza è pronta.","la *pît*-tsa ê *pron*-ta","Pîzza amade ye","🍕"],
    ["Attento, è caldo!","at-*tên*-to, ê *kal*-do","Hişyar be, germ e!","⚠️"],
    ["Una margherita, per favore.","*û*-na mar-gê-*rî*-ta, pêr fa-*vo*-rê","Margherita yek, ji kerema xwe","🍕"],
    ["Con mozzarella / senza mozzarella.","kon mot-tsa-*rêl*-la / *sên*-tsa mot-tsa-*rêl*-la","Bi mozzarella / bê mozzarella","🧀"],
    ["Vuoi portarla via o mangiarla qui?","vwoy por-*tar*-la *vî*-a o man-*car*-la kwî","Tu dixwazî bibî an li vir bixwî?","🛍️"],
    ["Il cliente aspetta.","îl klî-*ên*-tê as-*pêt*-ta","Mişterî yê li bendê ye","🧍"],
    ["Manca il pomodoro.","*man*-ka îl po-mo-*do*-ro","Temate kêm e","🍅"],
    ["Manca il formaggio.","*man*-ka îl for-*mac*-co","Penîr kêm e","🧀"],
    ["Dove metto questo?","*do*-vê *mêt*-to *kwês*-to","Ez vî li kîrê deynim?","📦"],
    ["Come si usa questo?","*ko*-mê sî *û*-za *kwês*-to","Ev çawa tê bikaranîn?","❓"],
    ["Mi mostri come si fa?","mî *mos*-trî *ko*-mê sî fa","Tu nîşanî min didî çawa tê çêkirin?","👀"],
    ["Ho finito.","o fî-*nî*-to","Min xilas kir","✅"],
    ["Posso fare una pausa?","*pos*-so *fa*-rê *û*-na *paw*-za","Ez dişêm bêhna xwe vedim?","☕"],
    ["Grazie per l'opportunità.","*gra*-tsyê pêr lop-por-tû-nî-*ta*","Spas ji bo vê derfetê","🙏"]
  ]}
];

// Word: [Italian, pronunciation guide, Badini meaning]
const WORD_LISTS = [
  { id:"numbers", icon:"🔢", name:"Hejmar", words:[
    ["zero","*tsê*-ro","sifir"],["uno","*û*-no","êk"],["due","*dû*-ê","du"],["tre","*trê*","sê"],
    ["quattro","*kwat*-tro","çar"],["cinque","*çîn*-kwê","pênc"],["sei","*sêy*","şeş"],["sette","*sêt*-tê","heft"],
    ["otto","*ot*-to","heşt"],["nove","*no*-vê","neh"],["dieci","*dyê*-çî","deh"],["undici","*ûn*-dî-çî","yazdeh"],
    ["dodici","*do*-dî-çî","dwazdeh"],["venti","*vên*-tî","bîst"],["trenta","*trên*-ta","sîh"],
    ["quaranta","kwa-*ran*-ta","çil"],["cinquanta","çîn-*kwan*-ta","pêncî"],["cento","*çên*-to","sed"],["mille","*mîl*-lê","hezar"]
  ]},
  { id:"days", icon:"📅", name:"Rojên hefteyê", words:[
    ["lunedì","lû-nê-*dî*","duşem"],["martedì","mar-tê-*dî*","sêşem"],["mercoledì","mêr-ko-lê-*dî*","çarşem"],
    ["giovedì","co-vê-*dî*","pêncşem"],["venerdì","vê-nêr-*dî*","în"],["sabato","*sa*-ba-to","şemî"],["domenica","do-*mê*-nî-ka","yekşem"]
  ]},
  { id:"months", icon:"🗓️", name:"Mehên salê", words:[
    ["gennaio","cên-*na*-yo","meh 1"],["febbraio","fêb-*bra*-yo","meh 2"],["marzo","*mar*-tso","meh 3"],
    ["aprile","a-*prî*-lê","meh 4"],["maggio","*mac*-co","meh 5"],["giugno","*cû*-nyo","meh 6"],
    ["luglio","*lû*-lyo","meh 7"],["agosto","a-*gos*-to","meh 8"],["settembre","sêt-*têm*-brê","meh 9"],
    ["ottobre","ot-*to*-brê","meh 10"],["novembre","no-*vêm*-brê","meh 11"],["dicembre","dî-*çêm*-brê","meh 12"]
  ]},
  { id:"timewords", icon:"⏰", name:"Dem", words:[
    ["mattina","mat-*tî*-na","spêda"],["pomeriggio","po-mê-*rîc*-co","piştî nîvro"],["sera","*sê*-ra","êvar"],
    ["notte","*not*-tê","şev"],["ora","*o*-ra","saet"],["minuto","mî-*nû*-to","deqe"],
    ["settimana","sêt-tî-*ma*-na","hefte"],["mese","*mê*-zê","meh"],["anno","*an*-no","sal"]
  ]},
  { id:"colors", icon:"🎨", name:"Reng", words:[
    ["rosso","*ros*-so","sor"],["verde","*vêr*-dê","kesk"],["blu","*blû*","şîn"],["giallo","*cal*-lo","zer"],
    ["bianco","*byan*-ko","spî"],["nero","*nê*-ro","reş"],["arancione","a-ran-*ço*-nê","pirteqalî"],["rosa","*ro*-za","pembe"]
  ]},
  { id:"family", icon:"👨‍👩‍👧", name:"Malbat", words:[
    ["madre","*ma*-drê","dê"],["padre","*pa*-drê","bab"],["fratello","fra-*têl*-lo","bira"],["sorella","so-*rêl*-la","xwişk"],
    ["figlio","*fî*-lyo","kur"],["figlia","*fî*-lya","keç"],["amico","a-*mî*-ko","heval"],["amica","a-*mî*-ka","heval"]
  ]},
  { id:"body", icon:"🧍", name:"Laş", words:[
    ["testa","*tês*-ta","ser"],["occhio","*ok*-kyo","çav"],["bocca","*bok*-ka","dev"],["mano","*ma*-no","dest"],
    ["stomaco","*sto*-ma-ko","zik"],["schiena","*skyê*-na","pişt"],["gamba","*gam*-ba","ling"],["piede","*pyê*-dê","pê"]
  ]},
  { id:"food", icon:"🍽️", name:"Xwarin", words:[
    ["pane","*pa*-nê","nan"],["acqua","*a*-kwa","av"],["caffè","kaf-*fê*","qehwe"],["latte","*lat*-tê","şîr"],
    ["formaggio","for-*mac*-co","penîr"],["pomodoro","po-mo-*do*-ro","temate"],["carne","*kar*-nê","goşt"],
    ["pollo","*pol*-lo","mirîşk"],["riso","*rî*-zo","birinc"],["frutta","*frût*-ta","fêkî"]
  ]},
  { id:"places", icon:"🏙️", name:"Cih", words:[
    ["casa","*ka*-za","mal"],["strada","*stra*-da","rê"],["negozio","nê-*go*-tsyo","dikan"],["mercato","mêr-*ka*-to","bazar"],
    ["ospedale","os-pî-*da*-lê","nexweşxane"],["farmacia","far-ma-*çî*-a","dermanxane"],["stazione","sta-*tsyo*-nê","rawestgeh"],
    ["scuola","*skwo*-la","mekteb"],["lavoro","la-*vo*-ro","kar"],["pizzeria","pît-tsê-*rî*-a","cihê pîzayê"]
  ]},
  { id:"pizzawords", icon:"🍕", name:"Pîzza: tişt û amûr", words:[
    ["farina","fa-*rî*-na","ard"],["acqua","*a*-kwa","av"],["lievito","*lyê*-vî-to","xamîr"],["sale","*sa*-lê","xwê"],
    ["olio","*o*-lyo","rûn"],["impasto","îm-*pas*-to","hevîr"],["mozzarella","mot-tsa-*rêl*-la","mozzarella"],
    ["pomodoro","po-mo-*do*-ro","temate"],["basilico","ba-*zî*-lî-ko","reyhan"],["forno","*for*-no","firin"],
    ["coltello","kol-*têl*-lo","kêr"],["piatto","*pyat*-to","sênîk"]
  ]}
];
