import type { ArticleSet } from './types';

export const articles: ArticleSet = {
  'penpal-app': {
    title: "Mektup Arkadaşı Uygulaması: Lettie ile Ücretsiz Yazışma",
    description:
      "Lettie, iPhone ve Android için ücretsiz bir mektup arkadaşı uygulaması. Mektuplar küre üzerinde uçar, mesafeye göre 1-24 saatte ulaşır ve 70'in üzerinde dile çevrilir.",
    keywords: ['mektup arkadaşı uygulaması', 'mektup arkadaşı bul', 'ücretsiz mektup arkadaşı', 'çeviri yapan mektup uygulaması', 'Lettie'],
    subtitle: "Başka ülkelerdeki insanlara, kendi dilinizde mektup yazın.",
    answer:
      "Lettie, iPhone ve Android için ücretsiz bir mektup arkadaşı uygulamasıdır. Her mektup gerçek mesafeyi alır; aynı ülke içinde bir saat kadar, dünyanın öbür ucuna bir güne kadar sürer ve bir dokunuşla 70'in üzerinde dile çevrilir.",
    body: `## Mektup arkadaşı uygulaması nedir

Mektup arkadaşı uygulaması, farklı ülkelerden insanların mektup yazarak tanıştığı ve bu yazışmayı zamanla sürdürdüğü bir uygulamadır. Lettie'de mektuplar gerçek bir küre üzerinde "uçar" ve mesafeye göre gecikir: aynı ülke içinde 1-2 saat, dünyanın öbür ucuna doğru bir güne kadar. Fikir, anlık sohbetin tersine, beklemenin de yazışmanın bir parçası olduğu yavaş ve samimi bir ilişki kurmak.

## Lettie'de neler yapabilirsiniz

| Özellik | Ne işe yarar |
|---|---|
| Mesafeye göre teslimat | Mektup küre üzerinde uçar, iki ülke arasındaki mesafeye göre 1 ile 24 saat arasında ulaşır. |
| Keşfet | Yabancıların gökyüzüne saldığı mektupları toplar, size yakın gelenlere yanıt verirsiniz. |
| Çeviri | Her mektupta bir çeviri düğmesi vardır: 70'in üzerinde dil, günde 3 ücretsiz çeviri (Lettie Plus ile sınırsız), metin olduğu yerde çevrilir. |
| Profiller | Fotoğraf yerine piksel karakterlerle başlarsınız (16 ücretsiz temel karakter). Bir selfie ya da birkaç kelimelik tarifle kendi karakterinizi çizdirebilirsiniz; fotoğraf saklanmaz. |
| Pullar | Mektuplaştığınız ülkeler küreyi renklendirir; bir ülkenin pulu, o ülkeden insanlarla toplam en az 5 mektup (en az 2’si sizden, 2’si onlardan) olunca pasaportunuza girer. |
| Tanışma kartları | Günde birkaç tanışma kartı gösterilir. Kaydırma yok, puanlama yok. |

## Mektup ne kadar sürede ulaşır

| Mesafe | Teslimat süresi |
|---|---|
| Aynı ülke içinde | 1-2 saat |
| Dünyanın diğer ucuna | 24 saate kadar (yakın ülkeler daha kısa sürer) |

## Ücretsiz ve isteğe bağlı olanlar

| Ücretsiz | İsteğe bağlı (gem veya Lettie Plus) |
|---|---|
| Mektup yazma, okuma, yanıtlama | Yanıt beklemeden yazmaya devam etme ve sınırsız çeviri (Lettie Plus) |
| Günde 3 mektup çevirisi, 70'in üzerinde dilde | Pul çekilişleri |
| 16 temel piksel karakter | Kendi karakterinizi çizdirmek (fotoğraf veya tarif ile) |
| Keşfet'te her gün yeni mektuplar, reklam izleyerek daha fazlası | Ekstra mektup zarfları |

Lettie küçük bir topluluktur, bu yüzden bir yanıtı beklemek zaman alabilir — bu da fikrin bir parçasıdır.

## Diğer mektup arkadaşı uygulamalarından farkı

Slowly gibi uygulamalar da mesafeye göre teslimat yapar. Lettie'yi ayıran, yabancıların gönderdiği mektupları Keşfet'te toplayabilmeniz, uygulama içinde 70'in üzerinde dile çeviri yapılması (günde 3 ücretsiz) ve bir fotoğraf ya da birkaç kelimelik tarifle çizilen piksel karakterler.`,
    faqs: [
      {
        q: 'Lettie ücretsiz bir mektup arkadaşı uygulaması mı?',
        a: "Evet. Mektup yazmak, okumak, yanıtlamak, günde 3 mektup çevirisi ve 16 temel karakter iPhone ve Android'de ücretsizdir. İsteğe bağlı gemler pul çekilişleri, ülke pulları ve kendi karakterinizi çizdirmek gibi ekstralar ekler; Lettie Plus ile çeviri sınırsız olur ve yanıt beklemeden yazmaya devam edebilirsiniz.",
      },
      {
        q: 'Lettie mektup arkadaşı uygulamasını nereden indirebilirim?',
        a: "Lettie, iPhone için Apple App Store'da ve Android için Google Play'de bulunur. \"Lettie\" diye arayabilir ya da bu sayfadaki mağaza bağlantılarını kullanabilirsiniz.",
      },
      {
        q: "Lettie'de bir mektup ne kadar sürede ulaşır?",
        a: 'İki ülke arasındaki mesafeye bağlıdır: aynı ülke içinde 1-2 saat, dünyanın diğer ucuna doğru 24 saate kadar sürebilir.',
      },
      {
        q: "Lettie'yi kullanmak için İngilizce bilmem gerekir mi?",
        a: "Hayır. Her mektupta 70'in üzerinde dili kapsayan bir çeviri düğmesi vardır (günde 3 ücretsiz çeviri, Lettie Plus ile sınırsız) ve metin bir dokunuşla olduğu yerde çevrilir, bir dokunuşla orijinale döner, böylece kendi dilinizde yazabilirsiniz.",
      },
      {
        q: 'İletişim bilgilerimi ne zaman paylaşmalıyım?',
        a: "Lettie'de bunun için sabit bir kural yoktur. Mektuplar mesafe kadar sürdüğünden, birbirinizi tanımak için zamanınız olur ve kararı siz verirsiniz.",
      },
    ],
  },
  'best-penpal-apps-2026': {
    title: "2026'nın En İyi Mektup Arkadaşı Uygulamaları",
    description:
      "Hedefinize göre sıralanmış en iyi mektup arkadaşı uygulamaları: Lettie, Slowly, InterPals, HelloTalk, Tandem, Ablo ve Penpal World'ün ücretsiz sürümleri karşılaştırıldı.",
    keywords: ['en iyi mektup arkadaşı uygulamaları', 'mektup arkadaşı uygulamaları 2026', 'Slowly alternatifi', 'Lettie', 'mektup arkadaşı bul'],
    subtitle: 'Hangi uygulamanın size uygun olduğu, ne aradığınıza bağlı.',
    answer:
      "\"En iyi mektup arkadaşı uygulaması\" tek bir cevabı yoktur. Yavaş mektuplar ve mektupların size gelmesi için Lettie, ortak bir dili paylaşan uzun bir arkadaşlık için Slowly, dil öğrenimi için HelloTalk veya Tandem öne çıkar.",
    body: `Mektup arkadaşı yazışmasıyla konuşma pratiği yapmak isteyen kişiye aynı öneri uymaz. Aşağıdaki liste hedefe göre sıralanmıştır ve her uygulamanın **ücretsiz sürümünün ne verdiğine** bakılarak değerlendirilmiştir. Lettie bizim uygulamamızdır.

## Özet

| Hedef | İlk seçim | İkinci seçim |
|---|---|---|
| Yavaş mektuplar, zaman isteyen yazışmalar | Lettie | Slowly |
| Mektuplar size gelir, arama yok | Lettie | — |
| Dil farkı önemli değilse | Lettie | Ablo |
| Yazım düzeltmeleri, dil öğrenimi | HelloTalk | Tandem |
| Konuşma, görüntülü sohbet | Tandem | HelloTalk |
| Belirli bir ülkeden biriyle eşleşmek | InterPals | Penpal World |
| Hafif, isimsize yakın sohbet | Ablo | — |

## 1. Lettie — mektuplar küre üzerinde uçar

İki şehir arasındaki mesafe kadar sürer (1-24 saat). Keşfet bölümünde yabancıların gönderdiği mektupları toplar, yanıtlarsınız ve yazışma başlar; mektubun içindeki çeviri düğmesi 70'in üzerinde dili kapsar. Fotoğraf yerine piksel karakterler, kaydırma yerine günde birkaç tanışma kartı vardır. **Ücretsiz sürüm**: Keşfet'te her gün yeni zarflar, sınırsız çeviri, on altı karakter; daha fazla zarf için reklam izlenebilir.

Kimin için: mektup ritmini seven, dil farkına bakmaksızın mektup arkadaşı isteyen ve bir dizin aramak yerine tek bir mektuptan başlamayı tercih edenler için.

## 2. Slowly — orijinal yavaş mektup uygulaması

2017'den beri bu türün tanımlayıcısı. Mesafeye göre teslimat, pul koleksiyonu, avatarlar. Bilinçli olarak bir ilişki arama katmanı yoktur. **Ücretsiz sürüm**: mektup ve pulların çoğu; çeviri ayrı bir adımdır.

Kimin için: ortak bir dili olan veya çeviri aracıyla gidip gelmeyi önemsemeyen, hobi paylaşan biriyle uzun bir yazışma arayanlar için.

## 3. InterPals — en büyük mektup arkadaşı topluluğu

Web öncelikli, 2000'lerden beri var. Belirli bir ülke veya şehirden birini bulmanın en hızlı yolu. Dezavantajları: ilk mesajda WhatsApp isteği, spam hesaplar. **Ücretsiz sürüm**: hemen hemen her şey.

## 4. HelloTalk — anadili konuşanlardan düzeltmelerle sohbet

Cümle bazlı düzeltmeler, çeviri, sesli mesajlar. Buradaki en verimli öğrenme aracı. Mektup ritmi yoktur; ücretsiz sürüm tek hedef dille sınırlıdır.

## 5. Tandem — sesli ve görüntülü değişim

Hedef konuşmaksa bu uygulama güçlüdür. Başvurular inceleniyor, bu yüzden ciddi öğrenci oranı yüksek. Bazı özellikler ücretlidir.

## 6. Ablo — otomatik çevirili sohbet

Her mesaj otomatik çevrilir. Çok sayıda ülkeden insanla hafif sohbet için iyidir; derinlik beklemeyin.

## 7. Penpal World — basit mektup arkadaşı eşleştirmesi

Uzun süredir var olan, profil tabanlı bir eşleştirme. Reklamlara ve eski bir arayüze katlanabiliyorsanız ücretsiz sürüm yeterlidir.

## Nasıl seçmeli

- Önce **mektup mu, sohbet mi** olduğuna karar verin; ikisinin ritmi farklıdır.
- Diller farklıysa **çevirinin nerede yapıldığına** bakın: uygulama içinde (Lettie, HelloTalk, Ablo) ya da elle gidip gelerek.
- **Mektup arkadaşı aramak mı istediğinize, yoksa mektupların size gelmesini mi istediğinize** karar verin. Mektuplar size gelsin → Lettie; arama → Slowly, InterPals.

Hangi uygulamayı seçerseniz seçin, yanıt alan bir ilk mektup, bir biyografiye değil karşı tarafın yazdığına verilen bir tepkidir.

*Eylül 2026 itibarıyla kamuya açık bilgiler. Ücretsiz sürümler zamanla değişebilir.*`,
    faqs: [
      {
        q: '2026 için en iyi mektup arkadaşı uygulaması hangisi?',
        a: "Tek bir cevabı yok. Yavaş mektuplar ve mektupların size gelmesi için Lettie, ortak dili paylaşan uzun bir arkadaşlık için Slowly, dil öğrenimi için HelloTalk veya Tandem öne çıkıyor.",
      },
      {
        q: 'Mektup arkadaşı uygulamaları ücretsiz mi?',
        a: "Bu listedeki yedi uygulamanın hepsinde ücretsiz bir sürüm var, ama kapsadıkları farklı: Lettie'de mektup yazma, okuma, yanıtlama ve çeviri ücretsiz; Slowly'de çeviri ayrı bir adım; HelloTalk'ta ücretsiz sürüm bir hedef dille sınırlı.",
      },
      {
        q: 'Lettie ile Slowly arasındaki fark nedir?',
        a: "İkisi de mesafeye göre mektup teslim eder. Lettie, yabancıların gönderdiği mektupları Keşfet'te toplamayı, uygulama içinde ücretsiz 70'in üzerinde dile çeviriyi ve bir fotoğraf veya tarifle çizilen piksel karakterleri ekler.",
      },
      {
        q: 'Dil öğrenmek için hangi uygulama daha iyi?',
        a: 'Yazım düzeltmeleri ve dil öğrenimi için HelloTalk, konuşma ve görüntülü sohbet pratiği için Tandem öne çıkıyor.',
      },
    ],
  },
  'slowly-alternatives-2026': {
    title: "Slowly'ye 6 Alternatif: 2026 Karşılaştırması",
    description:
      "Slowly'den ayrılma sebebinize göre altı alternatif: dil engeli için Lettie ve HelloTalk, mektup arkadaşı bulmanın iş gibi gelmesi için Lettie, kalabalık için InterPals, konuşma için Tandem.",
    keywords: ["Slowly alternatifi", 'Slowly benzeri uygulamalar', 'mektup arkadaşı uygulaması', 'Lettie', 'InterPals'],
    subtitle: 'Ayrılma sebebinize göre altı farklı yön.',
    answer:
      "İnsanlar Slowly'den genelde üç sebepten ayrılır: dil engeli, mektup arkadaşı bulmanın iş gibi gelmesi ya da yanıtların kesilmesi. Dil engeli ve mektupların size gelmesi için Lettie, kalabalık için InterPals, konuşma pratiği için Tandem öne çıkıyor.",
    body: `İnsanlar Slowly'den üç sebepten birinden ayrılır: **dil engeli**, **mektup arkadaşı bulmanın iş gibi gelmesi** veya **yanıtların kesilmesi**. Farklı sebepler, farklı cevaplar gerektirir. Aşağıda sebebe göre sıralanmış altı uygulama var. Lettie bizim uygulamamız — ona göre okuyun.

## Genel bakış

| Uygulama | Tek satır | Çeviri | Mektup gecikmesi | Amaç |
|---|---|---|---|---|
| **Lettie** | Mektuplar küre üzerinde uçar; yabancıların mektuplarını toplarsınız | Uygulama içinde, 70+ dil, ücretsiz | Mesafeye göre 1-24 saat | Mektup arkadaşlığı (toplama · tanışma kartları) |
| **Slowly** | Orijinal yavaş mektup uygulaması | Harici / ücretli | Mesafeye göre | Mektup arkadaşlığı |
| **InterPals** | En büyük mektup arkadaşı topluluğu (web öncelikli) | Yok | Anında | Mektup arkadaşlığı · dil |
| **HelloTalk** | Anadili konuşanlardan düzeltmelerle sohbet | Dahili | Anında | Dil değişimi |
| **Tandem** | Sesli ve görüntülü dil değişimi | Dahili | Anında | Dil değişimi |
| **Penpal World** | Eski tarz mektup arkadaşı eşleştirmesi | Yok | Anında | Mektup arkadaşlığı |
| **Ablo** | Otomatik çevirili sohbet | Dahili | Anında | Hafif sohbet |

## 1. Dil bir engelse → Lettie, HelloTalk, Ablo

Slowly hakkındaki en yaygın şikayet çeviri: mektubu dışarı kopyalayıp çeviriciye yapıştırmak, her mektup için tekrarlamak.

- Lettie çeviri düğmesini mektubun içine koyar: 70'in üzerinde dil, metin olduğu yerde çevrilir, ücretsiz. Yavaş, mesafeye dayalı teslimat Slowly ile aynı fikirdir.
- HelloTalk bir sohbet uygulaması ama cümle bazlı düzeltmeler ve çeviri, öğrenme hedefleniyorsa burayı en verimli araç yapar. Mektup ritmi yoktur.
- Ablo her mesajı otomatik çevirir. Çok sayıda ülkeden insanla rahatça sohbet etmek için iyidir; derinlik beklemeyin.

## 2. Mektup arkadaşı bulmak iş gibi geliyorsa → Lettie

Slowly, arama ve ilgi alanı eşleştirmesiyle mektup arkadaşı bulur. Lettie, bir yabancının gökyüzüne saldığı bir mektubu toplayıp yanıtlamakla başlar, buna ek olarak günde birkaç tanışma kartı sunar. Fotoğraf yok, kaydırma yok. Fotoğrafın her şeyden önce geldiği uygulamalarda rahatsız olanlar için.

## 3. En büyük kalabalığı istiyorsanız → InterPals, Penpal World

- InterPals, 2000'lerden beri en büyük mektup arkadaşı topluluğudur. Belirli bir ülke veya şehirden birini bu akşam bulmanız gerekiyorsa en hızlı yoldur. Alışılagelmiş dezavantajlar: web öncelikli arayüz, ilk mesajda WhatsApp isteği, spam hesaplar.
- Penpal World, uzun süredir var olan basit, profil tabanlı bir eşleştirmedir. Reklamlara ve eski bir tasarıma katlanabiliyorsanız yeterlidir.

## 4. Konuşma pratiği amacınızsa → Tandem

Tandem, sesli ve görüntülü aramalarda en güçlüdür. Mektuplardan tam ters bir uçtur, ama Slowly'yi kullanma sebebiniz "dil değişimi" idiyse bu daha uygun olabilir.

## 5. Yanıtlar kesildiği için ayrılıyorsanız

Bir not, çünkü bu bir sonraki uygulamaya da taşınır: yanıtların kesilmesinin en büyük sebebi ilk mektubun **sadece tanıtımdan ibaret olup soru içermemesi**dir. Hangi uygulamayı kullanırsanız kullanın, ilk mektubu kolayca cevaplanabilecek bir soruyla bitirin. Lettie'nin Keşfet'i bunu biraz yumuşatır: yanıt vermeden önce karşı tarafın ne yazdığını okursunuz, yani cevaplanacak bir şey zaten vardır.

## Özet

- Çeviri önceliğinizse → Lettie (mektup) veya HelloTalk (sohbet)
- Arama yapmak yerine mektupların size gelmesini istiyorsanız → Lettie
- Sayı önemliyse → InterPals
- Konuşma pratiği → Tandem
- Yavaş mektupları seviyor ve bir dili paylaşıyorsanız → Slowly'de kalın

*Eylül 2026 itibarıyla kamuya açık bilgilere dayanır.*`,
    faqs: [
      {
        q: "Slowly'ye en iyi alternatif hangisi?",
        a: "Ayrılma sebebinize bağlı. Dil engeli ve mektupların size gelmesi için Lettie, en büyük topluluk için InterPals, konuşma pratiği için Tandem öne çıkıyor.",
      },
      {
        q: "Lettie Slowly'den farklı mı?",
        a: "İkisi de mesafeye göre mektup teslim eder. Lettie, yabancıların gönderdiği mektupları Keşfet'te toplamayı, uygulama içinde ücretsiz 70'in üzerinde dile çeviriyi ve fotoğraf yerine piksel karakterleri ekler.",
      },
      {
        q: 'Çeviri olmadan mektup arkadaşı bulabilir miyim?',
        a: 'InterPals ve Penpal World çeviri sunmaz, bu yüzden ortak bir dile veya harici bir çeviriciye güvenirsiniz. Lettie ve HelloTalk çeviriyi uygulama içine dahil eder.',
      },
      {
        q: 'Mektup arkadaşı yazışmam neden bir süre sonra bitiyor?',
        a: 'En yaygın sebep, mektupların soru içermeyen bir tanıtımdan ibaret olması. Her mektubu kolayca cevaplanabilecek bir soruyla bitirmek yazışmayı canlı tutar.',
      },
    ],
  },
  'getting-started': {
    title: 'Mektup Arkadaşlığına Nasıl Başlanır? Adım Adım Rehber',
    description:
      'Lettie ile mektup arkadaşlığına başlamanın yolu: profil oluşturma, ilk mektubu yazma, mektup arkadaşı bulma ipuçları ve ilk haftanız için adım adım bir plan.',
    keywords: ['mektup arkadaşlığına başlama', 'ilk mektup', 'mektup arkadaşı profili', 'mektup arkadaşı bulma', 'Lettie rehberi'],
    subtitle: 'Profilinizden ilk haftanıza, baştan sona bir başlangıç rehberi.',
    answer:
      'Mektup arkadaşlığına başlamak için önce samimi bir profil oluşturun, sonra 150-300 kelimelik, 2-3 soru içeren bir ilk mektup yazın. Lettie\'de mektuplar mesafe kadar sürdüğü için, iletişim bilgilerinizi paylaşmadan önce birbirinizi tanımaya zaman kalır.',
    body: `## Profilinizi oluşturun

İyi bir profilin unsurları:

- **Gerçek bir tanıtım**: kendinizi süslemeden, olduğunuz gibi gösterin.
- **Somut ilgi alanları**: belirsiz ifadeler yerine gerçek hobilerinizi ve ilgi alanlarınızı paylaşın.
- **Dil hedefleri**: hangi dili öğrenmek veya pratik yapmak istediğinizi açıkça belirtin.
- **Sıcak bir ton**: samimi ve yaklaşılabilir yazın.

Profiliniz, olası mektup arkadaşlarınızın sizinle ilgili edindiği ilk izlenimdir. İyi yazılmış bir profil sizi benzer düşünen insanlarla buluşturur ve yazışmayı doğru ayakla başlatır.

## İlk mektubunuzu yazın

### İlk mektup yapısı

- **Selamlama**: sıcak bir "merhaba" ile başlayın.
- **Tanıtım**: kısa bir kendini tanıtma (3-4 cümle).
- **Ortak nokta**: profillerinde fark ettiğiniz bir ortak ilgiyi belirtin.
- **Sorular**: 2-3 düşünceli soru sorun.
- **Kapanış**: yanıtlarını merakla beklediğinizi belirtin.

İlk mektubunuzu kısa ama anlamlı tutun; ilgi göstermeye yetecek ama karşı tarafı boğmayacak bir uzunluk için 150-300 kelime iyi bir hedeftir.

## Mektup arkadaşı bulma ipuçları

| Yapın | Yapmayın |
|---|---|
| Ortak ilgi alanları arayın | Genel, kalıp mesajlar göndermeyin |
| Profilleri dikkatle okuyun | Kişisel konulara aceleyle girmeyin |
| Sabırlı ve açık fikirli olun | Bir denemeden sonra vazgeçmeyin |
| Gerçek bir merakla başlayın | Sadece konuma göre yargılamayın |

## Lettie ile güvenle başlamak

- **Zamanınızı alın**: mektuplar mesafe kadar sürdüğü için, iletişim bilgilerini paylaşmadan önce birbirinizi tanırsınız. Ne zaman paylaşacağınıza dair sabit bir kural yoktur, karar size aittir.
- **Fotoğrafsız başlangıç**: görünüşten çok kişiliğe ve değerlere odaklanırsınız; profiller piksel karakterlerle başlar.
- **Bildirme sistemi**: güvenliğiniz için kolay bildirme ve engelleme özellikleri vardır.
- **Gizlilik koruması**: kişisel bilgileriniz siz hazır olana kadar özel kalır.

Lettie güvenliğinizi düşünerek tasarlanmıştır. Bu özelliklerden yararlanarak kendi hızınızda gerçek arkadaşlıklar kurabilirsiniz.

## Lettie'deki ilk haftanız

### 1. gün: profilinizi oluşturun

İlgi alanlarınız, dilleriniz ve samimi bir tanıtımla profilinizi tamamlayın.

### 2-3. gün: keşfedin ve bağlantı kurun

Profilleri inceleyin ve potansiyel mektup arkadaşlarına ilk mektuplarınızı gönderin.

### 4-5. gün: yanıtlayın ve etkileşime geçin

Aldığınız mektupları yanıtlayın, umut verici yazışmaları sürdürün.

### 6-7. gün: ivme kazanın

Düşünceli sorular ve hikayelerle sohbeti canlı tutun.`,
    faqs: [
      {
        q: 'Mektup arkadaşlığına nasıl başlarım?',
        a: 'Önce samimi, somut ilgi alanları içeren bir profil oluşturun. Ardından selamlama, kısa bir tanıtım, ortak bir nokta ve 2-3 soru içeren 150-300 kelimelik bir ilk mektup yazın.',
      },
      {
        q: 'İlk mektup ne kadar uzun olmalı?',
        a: 'İlgi göstermeye yetecek ama karşı tarafı boğmayacak bir uzunluk için 150-300 kelime iyi bir hedeftir.',
      },
      {
        q: 'Lettie fotoğrafsız mı başlar?',
        a: 'Evet. Profiller piksel karakterlerle başlar; 16 temel karakter ücretsizdir ve bir selfie veya birkaç kelimelik tarifle kendi karakterinizi de çizdirebilirsiniz.',
      },
      {
        q: 'İletişim bilgilerimi ne zaman paylaşmalıyım?',
        a: "Lettie'de bunun için sabit bir kural yoktur. Mektuplar mesafe kadar sürdüğünden birbirinizi tanımaya zamanınız olur ve kararı siz verirsiniz.",
      },
      {
        q: 'Mektup arkadaşı bulurken nelerden kaçınmalıyım?',
        a: 'Genel, kalıp mesajlar göndermekten, kişisel konulara aceleyle girmekten ve sadece konuma göre yargılamaktan kaçının. Sabırlı olun ve gerçek bir merakla yaklaşın.',
      },
    ],
  },
  'writing-tips': {
    title: 'Mektup Arkadaşına İlk Mektupta Ne Yazılır?',
    description:
      'Mektup arkadaşınıza ilk mektubunuzda ne yazacağınız, ne kadar uzun olması gerektiği ve yazışmayı üçüncü mektuptan sonra da ayakta tutan soru alışkanlığı.',
    keywords: ['mektup arkadaşına ne yazılır', 'ilk mektup örnekleri', 'mektup arkadaşı yazışması', 'mektup yazma ipuçları', 'Lettie'],
    subtitle: 'Nasıl açılır, ne kadar yazılır ve mektupların geri gelmesini sağlayan alışkanlık.',
    answer:
      'İlk bir mektup arkadaşı mektubunda üç şey olmalı: günlük hayatınızdan somut bir ayrıntı, karşı taraf hakkında fark ettiğiniz bir şey ve açık bir soru. Mektubu 150-300 kelimede tutun. Bir yazışmanın bitmesinin en yaygın sebebi kötü yazım değil, okuyucuya cevaplayacak hiçbir şey bırakmayan bir mektuptur.',
    body: `## Üç parçalı yapı

Yanıt alan neredeyse her mektup, kabaca şu sırayla aynı üç şeyi yapar. Bu bir formülden çok, mektubun bir duyuru değil bir sohbet olmasını sağlamanın bir yolu.

| Parça | Ne işe yarar | Örnek açılış |
|---|---|---|
| Somut bir ayrıntı | Okuyucuya hayal edebileceği ve tepki verebileceği bir şey verir | "Burada bütün hafta yağmur yağdı, ben de pencere kenarında okuyorum." |
| Karşı tarafa bir yanıt | Profilini veya son mektubunu okuduğunuzu, şablon olmadığını kanıtlar | "Rahatlamak için yemek yaptığınızı yazmıştınız — bu hafta ne pişirdiniz?" |
| Açık bir soru | Sohbeti geri verir, karşı tarafa başlayacak bir yer sağlar | "Yaşadığınız yerde sıradan bir salı günü nasıl geçer?" |

Sıra değişebilir. Üçüncü kısım atlanamaz. Sorusuz bir mektup, karşı tarafı yanıt yazmak için bir sebep bulmaya zorlar ve çoğu kişi bunu yapmaz.

## Somut olmak, ilginç olmaktan önemlidir

Yeni yazanlar genellikle hayatlarının anlatılmaya yetecek kadar ilginç olmadığından çekinir. Bu neredeyse hiçbir zaman gerçek sorun değildir. Gerçek sorun, özetlerin yanıtlanamaması, somut ayrıntıların ise yanıtlanabilmesidir.

| Özet (yanıtlaması zor) | Somut (yanıtlaması kolay) |
|---|---|
| "Müzik severim." | "Üç haftadır gitarda bir şarkıyı yeniden öğreniyorum ve hâlâ köprü bölümünü çalamıyorum." |
| "Buradaki yemekler güzel." | "İstasyonumun yanında tek bir yemek satan bir tezgah var, saat 11'de kuyruk oluşuyor." |
| "İş yoğundu." | "Bütün hafta geç saatlere kadar çalıştım, bu yüzden tekrar bir öğrenci gibi akşam 10'da yemek yemeye başladım." |
| "İngilizce öğrenmek istiyorum." | "Filmleri anlıyorum ama biri yüz yüze bana soru sorduğunda donup kalıyorum." |

Sağ sütun sol sütundan daha ilginç değildir; daha **yanıtlanabilir**dir. Her cümle okuyucuya söyleyecek açık bir şey verir.

## İlk mektubun yapmaması gerekenler

- **800 kelime yazmak.** Uzun bir ilk mektup baskı gibi hissettirir ve keşfedilecek bir şey bırakmaz. Uzun mektupları beşinci yazışma için saklayın, o zaman memnuniyetle karşılanır.
- **Kendinizden hiçbir şey paylaşmadan soru listesi sormak.** Beş soru ve hiç kişisel ayrıntı olmadan bir form gibi okunur. İki soru ve bir hikaye bir insan gibi okunur.
- **İngilizceniz için özür dilemek.** Uluslararası yazışmalarda en yaygın açılış cümlesidir ve savunmacı bir ton kurar. Karşı taraf sizi notlandırmıyor.
- **Kimliğinizi belli eden bilgileri erken paylaşmak.** Tam adresiniz, iş yeriniz ve belgeleriniz ilk mektup konusu değildir.

## Dil bariyerini aşarak yazmak

Ortak bir ilk diliniz yoksa, bazı alışkanlıklar büyük fark yaratır. Kısa cümleler çeviriden uzun cümlelerden daha sağlam çıkar. Deyimler genellikle çıkmaz — çoğu dilde anlamsızlaşır, ama "bu hafta her gün yağmur yağdı" gibi düz ifadeler öyle değildir.

Somut isimler soyut olanlardan daha uzağa gider. Belirli bir yemeği, sokağı veya nesneyi tarif etmek, bir duyguyu tarif etmekten daha çok okuyucuya ulaşır.

Lettie'de her mektup 70'in üzerinde dile çevrilir, böylece düşündüğünüz dilde yazıp karşı tarafın düşündüğü dilde okunabilirsiniz. Bu dil bilgisi cezasını kaldırır ama deyim sorununu kaldırmaz — sade yazmak en çok yardımcı olan şeydir.

## Üçüncü mektuptan sonra sürdürmek

Çoğu yazışma, tanıtımlar bittikten ve henüz bir ritim oturmadan, üçüncü ile beşinci mektup arasında biter. Üç alışkanlık bir yazışmayı o noktadan geçirir.

| Alışkanlık | Neden işe yarar |
|---|---|
| Önce son soruyu yanıtlamak | Önceki mektubun okunduğunu gösterir, sizin için boş sayfa sorununu ortadan kaldırır |
| Sürekli bir konu tutmak | Bir kitap, bir tarif, bir mevsim, bir proje — devam eden bir konu sıfırdan başlamanızı önler |
| İlhamdan değil, bir ritimden yanıtlamak | Birkaç günde bir gelen tahmin edilebilir bir yanıt, ayda bir gelen mükemmel bir yanıttan daha iyidir, çünkü karşı taraf buna güvenebilir |

Beşinci mektuba ulaşan bir yazışma genellikle aylarca sürer. İşin çoğu başlangıçtadır.`,
    faqs: [
      {
        q: 'Mektup arkadaşıma ilk mektubumda ne yazmalıyım?',
        a: 'Üç şey yazın: günlük hayatınızdan somut bir ayrıntı, profilinde fark ettiğiniz bir şey ve kendisine açık bir soru. İlk mektubu 150-300 kelimede tutun.',
      },
      {
        q: 'Bir mektup arkadaşı mektubu ne kadar uzun olmalı?',
        a: 'İlk mektup için en iyisi 150-300 kelimedir. Yazışma yerleştiğinde 300-600 kelime rahat bir aralıktır. Uzunluktan önemlisi, mektubun karşı tarafın cevaplayabileceği bir şeyle bitmesidir.',
      },
      {
        q: 'Mektup arkadaşımla yazışmam iki üç mektup sonra neden bitiyor?',
        a: 'Genellikle mektupların somut ayrıntılar yerine özetler alışverişi yapmasından. "Müzik severim" yanıtlanamaz; "üç haftadır gitarda bir şarkıyı yeniden öğreniyorum ve hâlâ köprü bölümünü çalamıyorum" yanıtlanabilir. Her mektubu gerçek bir soruyla bitirin.',
      },
      {
        q: 'Yeni bir mektup arkadaşına ne yazmaktan kaçınmalıyım?',
        a: 'İlk mektuplarda tam adresinizden, iş yerinizden, maddi bilgilerden ve kimlik belgelerinden bahsetmekten kaçının. Ayrıca kendinizden hiçbir kişisel ayrıntı vermeden soru listesi sormaktan da kaçının, bu bir form gibi okunur.',
      },
      {
        q: 'Mektup arkadaşıma yazmak için kusursuz bir dil bilgisi gerekir mi?',
        a: "Hayır. Mektup arkadaşlığı, kusurlu dil bilgisinin bir cezası olmayan nadir yazı türlerinden biridir, çünkü genellikle her iki taraf da ana dilinin dışında yazar. Lettie'de ayrıca her mektup 70'in üzerinde dile çevrilir, bu yüzden anlam dil bilgisi hatalarından etkilenmez.",
      },
    ],
  },
};
