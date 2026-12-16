/* Konuşma koçu senaryoları.
   Her tur: n = karşı tarafın Almanca cümlesi, nt = Türkçesi, t = senin görevin (Türkçe),
   k = mutlaka geçmesi gereken anahtar kelimeler ("alternatif1|alternatif2=Türkçe açıklama"),
   a = örnek doğru cevap. Kontrol sırasında büyük/küçük harf, ä/ae ve rakam/yazı farkı yok sayılır. */
window.SCN=[
{id:'cafe',ic:'☕',t:'Kafede sipariş',lv:'A1–A2',intro:'Berlin’de küçük bir kafedesin. Garson masana geliyor.',turns:[
{n:'Guten Morgen! Was darf ich Ihnen bringen?',nt:'Günaydın! Size ne getirebilirim?',t:'Bir cappuccino iste.',k:['cappuccino=einen Cappuccino'],a:'Ich hätte gern einen Cappuccino, bitte.'},
{n:'Gern. Mit normaler Milch oder mit Hafermilch?',nt:'Tabii. Normal sütle mi, yulaf sütüyle mi?',t:'Yulaf sütüyle olsun de.',k:['hafermilch=mit Hafermilch (yulaf sütüyle)'],a:'Mit Hafermilch, bitte.'},
{n:'Möchten Sie auch etwas essen?',nt:'Bir şey de yemek ister misiniz?',t:'Evet de ve bir kruvasan iste.',k:['ja=ja (evet)','croissant|gipfel=ein Croissant (kruvasan)'],a:'Ja, ein Croissant, bitte.'},
{n:'Zum Hieressen oder zum Mitnehmen?',nt:'Burada mı yiyeceksiniz, götürecek misiniz?',t:'Burada yiyeceğini söyle.',k:['hier=hier (burada)'],a:'Zum Hieressen, bitte.'},
{n:'Alles klar. Darf es sonst noch etwas sein?',nt:'Tamam. Başka bir şey ister misiniz?',t:'Hayır, bu kadar de ve teşekkür et.',k:['nein=nein (hayır)','dank=danke (teşekkürler)'],a:'Nein, das ist alles. Danke!'},
{n:'Das macht dann sieben Euro zwanzig.',nt:'Toplam yedi euro yirmi ediyor.',t:'Kartla ödeyip ödeyemeyeceğini sor.',k:['karte=mit Karte (kartla)','zahl=zahlen (ödemek)'],a:'Kann ich mit Karte zahlen?'},
{n:'Ja, natürlich. Halten Sie die Karte einfach hier dran.',nt:'Evet, tabii. Kartı buraya yaklaştırmanız yeterli.',t:'Wi-Fi şifresini sor.',k:['wlan|wifi|wi fi=das WLAN (Wi-Fi)','passwort|kennwort=das Passwort (şifre)'],a:'Wie ist das WLAN-Passwort?'},
{n:'Das steht unten auf dem Kassenbon.',nt:'Fişin altında yazıyor.',t:'Tuvaletin nerede olduğunu sor.',k:['toilette|wc|klo=die Toilette (tuvalet)','wo=wo (nerede)'],a:'Wo ist die Toilette, bitte?'},
{n:'Hinten links, neben der Treppe.',nt:'Arkada solda, merdivenin yanında.',t:'Teşekkür et ve iyi günler dile.',k:['dank=danke (teşekkürler)','tag=einen schönen Tag (iyi günler)'],a:'Vielen Dank! Einen schönen Tag noch!'}],
end:'Danke, Ihnen auch! Bis bald!',endTr:'Teşekkürler, size de! Görüşmek üzere!'},

{id:'baeckerei',ic:'🥨',t:'Fırında alışveriş',lv:'A1–A2',intro:'Sabah erkenden mahalledeki fırındasın. Sıra sana geldi.',turns:[
{n:'Guten Morgen! Wer ist dran?',nt:'Günaydın! Sıra kimde?',t:'Sıranın sende olduğunu söyle.',k:['ich=ich (ben)'],a:'Ich bin dran.'},
{n:'Was hätten Sie gern?',nt:'Ne almak istersiniz?',t:'Dört tane küçük ekmek (Brötchen) iste.',k:['vier=vier (dört)','brotchen|semmel=Brötchen (küçük ekmek)'],a:'Ich hätte gern vier Brötchen.'},
{n:'Normale oder mit Körnern?',nt:'Normal mi, tahıllı mı?',t:'İkisi normal, ikisi tahıllı olsun.',k:['zwei=zwei (iki)','korner=mit Körnern (tahıllı)'],a:'Zwei normale und zwei mit Körnern, bitte.'},
{n:'Sehr gern. Noch etwas?',nt:'Memnuniyetle. Başka?',t:'Bir somun çavdar ekmeği iste.',k:['roggen=Roggenbrot (çavdar ekmeği)'],a:'Und ein Roggenbrot, bitte.'},
{n:'Soll ich das Brot schneiden?',nt:'Ekmeği keseyim mi?',t:'Evet, lütfen dilimle de.',k:['ja=ja (evet)'],a:'Ja, bitte schneiden.'},
{n:'Gern. Darf es noch ein Stück Kuchen sein?',nt:'Tabii. Bir dilim pasta da ister misiniz?',t:'Hangi pastaların olduğunu sor.',k:['welch|was fur=welche (hangi)','kuchen=Kuchen (pasta)'],a:'Welche Kuchen haben Sie heute?'},
{n:'Wir haben Apfelkuchen und Käsekuchen.',nt:'Elmalı turta ve cheesecake var.',t:'Bir dilim elmalı turta iste.',k:['apfel=Apfelkuchen (elmalı turta)','stuck=ein Stück (bir dilim)'],a:'Dann nehme ich ein Stück Apfelkuchen.'},
{n:'Das macht zusammen acht Euro fünfzig.',nt:'Hepsi sekiz euro elli ediyor.',t:'Nakit ödeyeceğini söyle ve üstü kalsın de.',k:['bar=bar (nakit)','stimmt so=stimmt so (üstü kalsın)'],a:'Ich zahle bar. Hier sind neun Euro, stimmt so.'}],
end:'Oh, vielen Dank! Schönes Wochenende!',endTr:'Ah, çok teşekkürler! İyi hafta sonları!'},

{id:'bahnhof',ic:'🚆',t:'Garda bilet almak',lv:'A2',intro:'Münih Hauptbahnhof’tasın. Danışma gişesinde bilet alacaksın.',turns:[
{n:'Guten Tag, wie kann ich Ihnen helfen?',nt:'İyi günler, size nasıl yardımcı olabilirim?',t:'Nürnberg’e bir bilet istediğini söyle.',k:['nurnberg=nach Nürnberg','fahrkarte|ticket|karte=eine Fahrkarte (bilet)'],a:'Ich brauche eine Fahrkarte nach Nürnberg.'},
{n:'Für wann möchten Sie fahren?',nt:'Ne zaman gitmek istiyorsunuz?',t:'Bugün öğleden sonra de.',k:['heute=heute (bugün)','nachmittag=nachmittags (öğleden sonra)'],a:'Heute Nachmittag, bitte.'},
{n:'Einfach oder hin und zurück?',nt:'Tek yön mü, gidiş dönüş mü?',t:'Gidiş dönüş istediğini söyle.',k:['hin und zuruck|zuruck=hin und zurück (gidiş dönüş)'],a:'Hin und zurück, bitte.'},
{n:'Es gibt einen ICE um 14:28. Passt das?',nt:'14.28’de bir ICE var. Uyar mı?',t:'Evet de ve ne kadar sürdüğünü sor.',k:['ja=ja','wie lange|dauer=wie lange (ne kadar sürer)'],a:'Ja, das passt. Wie lange dauert die Fahrt?'},
{n:'Etwa eine Stunde und zehn Minuten.',nt:'Yaklaşık bir saat on dakika.',t:'Aktarma yapman gerekip gerekmediğini sor.',k:['umsteig=umsteigen (aktarma yapmak)'],a:'Muss ich umsteigen?'},
{n:'Nein, der Zug fährt direkt. Möchten Sie einen Sitzplatz reservieren?',nt:'Hayır, tren direkt gidiyor. Koltuk ayırtmak ister misiniz?',t:'Evet, cam kenarı bir yer iste.',k:['fenster=am Fenster (cam kenarı)'],a:'Ja, gern. Einen Platz am Fenster, bitte.'},
{n:'Haben Sie eine BahnCard?',nt:'BahnCard’ınız var mı?',t:'Hayır, yok de.',k:['nein|kein=nein / keine (hayır, yok)'],a:'Nein, ich habe keine BahnCard.'},
{n:'Dann kostet das 89 Euro.',nt:'O zaman 89 euro tutuyor.',t:'Trenin hangi perondan kalktığını sor.',k:['gleis=das Gleis (peron)','welch|wo=welches / wo (hangi / nerede)'],a:'Von welchem Gleis fährt der Zug ab?'},
{n:'Von Gleis 18. Gute Reise!',nt:'18. perondan. İyi yolculuklar!',t:'Teşekkür et.',k:['dank=danke'],a:'Vielen Dank, auf Wiedersehen!'}],
end:'Auf Wiedersehen!',endTr:'Hoşça kalın!'},

{id:'hotel',ic:'🏨',t:'Otele giriş',lv:'A2',intro:'Hamburg’da bir otelin resepsiyonundasın. Bu akşam giriş yapacaksın.',turns:[
{n:'Guten Abend und herzlich willkommen! Haben Sie reserviert?',nt:'İyi akşamlar, hoş geldiniz! Rezervasyonunuz var mı?',t:'Evet de ve rezervasyonun kendi adına olduğunu söyle.',k:['ja=ja','reserv|namen=Reservierung / auf den Namen (rezervasyon / adına)'],a:'Ja, ich habe auf den Namen Yılmaz reserviert.'},
{n:'Einen Moment… Ja, ein Doppelzimmer für drei Nächte, richtig?',nt:'Bir saniye… Evet, üç gecelik çift kişilik oda, doğru mu?',t:'Doğru de.',k:['richtig|genau|stimmt|ja=richtig (doğru)'],a:'Ja, genau.'},
{n:'Darf ich bitte Ihren Ausweis sehen?',nt:'Kimliğinizi görebilir miyim?',t:'Buyurun, işte pasaportum de.',k:['pass|ausweis=mein Pass (pasaportum)','hier|bitte=hier, bitte (buyurun)'],a:'Hier ist mein Pass.'},
{n:'Danke. Das Frühstück ist von sieben bis zehn Uhr.',nt:'Teşekkürler. Kahvaltı yediden ona kadar.',t:'Kahvaltının fiyata dahil olup olmadığını sor.',k:['fruhstuck=das Frühstück (kahvaltı)','inklusive|im preis|dabei=inklusive (dahil)'],a:'Ist das Frühstück im Preis inklusive?'},
{n:'Ja, es ist inklusive.',nt:'Evet, dahil.',t:'Odada Wi-Fi olup olmadığını sor.',k:['wlan|wifi|internet=WLAN (Wi-Fi)','zimmer=im Zimmer (odada)'],a:'Gibt es im Zimmer WLAN?'},
{n:'Natürlich, das Passwort steht auf der Karte.',nt:'Tabii, şifre kartın üstünde yazıyor.',t:'Sessiz bir oda isteyip isteyemeyeceğini sor.',k:['ruhig=ruhig (sessiz)','zimmer=ein Zimmer (oda)'],a:'Könnte ich vielleicht ein ruhiges Zimmer bekommen?'},
{n:'Ich gebe Ihnen ein Zimmer zum Innenhof. Das ist sehr ruhig.',nt:'Size iç avluya bakan bir oda veriyorum. Çok sessizdir.',t:'Çıkış saatinin kaçta olduğunu sor.',k:['auschecken|check out|abreise=auschecken (çıkış yapmak)','wann|uhr=wann / um wie viel Uhr (ne zaman)'],a:'Bis wann muss ich auschecken?'},
{n:'Bis elf Uhr. Hier ist Ihr Schlüssel, Zimmer 305 im dritten Stock.',nt:'On bire kadar. Anahtarınız, üçüncü kattaki 305 numaralı oda.',t:'Asansörün nerede olduğunu sor.',k:['aufzug|fahrstuhl|lift=der Aufzug (asansör)','wo=wo'],a:'Wo ist der Aufzug?'}],
end:'Gleich da rechts. Einen angenehmen Aufenthalt!',endTr:'Hemen sağda. İyi konaklamalar!'},

{id:'arzt',ic:'🩺',t:'Doktorda',lv:'A2–B1',intro:'Birkaç gündür hastasın ve aile hekimine geldin.',turns:[
{n:'Guten Tag, was führt Sie zu mir?',nt:'İyi günler, sizi buraya getiren ne?',t:'Üç gündür başının ağrıdığını söyle.',k:['kopfschmerz|kopf=Kopfschmerzen (baş ağrısı)','drei tag=seit drei Tagen (üç gündür)'],a:'Ich habe seit drei Tagen Kopfschmerzen.'},
{n:'Haben Sie auch Fieber?',nt:'Ateşiniz de var mı?',t:'Evet, dün akşam 38,5 derece ateşin olduğunu söyle.',k:['fieber|grad=Fieber / Grad (ateş / derece)','gestern=gestern (dün)'],a:'Ja, gestern Abend hatte ich 38,5 Grad Fieber.'},
{n:'Haben Sie Husten oder Halsschmerzen?',nt:'Öksürük ya da boğaz ağrınız var mı?',t:'Boğazının ağrıdığını ama öksürüğün olmadığını söyle.',k:['hals=Halsschmerzen (boğaz ağrısı)','kein|nicht=keinen Husten (öksürük yok)'],a:'Ich habe Halsschmerzen, aber keinen Husten.'},
{n:'Nehmen Sie zurzeit Medikamente?',nt:'Şu anda ilaç kullanıyor musunuz?',t:'Sadece ağrı kesici aldığını söyle.',k:['schmerz=Schmerzmittel (ağrı kesici)'],a:'Ich nehme nur ein Schmerzmittel.'},
{n:'Haben Sie Allergien?',nt:'Alerjiniz var mı?',t:'Penisiline alerjin olduğunu söyle.',k:['penicillin|penizillin=Penicillin','allerg=allergisch (alerjik)'],a:'Ja, ich bin allergisch gegen Penicillin.'},
{n:'Gut, dass Sie das sagen. Ich schaue mir mal Ihren Hals an. Sagen Sie bitte Aaah.',nt:'Söylemeniz iyi oldu. Boğazınıza bir bakayım. Aaa deyin lütfen.',t:'Ne kadar süre işe gidemeyeceğini sor.',k:['arbeit=zur Arbeit (işe)','wie lange|wie viele tag=wie lange (ne kadar)'],a:'Wie lange kann ich nicht zur Arbeit gehen?'},
{n:'Ich schreibe Sie bis Freitag krank.',nt:'Size cumaya kadar rapor yazıyorum.',t:'Rapor belgesi alabilir misin diye sor.',k:['bescheinigung|attest|krankschreibung|gelben schein=eine Bescheinigung (rapor belgesi)'],a:'Kann ich bitte eine Bescheinigung für meinen Arbeitgeber bekommen?'},
{n:'Natürlich. Trinken Sie viel und ruhen Sie sich aus.',nt:'Tabii. Bol su için ve dinlenin.',t:'Ne zaman tekrar gelmen gerektiğini sor.',k:['wieder|nochmal=wiederkommen (tekrar gelmek)','wann=wann (ne zaman)'],a:'Wann soll ich wiederkommen?'}],
end:'Wenn es bis Freitag nicht besser wird, kommen Sie bitte wieder. Gute Besserung!',endTr:'Cumaya kadar iyileşmezse lütfen tekrar gelin. Geçmiş olsun!'},

{id:'restaurant',ic:'🍽️',t:'Restoranda akşam yemeği',lv:'A2',intro:'Arkadaşınla bir restorana geldin. Masa ayırtmadınız.',turns:[
{n:'Guten Abend! Haben Sie reserviert?',nt:'İyi akşamlar! Rezervasyonunuz var mı?',t:'Hayır de ve iki kişilik bir masa olup olmadığını sor.',k:['nein=nein','zwei=für zwei (iki kişilik)','tisch=einen Tisch (masa)'],a:'Nein, leider nicht. Haben Sie einen Tisch für zwei Personen?'},
{n:'Ja, am Fenster ist noch etwas frei. Hier ist die Speisekarte.',nt:'Evet, cam kenarında yer var. Buyurun menü.',t:'Ne tavsiye ettiğini sor.',k:['empfehl=empfehlen (tavsiye etmek)'],a:'Was können Sie uns empfehlen?'},
{n:'Heute ist der Schweinebraten sehr gut.',nt:'Bugün domuz rostosu çok güzel.',t:'Domuz eti yemediğini söyle ve vejetaryen yemek olup olmadığını sor.',k:['kein|nicht=kein / nicht (yemem)','schwein=Schweinefleisch (domuz eti)','vegetar|vegan|ohne fleisch=vegetarisch (vejetaryen)'],a:'Ich esse kein Schweinefleisch. Haben Sie etwas Vegetarisches?'},
{n:'Natürlich, wir haben Käsespätzle oder eine Gemüsepfanne.',nt:'Tabii, peynirli spätzle ya da sebze tavası var.',t:'Peynirli spätzle al.',k:['spatzle=Käsespätzle'],a:'Dann nehme ich die Käsespätzle.'},
{n:'Und was möchten Sie trinken?',nt:'Ne içmek istersiniz?',t:'Bir şişe maden suyu ve iki bardak iste.',k:['wasser|mineral=Mineralwasser (maden suyu)','flasche=eine Flasche (bir şişe)'],a:'Eine Flasche Mineralwasser und zwei Gläser, bitte.'},
{n:'Hat es Ihnen geschmeckt?',nt:'Beğendiniz mi?',t:'Çok lezzetli olduğunu söyle.',k:['lecker|sehr gut|geschmeckt|ausgezeichnet=sehr lecker (çok lezzetli)'],a:'Ja, es war sehr lecker!'},
{n:'Das freut mich. Darf ich noch einen Nachtisch bringen?',nt:'Sevindim. Tatlı getireyim mi?',t:'Hayır, teşekkür et ve hesabı iste.',k:['nein=nein','rechnung|zahlen=die Rechnung / zahlen (hesap)'],a:'Nein danke. Wir möchten bitte zahlen.'},
{n:'Zusammen oder getrennt?',nt:'Birlikte mi, ayrı mı?',t:'Ayrı ödeyeceğinizi söyle.',k:['getrennt=getrennt (ayrı)'],a:'Getrennt, bitte.'},
{n:'Das macht für Sie siebzehn Euro dreißig.',nt:'Sizinki on yedi euro otuz.',t:'Yirmi euro ver ve üstünü almayacağını söyle.',k:['zwanzig=zwanzig (yirmi)','stimmt so|behalten|passt so=stimmt so (üstü kalsın)'],a:'Hier sind zwanzig Euro. Stimmt so.'}],
end:'Vielen Dank! Einen schönen Abend noch!',endTr:'Çok teşekkürler! İyi akşamlar!'},

{id:'weg',ic:'🗺️',t:'Yol sormak',lv:'A1–A2',intro:'Köln’de kayboldun. Katedrale gitmek istiyorsun ve yoldan geçen birine soruyorsun.',turns:[
{n:'Ja, bitte?',nt:'Evet, buyurun?',t:'Kibarca özür dileyip katedrale nasıl gideceğini sor.',k:['entschuldig=Entschuldigung (affedersiniz)','dom=zum Dom (katedrale)','wie=wie (nasıl)'],a:'Entschuldigung, wie komme ich zum Dom?'},
{n:'Zum Dom? Das ist nicht weit. Sie gehen hier geradeaus bis zur Ampel.',nt:'Katedrale mi? Uzak değil. Buradan ışıklara kadar dümdüz gidin.',t:'Işıklara kadar düz, sonra? diye sor.',k:['ampel=Ampel (trafik ışığı)','dann|danach=und dann (sonra)'],a:'Bis zur Ampel, und dann?'},
{n:'Dann biegen Sie links ab und gehen über die Brücke.',nt:'Sonra sola dönüp köprünün üstünden geçin.',t:'Sola mı dediğini teyit et.',k:['links=links (sol)'],a:'Links, richtig?'},
{n:'Genau, links. Nach der Brücke sehen Sie den Dom schon.',nt:'Evet, sol. Köprüden sonra katedrali göreceksiniz.',t:'Yürüyerek ne kadar sürdüğünü sor.',k:['fuss|laufen|gehen=zu Fuß (yürüyerek)','wie lange|wie weit|minuten=wie lange (ne kadar)'],a:'Wie lange brauche ich zu Fuß?'},
{n:'Ungefähr zehn Minuten.',nt:'Yaklaşık on dakika.',t:'Yakında bir eczane olup olmadığını da sor.',k:['apotheke=eine Apotheke (eczane)','nahe|nah|hier=in der Nähe (yakında)'],a:'Gibt es hier in der Nähe auch eine Apotheke?'},
{n:'Ja, direkt an der Ecke, gegenüber vom Supermarkt.',nt:'Evet, hemen köşede, süpermarketin karşısında.',t:'Teşekkür et ve çok nazik olduğunu söyle.',k:['dank=danke','nett|freundlich=sehr nett (çok nazik)'],a:'Vielen Dank, das ist sehr nett!'}],
end:'Gern geschehen. Viel Spaß in Köln!',endTr:'Rica ederim. Köln’de iyi eğlenceler!'},

{id:'apotheke',ic:'💊',t:'Eczanede',lv:'A2',intro:'Soğuk algınlığın var ve eczaneye geldin.',turns:[
{n:'Hallo, was kann ich für Sie tun?',nt:'Merhaba, sizin için ne yapabilirim?',t:'Bir şey için ilaç aradığını söyle: nezle.',k:['schnupfen|erkalt=Schnupfen / Erkältung (nezle / soğuk algınlığı)','mittel|medikament|etwas=ein Mittel (ilaç)'],a:'Ich suche ein Mittel gegen Schnupfen.'},
{n:'Haben Sie auch Halsschmerzen?',nt:'Boğaz ağrınız da var mı?',t:'Evet, biraz de.',k:['ja=ja','bisschen|etwas|wenig=ein bisschen (biraz)'],a:'Ja, ein bisschen.'},
{n:'Dann empfehle ich Ihnen dieses Nasenspray und Lutschtabletten.',nt:'O zaman size bu burun spreyini ve emme tabletlerini öneririm.',t:'Bunun için reçete gerekip gerekmediğini sor.',k:['rezept=ein Rezept (reçete)'],a:'Brauche ich dafür ein Rezept?'},
{n:'Nein, das ist rezeptfrei.',nt:'Hayır, reçetesiz.',t:'Günde kaç kez alman gerektiğini sor.',k:['wie oft|wie viel|mal=wie oft (kaç kez)','tag|taglich=am Tag (günde)'],a:'Wie oft am Tag soll ich die Tabletten nehmen?'},
{n:'Bis zu sechs Mal am Tag, alle zwei bis drei Stunden.',nt:'Günde altı kereye kadar, iki üç saatte bir.',t:'Uyku yapıp yapmadığını sor.',k:['mude|schlaf=müde machen (uyku yapmak)'],a:'Machen die Tabletten müde?'},
{n:'Nein, keine Sorge.',nt:'Hayır, merak etmeyin.',t:'İkisini de alacağını söyle.',k:['beide|beides|nehme=beides nehmen (ikisini almak)'],a:'Gut, dann nehme ich beides.'}],
end:'Das macht zwölf Euro vierzig. Gute Besserung!',endTr:'On iki euro kırk ediyor. Geçmiş olsun!'},

{id:'nachbar',ic:'🏠',t:'Yeni komşuyla tanışma',lv:'A1–A2',intro:'Yeni taşındın. Merdivende komşunla karşılaşıyorsun.',turns:[
{n:'Hallo! Sind Sie neu hier?',nt:'Merhaba! Buraya yeni mi geldiniz?',t:'Evet de, geçen hafta taşındığını söyle.',k:['ja=ja','letzte woche|vergangene woche=letzte Woche (geçen hafta)','gezogen|eingezogen|umgezogen=eingezogen (taşındım)'],a:'Ja, ich bin letzte Woche eingezogen.'},
{n:'Willkommen! Ich bin Frau Becker aus dem zweiten Stock.',nt:'Hoş geldiniz! Ben ikinci kattan Bayan Becker.',t:'Kendini tanıt ve üçüncü katta oturduğunu söyle.',k:['heisse|bin|name=ich heiße (adım)','dritt=im dritten Stock (üçüncü kat)'],a:'Freut mich! Ich heiße Ayşe und wohne im dritten Stock.'},
{n:'Woher kommen Sie denn?',nt:'Peki nerelisiniz?',t:'Türkiye’den, İzmir’den geldiğini söyle.',k:['turkei=aus der Türkei','izmir=Izmir'],a:'Ich komme aus der Türkei, aus Izmir.'},
{n:'Oh, schön! Und was machen Sie hier in Leipzig?',nt:'Ah, ne güzel! Leipzig’de ne yapıyorsunuz?',t:'Burada bir hastanede çalıştığını söyle.',k:['arbeite=ich arbeite (çalışıyorum)','krankenhaus|klinik=im Krankenhaus (hastanede)'],a:'Ich arbeite hier in einem Krankenhaus.'},
{n:'Interessant! Übrigens: Die Mülltonnen sind im Hof.',nt:'İlginç! Bu arada çöp kutuları avluda.',t:'Çöpün hangi gün alındığını sor.',k:['wann|welch|tag=wann / an welchem Tag (ne zaman)','mull|abgeholt|abholung=der Müll / abgeholt (çöp / toplanıyor)'],a:'An welchem Tag wird der Müll abgeholt?'},
{n:'Immer dienstags. Wenn Sie etwas brauchen, klingeln Sie einfach.',nt:'Her salı. Bir şeye ihtiyacınız olursa zili çalın yeter.',t:'Teşekkür et ve onu bir kahveye davet et.',k:['dank=danke','kaffee=auf einen Kaffee (bir kahveye)'],a:'Danke! Kommen Sie doch mal auf einen Kaffee vorbei.'}],
end:'Sehr gern! Auf gute Nachbarschaft!',endTr:'Memnuniyetle! İyi komşuluğa!'},

{id:'kleidung',ic:'👕',t:'Giyim mağazasında',lv:'A2',intro:'Bir mağazada kendine kış montu bakıyorsun. Satıcı yanına geliyor.',turns:[
{n:'Kann ich Ihnen helfen?',nt:'Yardımcı olabilir miyim?',t:'Sıcak bir mont aradığını söyle.',k:['jacke|mantel=eine Jacke / einen Mantel (mont)','warm=warm (sıcak)','such=suche (arıyorum)'],a:'Ja, ich suche eine warme Jacke.'},
{n:'Welche Größe haben Sie?',nt:'Bedeniniz kaç?',t:'M beden olduğunu söyle.',k:['m|medium|mittel=M'],a:'Ich habe Größe M.'},
{n:'Und welche Farbe hätten Sie gern?',nt:'Hangi rengi istersiniz?',t:'Lacivert ya da siyah olabileceğini söyle.',k:['blau|dunkelblau|marine=dunkelblau (lacivert)','schwarz=schwarz (siyah)'],a:'Dunkelblau oder schwarz.'},
{n:'Wie gefällt Ihnen diese hier?',nt:'Bu nasıl?',t:'Denemek istediğini söyle ve kabinin yerini sor.',k:['anprobier=anprobieren (denemek)','kabine|umkleide=die Umkleidekabine (kabin)'],a:'Die gefällt mir. Kann ich sie anprobieren? Wo ist die Umkleidekabine?'},
{n:'Und? Passt sie?',nt:'Ee? Oldu mu?',t:'Biraz dar olduğunu söyle ve bir beden büyüğünü iste.',k:['eng=zu eng (dar)','grosser|l=eine Nummer größer / L (bir beden büyük)'],a:'Sie ist ein bisschen zu eng. Haben Sie die eine Nummer größer?'},
{n:'Hier ist sie in L.',nt:'Buyurun, L bedeni.',t:'Bu olmuş de ve fiyatını sor.',k:['passt|gut=sie passt (oldu)','kostet|preis|wie viel=was kostet (kaç para)'],a:'Die passt perfekt. Was kostet sie?'},
{n:'Sie ist gerade reduziert, 89 statt 129 Euro.',nt:'Şu an indirimde, 129 yerine 89 euro.',t:'Alacağını söyle.',k:['nehme|kaufe=ich nehme sie (alıyorum)'],a:'Super, dann nehme ich sie.'}],
end:'Sehr gern. Die Kasse ist vorne links.',endTr:'Memnuniyetle. Kasa önde solda.'},

{id:'wohnung',ic:'🔑',t:'Ev sahibiyle telefon',lv:'A2–B1',intro:'İnternette bir daire ilanı gördün ve ev sahibini arıyorsun.',turns:[
{n:'Schneider, guten Tag.',nt:'Schneider, iyi günler.',t:'Kendini tanıt ve ilan için aradığını söyle.',k:['anzeige|inserat|wohnung=wegen der Anzeige / der Wohnung (ilan / daire)','rufe|anruf=ich rufe an (arıyorum)'],a:'Guten Tag, mein Name ist Demir. Ich rufe wegen der Wohnungsanzeige an.'},
{n:'Ah ja, die Zweizimmerwohnung. Was möchten Sie wissen?',nt:'Ah evet, iki odalı daire. Ne öğrenmek istersiniz?',t:'Dairenin hâlâ boş olup olmadığını sor.',k:['noch=noch (hâlâ)','frei=frei (boş)'],a:'Ist die Wohnung noch frei?'},
{n:'Ja, ab dem ersten März.',nt:'Evet, bir Mart’tan itibaren.',t:'Kira ısınma dahil mi diye sor.',k:['warm|heiz|nebenkosten=warm / Heizkosten / Nebenkosten (ısınma / aidat)','miete=die Miete (kira)'],a:'Ist die Miete warm oder kalt?'},
{n:'Kalt 650, dazu kommen 180 Euro Nebenkosten.',nt:'Çıplak 650, üstüne 180 euro yan gider.',t:'Depozitonun ne kadar olduğunu sor.',k:['kaution=die Kaution (depozito)'],a:'Wie hoch ist die Kaution?'},
{n:'Drei Kaltmieten.',nt:'Üç aylık çıplak kira.',t:'Balkon olup olmadığını sor.',k:['balkon=einen Balkon (balkon)'],a:'Hat die Wohnung einen Balkon?'},
{n:'Ja, einen kleinen Balkon zur Südseite.',nt:'Evet, güneye bakan küçük bir balkon.',t:'Evi görmeye gelip gelemeyeceğini sor.',k:['besichtig|anschauen|ansehen|sehen=besichtigen (görmek)'],a:'Könnte ich die Wohnung besichtigen?'},
{n:'Gern. Passt Ihnen Donnerstag um 18 Uhr?',nt:'Tabii. Perşembe saat 18 size uyar mı?',t:'Uyduğunu söyle ve adresi iste.',k:['passt|gut|ja=das passt (uyar)','adresse=die Adresse (adres)'],a:'Ja, das passt gut. Können Sie mir die Adresse geben?'}],
end:'Gartenstraße 12. Ich schicke Ihnen alles per SMS. Bis Donnerstag!',endTr:'Gartenstraße 12. Her şeyi SMS ile gönderiyorum. Perşembe görüşürüz!'},

{id:'interview',ic:'💼',t:'İş görüşmesi',lv:'B1',intro:'Bir lojistik firmasında iş görüşmesindesin.',turns:[
{n:'Guten Tag, schön, dass Sie da sind. Erzählen Sie doch kurz etwas über sich.',nt:'İyi günler, geldiğinize sevindim. Kısaca kendinizden bahsedin.',t:'Adını, yaşını ve mesleğini söyle.',k:['heisse|name|bin=ich heiße (adım)','jahre=Jahre alt (yaşında)'],a:'Ich heiße Mehmet Kaya, bin 29 Jahre alt und von Beruf Logistikkaufmann.'},
{n:'Wie viel Berufserfahrung haben Sie?',nt:'Ne kadar iş deneyiminiz var?',t:'Beş yıl deneyimin olduğunu söyle.',k:['funf=fünf (beş)','jahre=Jahre (yıl)'],a:'Ich habe fünf Jahre Berufserfahrung.'},
{n:'Warum möchten Sie bei uns arbeiten?',nt:'Neden bizde çalışmak istiyorsunuz?',t:'Şirketin uluslararası olmasını ilginç bulduğunu söyle.',k:['international=international (uluslararası)','interessant|spannend|gefallt=interessant (ilginç)'],a:'Ich finde es interessant, dass Ihre Firma international arbeitet.'},
{n:'Was sind Ihre Stärken?',nt:'Güçlü yönleriniz neler?',t:'Güvenilir ve takım çalışmasına yatkın olduğunu söyle.',k:['zuverlassig=zuverlässig (güvenilir)','team=teamfähig / im Team (takım)'],a:'Ich bin zuverlässig und arbeite gern im Team.'},
{n:'Und Ihre Schwächen?',nt:'Ya zayıf yönleriniz?',t:'Bazen fazla sabırsız olduğunu söyle.',k:['ungeduldig|geduld=ungeduldig (sabırsız)'],a:'Manchmal bin ich etwas zu ungeduldig.'},
{n:'Wie sieht es mit Ihren Sprachkenntnissen aus?',nt:'Dil bilginiz nasıl?',t:'Türkçe ana dilin, Almancan B1, İngilizcen iyi de.',k:['turkisch=Türkisch','muttersprache=Muttersprache (ana dil)','englisch=Englisch'],a:'Türkisch ist meine Muttersprache, Deutsch spreche ich auf B1-Niveau und Englisch gut.'},
{n:'Haben Sie noch Fragen an uns?',nt:'Bize sormak istediğiniz bir şey var mı?',t:'İşe ne zaman başlanabileceğini sor.',k:['anfang|beginn|start|anfangen=anfangen / beginnen (başlamak)','wann=wann (ne zaman)'],a:'Ja, wann könnte ich anfangen?'},
{n:'Frühestens am ersten April. Wir melden uns nächste Woche bei Ihnen.',nt:'En erken bir Nisan’da. Size gelecek hafta dönüş yapacağız.',t:'Teşekkür et ve haberini beklediğini söyle.',k:['dank=danke','freue|warte|nachricht|horen=ich freue mich auf Ihre Nachricht (haberinizi bekliyorum)'],a:'Vielen Dank für das Gespräch. Ich freue mich auf Ihre Nachricht.'}],
end:'Wir danken Ihnen auch. Auf Wiedersehen!',endTr:'Biz de teşekkür ederiz. Hoşça kalın!'},

{id:'supermarkt',ic:'🛒',t:'Süpermarkette',lv:'A1–A2',intro:'Süpermarkettesin ve bazı ürünleri bulamıyorsun. Bir çalışana soruyorsun.',turns:[
{n:'Ja? Suchen Sie etwas?',nt:'Evet? Bir şey mi arıyorsunuz?',t:'Pirincin nerede olduğunu sor.',k:['reis=Reis (pirinç)','wo=wo (nerede)'],a:'Ja, wo finde ich Reis?'},
{n:'Der Reis ist in Gang vier, neben den Nudeln.',nt:'Pirinç dört numaralı reyonda, makarnaların yanında.',t:'Laktozsuz süt olup olmadığını sor.',k:['laktosefrei|ohne laktose=laktosefreie Milch (laktozsuz süt)','milch=Milch'],a:'Haben Sie auch laktosefreie Milch?'},
{n:'Ja, im Kühlregal hinten rechts.',nt:'Evet, arkada sağda soğuk rafta.',t:'Helal et satıp satmadıklarını sor.',k:['halal=halal','fleisch=Fleisch (et)'],a:'Verkaufen Sie auch Halal-Fleisch?'},
{n:'Leider nicht. Aber der türkische Markt gegenüber hat welches.',nt:'Maalesef hayır. Ama karşıdaki Türk marketinde var.',t:'Teşekkür et. Sonra kasada bir poşet iste.',k:['tute|beutel|tasche=eine Tüte (poşet)'],a:'Danke! … Ich hätte gern noch eine Tüte, bitte.'},
{n:'Die kostet 20 Cent. Haben Sie eine Payback-Karte?',nt:'20 sent. Payback kartınız var mı?',t:'Hayır de ve fişi istemediğini söyle.',k:['nein|kein=nein (hayır)','bon|beleg|quittung=den Bon (fiş)'],a:'Nein. Den Bon brauche ich nicht, danke.'}],
end:'Alles klar. Schönen Tag noch!',endTr:'Tamamdır. İyi günler!'},

{id:'amt',ic:'🏛️',t:'Belediyede adres kaydı',lv:'B1',intro:'Bürgeramt’tasın ve yeni adresini kaydettireceksin.',turns:[
{n:'Guten Morgen. Was ist Ihr Anliegen?',nt:'Günaydın. Talebiniz nedir?',t:'Adres kaydı yaptırmak istediğini söyle.',k:['anmeld|ummeld=anmelden (kaydolmak)','wohnsitz|adresse|wohnung=meinen Wohnsitz (adresimi)'],a:'Ich möchte meinen neuen Wohnsitz anmelden.'},
{n:'Haben Sie die Wohnungsgeberbestätigung dabei?',nt:'Ev sahibi onay belgeniz yanınızda mı?',t:'Evet, buyurun de.',k:['ja=ja','hier|bitte=hier, bitte (buyurun)'],a:'Ja, hier bitte.'},
{n:'Und Ihren Reisepass, bitte.',nt:'Pasaportunuzu da lütfen.',t:'Pasaportunu verdiğini söyle ve oturma iznini de getirdiğini ekle.',k:['pass=Pass (pasaport)','aufenthalt=Aufenthaltstitel (oturma izni)'],a:'Hier ist mein Pass, und meinen Aufenthaltstitel habe ich auch dabei.'},
{n:'Danke. Ziehen Sie allein ein oder mit Familie?',nt:'Teşekkürler. Yalnız mı taşınıyorsunuz, ailenizle mi?',t:'Eşin ve bir çocuğunla taşındığını söyle.',k:['frau|mann|partner=meiner Frau / meinem Mann (eşim)','kind|sohn|tochter=Kind (çocuk)'],a:'Mit meiner Frau und unserem Kind.'},
{n:'Dann brauche ich auch deren Pässe.',nt:'O zaman onların pasaportlarına da ihtiyacım var.',t:'Bugün yanında olmadığını söyle, tekrar gelip gelemeyeceğini sor.',k:['nicht dabei|vergessen|nicht hier=nicht dabei (yanımda değil)','wieder|nochmal|spater=wiederkommen (tekrar gelmek)'],a:'Die habe ich heute leider nicht dabei. Kann ich später wiederkommen?'},
{n:'Ja, aber Sie brauchen einen neuen Termin. Das geht online.',nt:'Evet, ama yeni bir randevu almanız gerekiyor. İnternetten olur.',t:'Kendi kaydının bugün yapılıp yapılamayacağını sor.',k:['heute=heute (bugün)','mich|meine|ich=mich / meine Anmeldung (kendi kaydım)'],a:'Können Sie mich wenigstens heute schon anmelden?'},
{n:'Ja, das geht. Hier ist Ihre Meldebescheinigung.',nt:'Evet, olur. Buyurun ikamet belgeniz.',t:'Bu belgeye başka nerede ihtiyacın olacağını sor.',k:['brauche|wofur|wo=wofür brauche ich (ne için gerekli)'],a:'Wofür brauche ich die Bescheinigung noch?'}],
end:'Zum Beispiel für die Bank und die Steuer-ID. Schönen Tag!',endTr:'Örneğin banka ve vergi numarası için. İyi günler!'}
];
