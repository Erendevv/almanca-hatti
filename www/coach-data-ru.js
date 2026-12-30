/* Konuşma koçu senaryoları — Rusça.
   Her tur: n = karşı tarafın Rusça cümlesi, nt = Türkçesi, t = senin görevin (Türkçe),
   k = mutlaka geçmesi gereken anahtar kelimeler (kök yeterli: "спасиб" = спасибо),
   a = örnek doğru cevap. Kontrol sırasında büyük/küçük harf, ё/е farkı ve rakam/yazı farkı yok sayılır;
   Latin harfle yazarsan da (spasibo) kabul edilir. Sıralama: en kolaydan en zora. */
window.SCN=[
{id:'ru-meet',ic:'👋',t:'Tanışma',lv:'A1',intro:'Moskova’da bir dil kafesinde biri yanına oturuyor.',turns:[
{n:'Привет! Меня зовут Аня. А тебя?',nt:'Merhaba! Benim adım Anya. Seninki?',t:'Adını söyle.',k:['меня зовут|я =Меня зовут… (Benim adım…)'],a:'Привет! Меня зовут Мерт.'},
{n:'Очень приятно! Ты откуда?',nt:'Çok memnun oldum! Nerelisin?',t:'Türkiye’den olduğunu söyle.',k:['турци|стамбул|анкар=из Турции (Türkiye’den)'],a:'Мне тоже приятно. Я из Турции.'},
{n:'Здорово! Ты здесь работаешь или учишься?',nt:'Harika! Burada çalışıyor musun, okuyor musun?',t:'Okuduğunu (öğrenci olduğunu) söyle.',k:['уч|студент=учусь / я студент (okuyorum)'],a:'Я учусь в университете.'},
{n:'А почему ты учишь русский?',nt:'Peki neden Rusça öğreniyorsun?',t:'Rusçanın güzel olduğunu söyle.',k:['красив|нрав|интерес=красивый / нравится'],a:'Мне нравится русский язык. Он очень красивый.'},
{n:'Спасибо! Давай встретимся ещё раз?',nt:'Teşekkürler! Bir daha buluşalım mı?',t:'Evet, memnuniyetle de.',k:['да|конечно|давай=да / конечно (evet)'],a:'Да, конечно! С удовольствием.'}],
end:'Отлично! До встречи!',endTr:'Harika! Görüşmek üzere!'},

{id:'ru-cafe',ic:'☕',t:'Kafede sipariş',lv:'A1',intro:'Sankt-Peterburg’da küçük bir kafedesin. Garson geliyor.',turns:[
{n:'Здравствуйте! Что будете заказывать?',nt:'Merhaba! Ne sipariş edeceksiniz?',t:'Bir kahve iste.',k:['кофе=кофе (kahve)'],a:'Здравствуйте! Кофе, пожалуйста.'},
{n:'С молоком или без?',nt:'Sütlü mü, sütsüz mü?',t:'Sütlü olsun de.',k:['молок=с молоком (sütlü)'],a:'С молоком, пожалуйста.'},
{n:'Что-нибудь ещё? У нас вкусные блины.',nt:'Başka bir şey? Bizim lezzetli blinilerimiz var.',t:'Evet de ve blini iste.',k:['да=да (evet)','блин=блины (krep)'],a:'Да, блины, пожалуйста.'},
{n:'Хорошо. Вам с собой или здесь?',nt:'Tamam. Götürmek için mi, burada mı?',t:'Burada yiyeceğini söyle.',k:['здесь|тут=здесь (burada)'],a:'Здесь, пожалуйста.'},
{n:'С вас пятьсот рублей.',nt:'Beş yüz ruble tutuyor.',t:'Kartla ödeyebilir misin diye sor.',k:['карт=картой (kartla)'],a:'Можно картой?'},
{n:'Конечно. Приятного аппетита!',nt:'Tabii. Afiyet olsun!',t:'Teşekkür et.',k:['спасиб=спасибо (teşekkürler)'],a:'Спасибо большое!'}],
end:'Пожалуйста! Хорошего дня!',endTr:'Rica ederim! İyi günler!'},

{id:'ru-shop',ic:'🛒',t:'Markette alışveriş',lv:'A1',intro:'Bir süpermarkette görevliye bir şey soruyorsun.',turns:[
{n:'Добрый день! Вам помочь?',nt:'İyi günler! Yardım edeyim mi?',t:'Ekmeğin nerede olduğunu sor.',k:['где=где (nerede)','хлеб=хлеб (ekmek)'],a:'Да, пожалуйста. Где хлеб?'},
{n:'Хлеб вон там, справа.',nt:'Ekmek şurada, sağda.',t:'Teşekkür et ve sütü sor.',k:['спасиб=спасибо','молок=молоко (süt)'],a:'Спасибо. А где молоко?'},
{n:'Молоко в холодильнике, рядом с сыром.',nt:'Süt buzdolabında, peynirin yanında.',t:'Yumurta olup olmadığını sor.',k:['яйц=яйца (yumurta)'],a:'А яйца у вас есть?'},
{n:'Да, есть. Десяток стоит сто двадцать рублей.',nt:'Evet, var. Onlusu yüz yirmi ruble.',t:'Bir paket alacağını söyle.',k:['возьм|бер|дайте=возьму / дайте (alacağım)'],a:'Хорошо, я возьму один десяток.'},
{n:'Пакет нужен?',nt:'Poşet lazım mı?',t:'Hayır, gerek yok de.',k:['нет|не нужно|не надо=нет (hayır)'],a:'Нет, спасибо, не нужно.'}],
end:'Хорошо. Всего доброго!',endTr:'Tamam. Hoşça kalın!'},

{id:'ru-way',ic:'🗺️',t:'Yol sorma',lv:'A1–A2',intro:'Moskova’da metroyu arıyorsun. Bir yoldan geçene soruyorsun.',turns:[
{n:'Да, слушаю вас.',nt:'Evet, sizi dinliyorum.',t:'Metronun nerede olduğunu sor.',k:['где=где (nerede)','метро=метро'],a:'Извините, где метро?'},
{n:'Идите прямо, потом налево.',nt:'Dümdüz gidin, sonra sola.',t:'Tekrar et: dümdüz sonra sola.',k:['прямо=прямо (düz)','налево|лево=налево (sola)'],a:'Прямо, потом налево. Понятно.'},
{n:'Да, а потом вы увидите большую букву «М».',nt:'Evet, sonra büyük bir “M” harfi göreceksiniz.',t:'Uzak olup olmadığını sor.',k:['далеко=далеко (uzak)'],a:'Это далеко?'},
{n:'Нет, недалеко. Минут пять пешком.',nt:'Hayır, uzak değil. Yürüyerek beş dakika.',t:'Teşekkür et.',k:['спасиб=спасибо'],a:'Спасибо большое!'}],
end:'Не за что! Удачи!',endTr:'Bir şey değil! Bol şans!'},

{id:'ru-hotel',ic:'🏨',t:'Otele giriş',lv:'A2',intro:'Kazan’da bir otelin resepsiyonundasın.',turns:[
{n:'Добрый вечер! Чем могу помочь?',nt:'İyi akşamlar! Nasıl yardımcı olabilirim?',t:'Rezervasyonun olduğunu söyle.',k:['бронь|забронир|заказ=у меня бронь (rezervasyonum var)'],a:'Добрый вечер! У меня бронь.'},
{n:'Ваша фамилия, пожалуйста?',nt:'Soyadınız lütfen?',t:'Soyadını söyle.',k:['фамилия|моя|я =моя фамилия…'],a:'Моя фамилия Йылмаз.'},
{n:'Да, вижу. Ваш паспорт, пожалуйста.',nt:'Evet, görüyorum. Pasaportunuz lütfen.',t:'Buyurun, işte de.',k:['вот|пожалуйста=вот, пожалуйста (buyurun)'],a:'Вот, пожалуйста.'},
{n:'Ваш номер двести пять, на втором этаже.',nt:'Odanız iki yüz beş, ikinci katta.',t:'Kahvaltının saat kaçta olduğunu sor.',k:['завтрак=завтрак (kahvaltı)','когда|во сколько|время=когда / во сколько'],a:'Во сколько завтрак?'},
{n:'Завтрак с семи до десяти.',nt:'Kahvaltı yediden ona kadar.',t:'Wi-Fi olup olmadığını sor.',k:['wifi|вайфай|вай фай|wi fi|интернет=вай-фай / интернет'],a:'А вай-фай есть?'},
{n:'Конечно, пароль на карточке.',nt:'Tabii, şifre kartın üzerinde.',t:'Teşekkür et.',k:['спасиб=спасибо'],a:'Отлично, спасибо!'}],
end:'Приятного отдыха!',endTr:'İyi tatiller!'},

{id:'ru-train',ic:'🚆',t:'Tren bileti almak',lv:'A2',intro:'Moskova’daki bir gar gişesindesin, Sankt-Peterburg’a gitmek istiyorsun.',turns:[
{n:'Здравствуйте, куда едете?',nt:'Merhaba, nereye gidiyorsunuz?',t:'Sankt-Peterburg’a bir bilet istediğini söyle.',k:['билет=билет (bilet)','петербург|питер=в Петербург'],a:'Здравствуйте, один билет в Петербург, пожалуйста.'},
{n:'На какое число?',nt:'Hangi tarih için?',t:'Yarın için olduğunu söyle.',k:['завтра=завтра (yarın)'],a:'На завтра.'},
{n:'Утром или вечером?',nt:'Sabah mı, akşam mı?',t:'Sabah olsun de.',k:['утр=утром (sabah)'],a:'Утром, пожалуйста.'},
{n:'Есть поезд в восемь часов. Билет стоит три тысячи рублей.',nt:'Saat sekizde bir tren var. Bilet üç bin ruble.',t:'Tamam de ve kartla ödeyeceğini söyle.',k:['карт=картой (kartla)'],a:'Хорошо. Я заплачу картой.'},
{n:'Вот ваш билет. Вагон пять, место двенадцать.',nt:'İşte biletiniz. Vagon beş, koltuk on iki.',t:'Hangi perondan kalktığını sor.',k:['платформ|путь=платформа (peron)'],a:'С какой платформы отправляется поезд?'}],
end:'Это будет на табло. Счастливого пути!',endTr:'Ekranda yazacak. İyi yolculuklar!'},

{id:'ru-restaurant',ic:'🍽️',t:'Restoranda akşam yemeği',lv:'A2',intro:'Bir arkadaşınla bir Gürcü restoranındasın.',turns:[
{n:'Добрый вечер! Столик на двоих?',nt:'İyi akşamlar! İki kişilik masa mı?',t:'Evet, iki kişilik de.',k:['да=да (evet)','двоих|два=на двоих (iki kişilik)'],a:'Да, на двоих, пожалуйста.'},
{n:'Вот меню. Что будете пить?',nt:'İşte menü. Ne içeceksiniz?',t:'Su ve çay iste.',k:['вод=воду (su)','чай=чай (çay)'],a:'Воду и чай, пожалуйста.'},
{n:'Готовы сделать заказ?',nt:'Sipariş vermeye hazır mısınız?',t:'Hinkali istediğini söyle.',k:['хинкал=хинкали'],a:'Да, я хочу хинкали.'},
{n:'Сколько штук?',nt:'Kaç tane?',t:'Beş tane de.',k:['пять|5=пять (beş)'],a:'Пять штук, пожалуйста.'},
{n:'Всё было вкусно?',nt:'Her şey lezzetli miydi?',t:'Çok lezzetli olduğunu söyle.',k:['вкусн=очень вкусно (çok lezzetli)'],a:'Да, всё было очень вкусно!'},
{n:'Спасибо! Что-нибудь ещё?',nt:'Teşekkürler! Başka bir şey?',t:'Hesabı iste.',k:['счёт|счет=счёт (hesap)'],a:'Счёт, пожалуйста.'}],
end:'Сейчас принесу. Приходите ещё!',endTr:'Hemen getiriyorum. Yine bekleriz!'},

{id:'ru-pharmacy',ic:'💊',t:'Eczanede',lv:'A2',intro:'Başın ağrıyor. Bir eczaneye girdin.',turns:[
{n:'Здравствуйте! Что вам нужно?',nt:'Merhaba! Neye ihtiyacınız var?',t:'Başının ağrıdığını söyle.',k:['голов=голова (baş)','бол=болит (ağrıyor)'],a:'Здравствуйте, у меня болит голова.'},
{n:'Давно болит?',nt:'Ne zamandır ağrıyor?',t:'Dünden beri ağrıdığını söyle.',k:['вчера=со вчерашнего дня / вчера (dün)'],a:'Со вчерашнего дня. С вчера болит.'},
{n:'Температура есть?',nt:'Ateşiniz var mı?',t:'Hayır de.',k:['нет=нет (hayır)'],a:'Нет, температуры нет.'},
{n:'Вот эти таблетки. Пейте два раза в день после еды.',nt:'İşte bu tabletler. Günde iki kez yemekten sonra için.',t:'Fiyatını sor.',k:['сколько=сколько (ne kadar)'],a:'Сколько они стоят?'},
{n:'Двести пятьдесят рублей.',nt:'İki yüz elli ruble.',t:'Tamam de, teşekkür et.',k:['спасиб=спасибо'],a:'Хорошо, спасибо.'}],
end:'Выздоравливайте!',endTr:'Geçmiş olsun!'},

{id:'ru-clothes',ic:'👕',t:'Giyim mağazasında',lv:'A2',intro:'Bir mağazada beğendiğin bir kazak var.',turns:[
{n:'Здравствуйте! Вам что-нибудь подсказать?',nt:'Merhaba! Yardımcı olayım mı?',t:'Bu kazağın daha büyük bedenini sor.',k:['свитер=свитер (kazak)','больш=больше (daha büyük)'],a:'Да, у вас есть этот свитер размером больше?'},
{n:'Какой у вас размер?',nt:'Bedeniniz ne?',t:'Bedeninin L olduğunu söyle.',k:['l|эль|размер=размер L'],a:'Мой размер L.'},
{n:'Вот, пожалуйста. Хотите примерить?',nt:'Buyurun. Denemek ister misiniz?',t:'Evet de ve kabinin yerini sor.',k:['да=да','примерочн=примерочная (kabin)'],a:'Да. Где примерочная?'},
{n:'Там, слева. Ну как?',nt:'Şurada, solda. Nasıl?',t:'İyi oturduğunu söyle, alacaksın.',k:['возьм|куплю|беру=возьму / куплю (alacağım)'],a:'Хорошо сидит. Я возьму.'},
{n:'Отлично! Оплата картой или наличными?',nt:'Harika! Kartla mı nakit mi?',t:'Nakit ödeyeceğini söyle.',k:['налич=наличными (nakit)'],a:'Наличными.'}],
end:'Спасибо за покупку!',endTr:'Alışverişiniz için teşekkürler!'},

{id:'ru-doctor',ic:'🩺',t:'Doktorda',lv:'A2–B1',intro:'Birkaç gündür hastasın, bir kliniğe gittin.',turns:[
{n:'Добрый день. На что жалуетесь?',nt:'İyi günler. Şikâyetiniz ne?',t:'Öksürüğün ve boğaz ağrın olduğunu söyle.',k:['кашел|кашл=кашель (öksürük)','горл=горло (boğaz)'],a:'Добрый день. У меня кашель и болит горло.'},
{n:'Сколько дней вы болеете?',nt:'Kaç gündür hastasınız?',t:'Üç gündür hasta olduğunu söyle.',k:['три|3=три дня (üç gün)'],a:'Я болею три дня.'},
{n:'Температура была?',nt:'Ateşiniz oldu mu?',t:'Dün ateşin olduğunu söyle.',k:['да|была=да, была','вчера=вчера (dün)'],a:'Да, вчера была температура.'},
{n:'Откройте рот… Да, горло красное. Это простуда.',nt:'Ağzınızı açın… Evet, boğaz kırmızı. Bu soğuk algınlığı.',t:'Ne yapman gerektiğini sor.',k:['что|как=что мне делать?'],a:'Что мне делать?'},
{n:'Пейте много тёплого чая и отдыхайте дома три дня.',nt:'Bol ılık çay için ve üç gün evde dinlenin.',t:'Rapor (больничный) verip veremeyeceğini sor.',k:['больничн|справк=больничный / справка (rapor)'],a:'Можно мне больничный?'}],
end:'Да, конечно. Выздоравливайте!',endTr:'Evet, tabii. Geçmiş olsun!'},

{id:'ru-flat',ic:'🔑',t:'Ev sahibiyle telefon',lv:'B1',intro:'Kiraladığın dairede sıcak su yok. Ev sahibini arıyorsun.',turns:[
{n:'Алло, слушаю.',nt:'Alo, dinliyorum.',t:'Kendini tanıt: kiracısın.',k:['это|меня зовут=это… / меня зовут…','квартир=квартира (daire)'],a:'Здравствуйте, это Эмре из вашей квартиры.'},
{n:'А, здравствуйте, Эмре. Что случилось?',nt:'Ah, merhaba Emre. Ne oldu?',t:'Sıcak su olmadığını söyle.',k:['нет=нет','горяч=горячей воды (sıcak su)'],a:'У нас нет горячей воды.'},
{n:'С какого времени?',nt:'Ne zamandan beri?',t:'Sabahtan beri olduğunu söyle.',k:['утр=с утра (sabahtan beri)'],a:'С утра.'},
{n:'Я позвоню мастеру. Вы будете дома завтра?',nt:'Ustayı arayacağım. Yarın evde olacak musunuz?',t:'Akşam evde olacağını söyle.',k:['вечер=вечером (akşam)','дома=дома (evde)'],a:'Я буду дома вечером.'},
{n:'Хорошо, мастер придёт в шесть.',nt:'Tamam, usta altıda gelecek.',t:'Uygun olduğunu söyle ve teşekkür et.',k:['хорошо|отлично|подходит|ладно=хорошо / подходит','спасиб=спасибо'],a:'Отлично, спасибо большое.'}],
end:'Не за что. Извините за неудобства!',endTr:'Bir şey değil. Rahatsızlık için kusura bakmayın!'},

{id:'ru-neighbour',ic:'🏠',t:'Komşuyla bir sorun',lv:'B1',intro:'Üst kattaki komşun gece geç saatte yüksek sesle müzik dinliyor.',turns:[
{n:'Да? Здравствуйте.',nt:'Evet? Merhaba.',t:'Kibarca alt kattaki komşu olduğunu söyle.',k:['сосед=сосед (komşu)','сниз|ниж=снизу (alt kattan)'],a:'Здравствуйте, извините. Я ваш сосед снизу.'},
{n:'А, очень приятно! Что-то случилось?',nt:'Aa, çok memnun oldum! Bir şey mi oldu?',t:'Müziğin gece çok yüksek olduğunu söyle.',k:['музык=музыка (müzik)','громк=громко (yüksek sesle)','ночь|ночью=ночью (gece)'],a:'Музыка очень громко играет ночью.'},
{n:'Ой, извините! Я не знал, что слышно.',nt:'Eyvah, özür dilerim! Duyulduğunu bilmiyordum.',t:'Sabah erken kalktığını söyle.',k:['рано=рано (erken)','встаю|вставать=встаю (kalkıyorum)'],a:'Ничего страшного, но я рано встаю на работу.'},
{n:'Конечно. До какого времени можно?',nt:'Tabii. Saat kaça kadar olur?',t:'Saat on birden sonra sessiz olmasını rica et.',k:['одиннадцат|11=одиннадцать (on bir)','тих=тихо (sessiz)'],a:'Пожалуйста, после одиннадцати тихо.'},
{n:'Договорились! Ещё раз извините.',nt:'Anlaştık! Tekrar özür dilerim.',t:'Anlayışı için teşekkür et.',k:['спасиб=спасибо','поним=понимание (anlayış)'],a:'Спасибо за понимание!'}],
end:'Спокойной ночи!',endTr:'İyi geceler!'},

{id:'ru-return',ic:'📦',t:'Bozuk ürünü iade etmek',lv:'B1',intro:'Geçen hafta aldığın telefon şarj aleti çalışmıyor. Mağazadasın.',turns:[
{n:'Здравствуйте, чем могу помочь?',nt:'Merhaba, nasıl yardımcı olabilirim?',t:'Geçen hafta bu şarj aletini aldığını söyle.',k:['купил=купил(а) (aldım)','зарядк=зарядку (şarj aleti)','недел=на прошлой неделе'],a:'Здравствуйте, я купил эту зарядку на прошлой неделе.'},
{n:'Что с ней не так?',nt:'Neyi var?',t:'Çalışmadığını söyle.',k:['не работает|сломал=не работает (çalışmıyor)'],a:'Она не работает.'},
{n:'Чек у вас есть?',nt:'Fişiniz var mı?',t:'Evet, işte fiş de.',k:['чек=чек (fiş)'],a:'Да, вот чек.'},
{n:'Хотите обменять или вернуть деньги?',nt:'Değiştirmek mi istersiniz, para iadesi mi?',t:'Para iadesi istediğini söyle.',k:['верн|возврат=вернуть деньги (para iadesi)','деньг=деньги'],a:'Я хочу вернуть деньги.'},
{n:'Хорошо. Деньги вернутся на карту через три дня.',nt:'Tamam. Para üç gün içinde kartınıza geri yatar.',t:'Teşekkür et.',k:['спасиб=спасибо'],a:'Спасибо за помощь.'}],
end:'Пожалуйста! Извините за неудобство.',endTr:'Rica ederim! Rahatsızlık için özür dileriz.'},

{id:'ru-interview',ic:'💼',t:'İş görüşmesi',lv:'B1',intro:'Bir turizm şirketinde rehberlik işi için görüşmedesin.',turns:[
{n:'Расскажите немного о себе.',nt:'Biraz kendinizden bahsedin.',t:'Adını ve turizmde çalıştığını söyle.',k:['меня зовут|я =меня зовут…','туризм=в туризме (turizmde)'],a:'Меня зовут Элиф. Я работаю в туризме три года.'},
{n:'Какие языки вы знаете?',nt:'Hangi dilleri biliyorsunuz?',t:'Türkçe, İngilizce ve biraz Rusça bildiğini söyle.',k:['турецк=турецкий','английск=английский','русск=русский'],a:'Я знаю турецкий, английский и немного русский.'},
{n:'Почему вы хотите работать у нас?',nt:'Neden bizde çalışmak istiyorsunuz?',t:'İnsanlarla çalışmayı sevdiğini söyle.',k:['люб|нрав=люблю / нравится','люд=людьми (insanlarla)'],a:'Я люблю работать с людьми.'},
{n:'Вы можете работать по выходным?',nt:'Hafta sonları çalışabilir misiniz?',t:'Evet, çalışabileceğini söyle.',k:['да|могу=да, могу'],a:'Да, могу.'},
{n:'Хорошо. У вас есть вопросы?',nt:'Güzel. Sorunuz var mı?',t:'Ne zaman cevap vereceklerini sor.',k:['когда=когда (ne zaman)'],a:'Когда вы дадите ответ?'}],
end:'Мы позвоним вам в пятницу. Спасибо!',endTr:'Cuma günü sizi arayacağız. Teşekkürler!'}
];
