/* Konuşma koçu senaryoları — İngilizce.
   Her tur: n = karşı tarafın İngilizce cümlesi, nt = Türkçesi, t = senin görevin (Türkçe),
   k = mutlaka geçmesi gereken anahtar kelimeler ("alternatif1|alternatif2=Türkçe açıklama"),
   a = örnek doğru cevap. Büyük/küçük harf, kısaltmalar (I'm = I am) ve rakam/yazı farkı yok sayılır.
   Sıralama: en kolaydan en zora. */
window.SCN=[
{id:'en-cafe',ic:'☕',t:'Kafede sipariş',lv:'A1',intro:'Londra’da küçük bir kafedesin. Tezgâhtaki barista seni selamlıyor.',turns:[
{n:'Hi there! What can I get you?',nt:'Merhaba! Size ne verebilirim?',t:'Bir latte iste.',k:['latte=a latte'],a:'Can I have a latte, please?'},
{n:'Sure. What size? Small, medium or large?',nt:'Tabii. Hangi boy? Küçük, orta, büyük?',t:'Orta boy olsun de.',k:['medium=medium (orta)'],a:'Medium, please.'},
{n:'Would you like anything to eat with that?',nt:'Yanında bir şey yemek ister misiniz?',t:'Evet de ve bir kurabiye iste.',k:['yes|yeah=yes (evet)','cookie|biscuit=a cookie (kurabiye)'],a:'Yes, a chocolate cookie, please.'},
{n:'Is that to have here or to take away?',nt:'Burada mı, götürmek için mi?',t:'Götüreceğini söyle.',k:['take away|takeaway|to go=to take away (götürmek için)'],a:'To take away, please.'},
{n:'That’s six pounds twenty. Cash or card?',nt:'Altı pound yirmi. Nakit mi, kart mı?',t:'Kartla ödeyeceğini söyle.',k:['card=card (kart)'],a:'By card, please.'},
{n:'Perfect. Here’s your receipt.',nt:'Harika. Fişiniz burada.',t:'Teşekkür et ve iyi günler dile.',k:['thank=thank you (teşekkürler)','day=have a nice day (iyi günler)'],a:'Thank you! Have a nice day!'}],
end:'You too! Enjoy your latte!',endTr:'Size de! Lattenizin tadını çıkarın!'},

{id:'en-meet',ic:'👋',t:'Yeni biriyle tanışma',lv:'A1',intro:'Bir dil kursunun ilk gününde yanına oturan biriyle konuşuyorsun.',turns:[
{n:'Hi! I’m Sarah. What’s your name?',nt:'Merhaba! Ben Sarah. Senin adın ne?',t:'Adını söyle.',k:['my name is|i am|call me=my name is… / I’m…'],a:'Hi Sarah, my name is Emre.'},
{n:'Nice to meet you! Where are you from?',nt:'Tanıştığıma memnun oldum! Nerelisin?',t:'Türkiye’den olduğunu söyle.',k:['from=from (-den)','turkey|turkiye|istanbul|ankara|izmir=Turkey (Türkiye)'],a:'Nice to meet you too. I am from Turkey.'},
{n:'Oh, cool! What do you do?',nt:'Aa, ne güzel! Ne iş yapıyorsun?',t:'Öğrenci ya da bir meslek söyle.',k:['student|engineer|teacher|nurse|doctor|work=a student / I work as…'],a:'I am a student at university.'},
{n:'And why are you learning English?',nt:'Peki neden İngilizce öğreniyorsun?',t:'İş ya da seyahat için öğrendiğini söyle.',k:['work|job|travel|study=for work / for travel'],a:'I am learning English for my job and for travel.'},
{n:'Same here. Do you have any hobbies?',nt:'Ben de. Hobilerin var mı?',t:'Bir hobini söyle.',k:['like|love|enjoy|play=I like… / I enjoy…'],a:'Yes, I like football and reading books.'},
{n:'Great! Shall we sit together next week too?',nt:'Harika! Haftaya da yan yana oturalım mı?',t:'Evet, memnuniyetle de.',k:['yes|sure|of course|definitely=yes / sure'],a:'Yes, sure! See you next week.'}],
end:'Awesome. See you, Emre!',endTr:'Süper. Görüşürüz, Emre!'},

{id:'en-shop',ic:'🛒',t:'Markette alışveriş',lv:'A1–A2',intro:'Bir süpermarkette bir şey bulamıyorsun ve görevliye soruyorsun.',turns:[
{n:'Hello, can I help you?',nt:'Merhaba, yardımcı olabilir miyim?',t:'Sütün nerede olduğunu sor.',k:['where=where (nerede)','milk=milk (süt)'],a:'Yes, please. Where is the milk?'},
{n:'It’s in aisle four, next to the cheese.',nt:'Dördüncü koridorda, peynirin yanında.',t:'Teşekkür et ve ekmeği de sor.',k:['thank=thank you','bread=bread (ekmek)'],a:'Thank you. And where can I find bread?'},
{n:'The bread is at the back of the shop, near the bakery.',nt:'Ekmek mağazanın arkasında, fırının yanında.',t:'Yumurta olup olmadığını sor.',k:['egg=eggs (yumurta)'],a:'Do you have any eggs?'},
{n:'Sorry, we’re out of eggs today. We’ll have more tomorrow.',nt:'Üzgünüm, bugün yumurta kalmadı. Yarın gelecek.',t:'Sorun değil, yarın gelirim de.',k:['tomorrow=tomorrow (yarın)'],a:'No problem, I will come back tomorrow.'},
{n:'Do you need a bag at the checkout?',nt:'Kasada poşet ister misiniz?',t:'Hayır de, kendi çantan var.',k:['no=no (hayır)','bag=my own bag (kendi çantam)'],a:'No, thanks. I have my own bag.'}],
end:'Great, thanks for shopping with us!',endTr:'Harika, bizden alışveriş yaptığınız için teşekkürler!'},

{id:'en-way',ic:'🗺️',t:'Yol sorma',lv:'A1–A2',intro:'Manchester’da kayboldun. Yoldan geçen birine soruyorsun.',turns:[
{n:'Hi, you look a bit lost. Can I help?',nt:'Merhaba, biraz kaybolmuş gibisin. Yardım edebilir miyim?',t:'Tren istasyonunun nerede olduğunu sor.',k:['station=the station (istasyon)'],a:'Yes, please. Where is the train station?'},
{n:'Go straight on and turn left at the traffic lights.',nt:'Dümdüz git ve trafik ışıklarında sola dön.',t:'Tekrar et: ışıklarda sola.',k:['left=left (sol)','light=traffic lights (ışıklar)'],a:'Okay, left at the traffic lights.'},
{n:'Exactly. Then it’s on your right, opposite the bank.',nt:'Aynen. Sonra sağında, bankanın karşısında.',t:'Ne kadar uzak olduğunu sor.',k:['how far|far=how far (ne kadar uzak)'],a:'How far is it from here?'},
{n:'It’s about ten minutes on foot.',nt:'Yürüyerek yaklaşık on dakika.',t:'Otobüs olup olmadığını sor.',k:['bus=a bus (otobüs)'],a:'Is there a bus too?'},
{n:'Yes, the number 12 stops just over there.',nt:'Evet, 12 numara hemen şurada duruyor.',t:'Yürüyeceğini söyle ve teşekkür et.',k:['walk=I’ll walk (yürüyeceğim)','thank=thank you'],a:'I think I will walk. Thank you very much!'}],
end:'No worries. Enjoy your trip!',endTr:'Rica ederim. Yolculuğun keyifli geçsin!'},

{id:'en-restaurant',ic:'🍽️',t:'Restoranda akşam yemeği',lv:'A2',intro:'Bir arkadaşınla akşam yemeğine çıktın. Garson masaya geliyor.',turns:[
{n:'Good evening! Do you have a reservation?',nt:'İyi akşamlar! Rezervasyonunuz var mı?',t:'İki kişilik rezervasyonun olduğunu söyle.',k:['reservation|booking|booked=a reservation','two=for two (iki kişilik)'],a:'Yes, we have a reservation for two.'},
{n:'Lovely. Can I get you something to drink?',nt:'Harika. İçecek bir şey alır mısınız?',t:'Bir şişe su iste.',k:['water=water (su)'],a:'A bottle of still water, please.'},
{n:'Are you ready to order?',nt:'Sipariş vermeye hazır mısınız?',t:'Tavuk ve salata iste.',k:['chicken=chicken (tavuk)','salad=salad (salata)'],a:'Yes, I would like the chicken with a salad.'},
{n:'Do you have any allergies?',nt:'Herhangi bir alerjiniz var mı?',t:'Fıstığa alerjin olduğunu söyle.',k:['allergic|allergy=allergic (alerjik)','nut|peanut=nuts (fıstık)'],a:'Yes, I am allergic to nuts.'},
{n:'No problem, I’ll tell the chef. How was everything?',nt:'Sorun değil, şefe söylerim. Her şey nasıldı?',t:'Çok lezzetliydi de.',k:['delicious|great|lovely|good|tasty=delicious (lezzetli)'],a:'Everything was delicious, thank you.'},
{n:'Glad to hear it! Anything else?',nt:'Bunu duyduğuma sevindim! Başka bir şey?',t:'Hesabı iste.',k:['bill|check=the bill (hesap)'],a:'Could we have the bill, please?'}],
end:'Of course, I’ll bring it right away.',endTr:'Tabii, hemen getiriyorum.'},

{id:'en-hotel',ic:'🏨',t:'Otele giriş',lv:'A2',intro:'Edinburgh’da bir otelin resepsiyonundasın.',turns:[
{n:'Good afternoon, welcome! How can I help?',nt:'İyi günler, hoş geldiniz! Nasıl yardımcı olabilirim?',t:'Rezervasyonun olduğunu söyle ve adını ver.',k:['reservation|booking|booked=a reservation','name=my name is… / under the name…'],a:'Hello, I have a reservation. My name is Ali Demir.'},
{n:'Thank you. Could I see your passport, please?',nt:'Teşekkürler. Pasaportunuzu görebilir miyim?',t:'Buyurun, işte de.',k:['here=here you are (buyurun)'],a:'Of course, here you are.'},
{n:'You’re in room 304, on the third floor. Breakfast is from seven to ten.',nt:'Oda 304, üçüncü kattasınız. Kahvaltı yediden ona kadar.',t:'Wi-Fi şifresini sor.',k:['wifi|wi fi|internet=Wi-Fi','password=password (şifre)'],a:'What is the Wi-Fi password?'},
{n:'It’s on the card in your room. Anything else?',nt:'Odanızdaki kartta yazıyor. Başka bir şey?',t:'Çıkış saatini sor.',k:['check out|checkout=check-out'],a:'What time is check-out?'},
{n:'Check-out is at eleven. Do you need help with your luggage?',nt:'Çıkış saat on birde. Bavullarınız için yardım ister misiniz?',t:'Hayır de, teşekkür et.',k:['no=no (hayır)','thank=thank you'],a:'No, thank you. I can carry it.'}],
end:'Enjoy your stay!',endTr:'Konaklamanızın keyfini çıkarın!'},

{id:'en-train',ic:'🚆',t:'Tren bileti almak',lv:'A2',intro:'Londra’da bir tren istasyonundaki bilet gişesindesin.',turns:[
{n:'Hello, where are you travelling to today?',nt:'Merhaba, bugün nereye seyahat ediyorsunuz?',t:'Oxford’a bilet istediğini söyle.',k:['oxford=to Oxford','ticket=a ticket (bilet)'],a:'Hello, I would like a ticket to Oxford, please.'},
{n:'Single or return?',nt:'Tek yön mü, gidiş-dönüş mü?',t:'Gidiş-dönüş iste.',k:['return=return (gidiş-dönüş)'],a:'A return ticket, please.'},
{n:'When do you want to come back?',nt:'Ne zaman dönmek istiyorsunuz?',t:'Yarın akşam döneceğini söyle.',k:['tomorrow=tomorrow (yarın)','evening=evening (akşam)'],a:'Tomorrow evening.'},
{n:'That’s thirty-two pounds. The next train leaves at 10:15.',nt:'Otuz iki pound. Bir sonraki tren 10.15’te kalkıyor.',t:'Hangi perondan kalktığını sor.',k:['platform=platform (peron)'],a:'Which platform does it leave from?'},
{n:'Platform nine. Do you need a receipt?',nt:'Dokuzuncu peron. Fiş ister misiniz?',t:'Evet, lütfen de.',k:['yes=yes (evet)'],a:'Yes, please.'}],
end:'Here you go. Have a good journey!',endTr:'Buyurun. İyi yolculuklar!'},

{id:'en-pharmacy',ic:'💊',t:'Eczanede',lv:'A2',intro:'Başın ağrıyor ve boğazın acıyor. Eczaneye girdin.',turns:[
{n:'Hello, what can I do for you?',nt:'Merhaba, sizin için ne yapabilirim?',t:'Başının ağrıdığını söyle.',k:['headache=a headache (baş ağrısı)'],a:'Hello, I have a bad headache.'},
{n:'I’m sorry to hear that. Any other symptoms?',nt:'Üzüldüm. Başka belirtiler var mı?',t:'Boğazının da acıdığını söyle.',k:['sore throat|throat=a sore throat (boğaz ağrısı)'],a:'Yes, I also have a sore throat.'},
{n:'Do you have a temperature?',nt:'Ateşiniz var mı?',t:'Hayır, ateşin olmadığını söyle.',k:['no=no (hayır)'],a:'No, I do not have a temperature.'},
{n:'You can take these tablets twice a day, after meals.',nt:'Bu tabletleri günde iki kez, yemekten sonra alabilirsiniz.',t:'Uyku yapıp yapmadığını sor.',k:['sleepy|drowsy|sleep=sleepy (uyku yapar mı)'],a:'Do they make you sleepy?'},
{n:'No, they don’t. If you don’t feel better in three days, see a doctor.',nt:'Hayır. Üç gün içinde iyileşmezseniz doktora gidin.',t:'Tamam de ve ne kadar olduğunu sor.',k:['how much=how much (ne kadar)'],a:'Okay, thank you. How much is it?'}],
end:'It’s four ninety-nine. Get well soon!',endTr:'Dört doksan dokuz. Geçmiş olsun!'},

{id:'en-clothes',ic:'👕',t:'Giyim mağazasında',lv:'A2',intro:'Bir mağazada beğendiğin bir ceket var ama bedenini bulamıyorsun.',turns:[
{n:'Hi, are you looking for anything in particular?',nt:'Merhaba, özel bir şey mi arıyorsunuz?',t:'Bu ceketin daha büyük bedenini sor.',k:['jacket=this jacket (ceket)','bigger|larger|large=a bigger size (daha büyük)'],a:'Yes, do you have this jacket in a bigger size?'},
{n:'Let me check. Here’s a large. Would you like to try it on?',nt:'Bakayım. İşte large. Denemek ister misiniz?',t:'Evet de ve kabinlerin yerini sor.',k:['yes=yes','changing room|fitting room=the changing rooms (kabin)'],a:'Yes, please. Where are the changing rooms?'},
{n:'Just over there. How does it fit?',nt:'Hemen şurada. Nasıl oldu?',t:'Kolların biraz uzun olduğunu söyle.',k:['sleeve=the sleeves (kollar)','long=too long (uzun)'],a:'It is nice, but the sleeves are a bit long.'},
{n:'We also have it in medium, in black.',nt:'Siyah renkte medium da var.',t:'Siyah mediumu denemek istediğini söyle.',k:['black=black (siyah)','medium=medium'],a:'Great, I would like to try the black one in medium.'},
{n:'That’s seventy pounds, but it’s twenty percent off today.',nt:'Yetmiş pound, ama bugün yüzde yirmi indirimli.',t:'Alacağını söyle.',k:['take|buy|get=I’ll take it (alıyorum)'],a:'Perfect, I will take it.'},
{n:'Lovely. Do you want to keep the receipt in case you need to return it?',nt:'Harika. İade etmek isterseniz diye fişi saklamak ister misiniz?',t:'Evet, iade süresini sor.',k:['return=return (iade)','how long|days=how long / how many days'],a:'Yes, please. How long do I have to return it?'}],
end:'You have thirty days. Have a great day!',endTr:'Otuz gününüz var. Harika bir gün geçirin!'},

{id:'en-doctor',ic:'🩺',t:'Doktorda',lv:'A2–B1',intro:'Birkaç gündür hastasın ve aile hekimine gittin.',turns:[
{n:'Good morning. What seems to be the problem?',nt:'Günaydın. Sorun nedir?',t:'Üç gündür öksürdüğünü söyle.',k:['cough=cough (öksürük)','three days|3 days=for three days'],a:'I have had a bad cough for three days.'},
{n:'I see. Do you have any pain anywhere?',nt:'Anlıyorum. Herhangi bir yerde ağrınız var mı?',t:'Göğsünün öksürünce ağrıdığını söyle.',k:['chest=chest (göğüs)','hurt|pain=it hurts (ağrıyor)'],a:'My chest hurts when I cough.'},
{n:'Are you taking any medication at the moment?',nt:'Şu an ilaç kullanıyor musunuz?',t:'Hayır, sadece bitki çayı içtiğini söyle.',k:['no=no','tea=tea (çay)'],a:'No, I am only drinking herbal tea.'},
{n:'Let me listen to your chest. Breathe in deeply… It’s a mild infection.',nt:'Göğsünüzü dinleyeyim. Derin nefes alın… Hafif bir enfeksiyon.',t:'Antibiyotik gerekip gerekmediğini sor.',k:['antibiotic=antibiotics (antibiyotik)'],a:'Do I need antibiotics?'},
{n:'Not yet. Rest, drink lots of fluids and come back if it gets worse.',nt:'Şimdilik hayır. Dinlenin, bol sıvı için, kötüleşirse tekrar gelin.',t:'İşe gidip gidemeyeceğini sor.',k:['work=work (iş)'],a:'Can I go to work tomorrow?'},
{n:'I’d stay at home for two days. I’ll write you a sick note.',nt:'İki gün evde kalmanızı öneririm. Size rapor yazayım.',t:'Teşekkür et.',k:['thank=thank you'],a:'Thank you very much, doctor.'}],
end:'You’re welcome. Get well soon.',endTr:'Rica ederim. Geçmiş olsun.'},

{id:'en-neighbour',ic:'🏠',t:'Komşuyla bir sorun',lv:'B1',intro:'Üst kattaki komşun her gece geç saatte yüksek sesle müzik dinliyor. Kapısını çaldın.',turns:[
{n:'Oh, hi! Can I help you?',nt:'Aa, merhaba! Yardımcı olabilir miyim?',t:'Kibarca alt kattaki komşu olduğunu söyle.',k:['downstairs|below|flat=I live downstairs (alt katta)'],a:'Hi, sorry to bother you. I live in the flat downstairs.'},
{n:'Oh right, nice to meet you! Is everything okay?',nt:'Ha tamam, memnun oldum! Her şey yolunda mı?',t:'Müziğin gece çok yüksek olduğunu söyle.',k:['music=the music (müzik)','loud=loud (yüksek)','night=at night (gece)'],a:'Well, the music is quite loud at night.'},
{n:'Oh no, I had no idea you could hear it. I’m so sorry.',nt:'Eyvah, duyduğunuzu bilmiyordum. Çok özür dilerim.',t:'Sabah erken işe gittiğini söyle.',k:['early=early (erken)','work=work (iş)'],a:'No problem, but I have to get up early for work.'},
{n:'Of course. What time would be okay for you?',nt:'Tabii. Sizin için saat kaç uygun olur?',t:'Saat on birden sonra sessiz olmasını rica et.',k:['eleven|11=eleven o’clock','quiet|down=quiet / turn it down'],a:'Could you keep it quiet after eleven o’clock?'},
{n:'Absolutely, that’s fair. Let me know if it happens again.',nt:'Kesinlikle, bu çok makul. Tekrar olursa haber verin.',t:'Anlayışı için teşekkür et.',k:['thank=thank you','understanding|kind=understanding (anlayış)'],a:'Thank you for understanding. Have a good evening.'}],
end:'You too, and sorry again!',endTr:'Size de, tekrar özür dilerim!'},

{id:'en-flat',ic:'🔑',t:'Ev sahibiyle telefon',lv:'B1',intro:'Kiraladığın evde kombi bozuldu. Ev sahibini arıyorsun.',turns:[
{n:'Hello, this is Mark speaking.',nt:'Alo, ben Mark.',t:'Kendini tanıt: 5 numaralı dairenin kiracısısın.',k:['flat|apartment=flat (daire)','five|5=number five'],a:'Hi Mark, this is Selin from flat number five.'},
{n:'Hi Selin. What can I do for you?',nt:'Merhaba Selin. Senin için ne yapabilirim?',t:'Kombinin çalışmadığını söyle.',k:['boiler|heating=the boiler / the heating (kombi)','working|work|broken=isn’t working / broken'],a:'The boiler is not working. There is no hot water.'},
{n:'Oh no. Since when?',nt:'Eyvah. Ne zamandan beri?',t:'Dün geceden beri olduğunu söyle.',k:['last night|yesterday=since last night (dün geceden beri)'],a:'Since last night.'},
{n:'I’ll call a plumber. Will you be at home tomorrow morning?',nt:'Bir tesisatçı çağıracağım. Yarın sabah evde olacak mısın?',t:'Sabah değil, öğleden sonra evde olduğunu söyle.',k:['afternoon=afternoon (öğleden sonra)'],a:'Not in the morning, but I will be at home in the afternoon.'},
{n:'Okay, I’ll ask him to come around two. Is that alright?',nt:'Tamam, saat iki gibi gelmesini isterim. Olur mu?',t:'Uygun olduğunu söyle ve teşekkür et.',k:['fine|great|perfect|okay|ok|alright=that’s fine','thank=thank you'],a:'That is perfect. Thank you for your help.'}],
end:'No problem. Sorry about the cold night!',endTr:'Sorun değil. Soğuk gece için kusura bakma!'},

{id:'en-return',ic:'📦',t:'Bozuk ürünü iade etmek',lv:'B1',intro:'Geçen hafta aldığın kulaklık bozuldu. Mağazanın müşteri hizmetlerindesin.',turns:[
{n:'Hi, how can I help you today?',nt:'Merhaba, bugün nasıl yardımcı olabilirim?',t:'Geçen hafta bu kulaklığı aldığını söyle.',k:['bought=I bought (aldım)','headphone=headphones (kulaklık)','last week=last week'],a:'Hi, I bought these headphones last week.'},
{n:'Okay. What’s wrong with them?',nt:'Tamam. Ne sorunu var?',t:'Sol tarafın ses vermediğini söyle.',k:['left=the left side (sol)','sound|work=no sound / doesn’t work'],a:'The left side does not work. There is no sound.'},
{n:'Do you have the receipt?',nt:'Fişiniz var mı?',t:'Evet, fişin olduğunu söyle.',k:['receipt=receipt (fiş)'],a:'Yes, here is the receipt.'},
{n:'Thanks. Would you like a replacement or a refund?',nt:'Teşekkürler. Değişim mi istersiniz, para iadesi mi?',t:'Para iadesi istediğini söyle.',k:['refund|money back=a refund (para iadesi)'],a:'I would prefer a refund, please.'},
{n:'No problem. The money will be back on your card in three to five days.',nt:'Sorun değil. Para üç-beş gün içinde kartınıza geri yatar.',t:'Onay e-postası alıp almayacağını sor.',k:['email|e mail=an email','confirm=confirmation (onay)'],a:'Will I get a confirmation email?'}],
end:'Yes, you’ll get it within the hour. Sorry for the trouble!',endTr:'Evet, bir saat içinde gelir. Verdiğimiz zahmet için kusura bakmayın!'},

{id:'en-interview',ic:'💼',t:'İş görüşmesi',lv:'B1–B2',intro:'Uluslararası bir şirkette müşteri destek pozisyonu için online görüşmedesin.',turns:[
{n:'Thanks for joining us. Could you tell me a little about yourself?',nt:'Katıldığınız için teşekkürler. Biraz kendinizden bahseder misiniz?',t:'Adını ve kaç yıllık deneyimin olduğunu söyle.',k:['experience=experience (deneyim)','year=years (yıl)'],a:'Of course. My name is Deniz and I have three years of experience in customer service.'},
{n:'Why are you interested in this position?',nt:'Bu pozisyonla neden ilgileniyorsunuz?',t:'İnsanlara yardım etmeyi sevdiğini ve uluslararası çalışmak istediğini söyle.',k:['help=help (yardım)','international=international (uluslararası)'],a:'I enjoy helping people and I would like to work in an international team.'},
{n:'Tell me about a time you dealt with a difficult customer.',nt:'Zor bir müşteriyle uğraştığınız bir zamanı anlatın.',t:'Sakin kaldığını ve dinlediğini söyle.',k:['calm=calm (sakin)','listen=listened (dinledim)'],a:'Once a customer was very angry, but I stayed calm and listened carefully.'},
{n:'What would you say is your biggest weakness?',nt:'En büyük zayıf yönünüz nedir?',t:'Bazen fazla mükemmeliyetçi olduğunu ama çalıştığını söyle.',k:['perfectionist|detail=perfectionist (mükemmeliyetçi)','working on|improve|learning=I’m working on it'],a:'Sometimes I am a bit of a perfectionist, but I am working on it.'},
{n:'Where do you see yourself in five years?',nt:'Beş yıl sonra kendinizi nerede görüyorsunuz?',t:'Takım lideri olmak istediğini söyle.',k:['team=team (takım)','lead=leader (lider)'],a:'In five years I would like to be a team leader.'},
{n:'Great. Do you have any questions for us?',nt:'Harika. Bize sorunuz var mı?',t:'Bir sonraki adımın ne olduğunu sor.',k:['next=next (sonraki)','step=step (adım)'],a:'Yes, what are the next steps in the process?'}],
end:'We’ll be in touch by Friday. Thank you, Deniz!',endTr:'Cuma gününe kadar size döneceğiz. Teşekkürler Deniz!'}
];
