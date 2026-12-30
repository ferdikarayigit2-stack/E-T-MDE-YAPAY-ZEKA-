export type ToolCategory = 'yapay-zeka' | 'kodlama' | 'gorsel-medya';

export interface ActivityStep {
  stepNumber: number;
  title: string;
  durationMinutes: number;
  teacherGuide: string;
  studentTask: string;
  sampleLabel: string;
  sampleContent: string;
  deliverable: string;
}

export interface ClassroomActivity {
  title: string;
  duration: string;
  level: string;
  subjectArea: string;
  preparation: string;
  learningOutcome: string;
  steps: ActivityStep[];
}

export interface EducationalTool {
  id: string;
  order: string;
  name: string;
  category: ToolCategory;
  categoryLabel: string;
  shortTagline: string;
  overview: string;
  features: {
    title: string;
    description: string;
  }[];
  educationUses: string[];
  teacherBenefits: string[];
  studentBenefits: string[];
  activity: ClassroomActivity;
}

export const CATEGORY_LABELS: Record<'all' | ToolCategory, string> = {
  all: 'Tümü',
  'yapay-zeka': 'Yapay Zeka ve Araştırma',
  'gorsel-medya': 'Görsel, Video ve Diyagram',
  kodlama: 'Kodlama ve Geliştirme',
};

export const EDUCATIONAL_TOOLS: EducationalTool[] = [
  {
    id: 'antigravity',
    order: '01',
    name: 'Antigravity',
    category: 'yapay-zeka',
    categoryLabel: 'Yapay Zeka ve Araştırma',
    shortTagline: 'Yapay zeka ajanlarıyla planlı proje ve uygulama geliştirme ortamı',
    overview:
      'Antigravity, öğrencilerin ve öğretmenlerin doğal dil yönergeleriyle yazılım projelerini planlayabildiği, çok adımlı görevleri ajantik yapay zeka yardımıyla oluşturup test edebildiği yeni nesil bir geliştirme ortamıdır.',
    features: [
      {
        title: 'Görev Planlama ve Uygulama Ajanı',
        description:
          'Büyük bir proje fikrini küçük alt adımlara böler, dosyaları düzenler ve yapılan değişiklikleri anlaşılır bir planla sunar.',
      },
      {
        title: 'Kod, Terminal ve Tarayıcı Bütünlüğü',
        description:
          'Editör, komut satırı ve canlı önizleme ekranını tek bir çalışma alanında birleştirerek öğrenme kopukluğunu azaltır.',
      },
      {
        title: 'Açıklamalı Hata Ayıklama',
        description:
          'Oluşan hataları yalnızca düzeltmekle kalmaz; hatanın neden kaynaklandığını adım adım açıklayarak kavramsal öğrenmeyi destekler.',
      },
      {
        title: 'Hızlı Eğitim Materyali Prototipleme',
        description:
          'Etkileşimli çalışma kâğıtları, küçük simülasyonlar ve sınıf içi quiz arayüzleri dakikalar içinde hazırlanabilir.',
      },
    ],
    educationUses: [
      'Bilişim teknolojileri ve yazılım derslerinde problem analizinden çalışan prototipe geçiş süreçleri',
      'Fen ve matematik dersleri için etkileşimli deney veya formül görselleştirici mini web araçları hazırlama',
      'Proje tabanlı öğrenme (PTÖ) haftalarında grup projelerinin görev dağılımını ve sürüm testlerini yönetme',
      'Öğretmenlerin ders içi hızlı ölçme-değerlendirme ve kavram kartı uygulamaları üretmesi',
    ],
    teacherBenefits: [
      'Sıfırdan saatlerce kod yazmadan derse özel etkileşimli alıştırma sayfaları oluşturur.',
      'Öğrencilerin proje planlama aşamalarını ve kod değişiklik geçmişini şeffaf biçimde inceleme imkânı verir.',
      'Farklı hazırbulunuşluk düzeyindeki öğrenciler için aynı etkinliğin basitleştirilmiş veya ileri sürümlerini hızla üretir.',
    ],
    studentBenefits: [
      'Soyut bir proje fikrini somut adımlara ayırma ve sistemli düşünme becerisi kazandırır.',
      'Sözdizimi hatalarında takılıp motivasyon kaybetmek yerine algoritma ve tasarım mantığına odaklanmayı sağlar.',
      'Gerçek bir yazılım geliştirme ortamının dosya, terminal ve test döngüsünü güvenli biçimde deneyimletir.',
    ],
    activity: {
      title: 'Sınıf İçi Akıllı Kelime ve Kavram Kartı Uygulaması Tasarımı',
      duration: '40 Dakika',
      level: 'Lise ve Üniversite',
      subjectArea: 'Bilişim Teknolojileri / Yabancı Dil / Fen Bilimleri',
      preparation:
        'Öğrenciler 2 kişilik gruplara ayrılır. Her grup derste işlenen bir üniteden 6 temel kavram ve tanım listesi hazırlar.',
      learningOutcome:
        'Öğrenciler bir eğitim problemini net gereksinimlere dönüştürür, ajantik geliştirme ortamında plan onaylar ve çalışan bir etkileşimli kavram kartı aracını test eder.',
      steps: [
        {
          stepNumber: 1,
          title: 'Problemi ve Gereksinimleri Tanımlama',
          durationMinutes: 8,
          teacherGuide:
            'Tahtaya "İyi bir istem hangi bilgileri içerir?" başlığını yazın: hedef kullanıcı, ekran bölümleri ve beklenen davranış. Gruplardan 6 kavramlarını belirlemelerini isteyin.',
          studentTask:
            'Grubunuzla seçtiğiniz ders ünitesindeki 6 kavramı, kısa tanımlarını ve kartların nasıl çevrileceğini deftere 3 maddede yazın.',
          sampleLabel: 'Örnek Gereksinim Taslağı',
          sampleContent:
            'Konu: Hücre Organelleri (6 kavram)\nEkran: Üstte ilerleme sayacı, ortada ön/arka yüzü dönen kart, altta "Biliyorum" ve "Tekrar Et" butonları.\nKural: Sade tasarım, tek ekranda dikkat dağıtmayan görünüm.',
          deliverable: '3 maddelik net uygulama tasarım notu',
        },
        {
          stepNumber: 2,
          title: 'Uygulama Planını Oluşturma',
          durationMinutes: 8,
          teacherGuide:
            'Antigravity çalışma alanını projeksiyondan gösterin. Doğrudan "kod yaz" demek yerine önce plan oluşturmanın neden önemli olduğunu vurgulayın.',
          studentTask:
            'Hazırladığınız gereksinimleri Antigravity görev kutusuna Türkçe ve açık cümlelerle girerek uygulama planını oluşturun.',
          sampleLabel: 'Örnek Başlangıç İstemi',
          sampleContent:
            'Lise biyoloji dersi için 6 hücre organelini öğreten sade bir kavram kartı web sayfası tasarla. Önce dosya yapısını ve adım adım planı Türkçe olarak listele, ardından temel arayüzü oluştur.',
          deliverable: 'Onaylanmış görev ve dosya planı',
        },
        {
          stepNumber: 3,
          title: 'İlk Çalışan Sürümü İnceleme',
          durationMinutes: 10,
          teacherGuide:
            'Grupların arasında dolaşarak oluşturulan önizlemeyi kontrol edin. Öğrencilerin üretilen kodu rastgele kabul etmek yerine okuyup sorgulamalarını sağlayın.',
          studentTask:
            'Önizleme ekranında tüm kartları tek tek tıklayarak test edin. Eksik veya hatalı görünen en az iki ayrıntıyı not alın.',
          sampleLabel: 'Kontrol Listesi',
          sampleContent:
            '1. Tüm 6 kavram ve tanım doğru mu?\n2. "Tekrar Et" butonuna basılan kartlar tekrar gösteriliyor mu?\n3. Mobilde ve geniş ekranda yazılar taşıyor mu?',
          deliverable: 'Test edilen ilk prototip ve 2 iyileştirme notu',
        },
        {
          stepNumber: 4,
          title: 'Hedefli İyileştirme ve Hata Ayıklama',
          durationMinutes: 8,
          teacherGuide:
            'Küçük ve net düzeltme istemlerinin büyük ve belirsiz istemlerden daha sağlıklı sonuç verdiğini bir örnekle gösterin.',
          studentTask:
            'Not aldığınız iyileştirmeyi Antigravity üzerinden uygulayın ve yapılan kod değişikliğini fark (diff) görünümünden inceleyin.',
          sampleLabel: 'Örnek İyileştirme İstemi',
          sampleContent:
            '"Tekrar Et" seçilen kavramları sona ekle ve tüm kartlar bitince kaç kavramın öğrenildiğini gösteren kısa bir özet ekranı ekle.',
          deliverable: 'İyileştirilmiş etkileşimli kavram kartı aracı',
        },
        {
          stepNumber: 5,
          title: 'Akran Deneyimi ve Yansıtma',
          durationMinutes: 6,
          teacherGuide:
            'Komşu grupların bilgisayarlarını değiştirerek birbirlerinin kavram kartlarını 3 dakika denemelerini ve 1 güçlü yön, 1 geliştirme önerisi paylaşmalarını sağlayın.',
          studentTask:
            'Diğer grubun uygulamasını çözün ve kendi tasarım sürecinizde yapay zekânın hangi aşamada en çok yardımcı olduğunu 2 cümleyle paylaşın.',
          sampleLabel: 'Değerlendirme Sorusu',
          sampleContent:
            'İstemi yazarken hangi ayrıntıyı eklediğinizde sonuç en çok iyileşti? Bir sonraki projede planı nasıl daha net kurarsınız?',
          deliverable: 'Akran geri bildirimi ve kısa yansıtma notu',
        },
      ],
    },
  },
  {
    id: 'google-vids',
    order: '02',
    name: 'Google Vids',
    category: 'gorsel-medya',
    categoryLabel: 'Görsel, Video ve Diyagram',
    shortTagline: 'Ders notlarından ve dokümanlardan hızlı eğitim videosu oluşturma aracı',
    overview:
      'Google Vids, Google Workspace içinde çalışan ve Google Dokümanlar veya Slaytlar kaynaklarını kullanarak senaryo, sahne akışı, seslendirme ve görsel düzeni tek yerde toplayan yapay zeka destekli bir video oluşturma aracıdır.',
    features: [
      {
        title: 'Dokümandan Taslak Senaryo Üretimi',
        description:
          'Mevcut ders planı veya özet dokümanını seçerek dakikalar içinde sahnelere ayrılmış video taslağı oluşturur.',
      },
      {
        title: 'Yerleşik Prompter ve Ses Kaydı',
        description:
          'Öğretmen ve öğrencilerin kamera veya mikrofon karşısında metni rahatça okuyarak kendi sesleriyle kayıt almasını kolaylaştırır.',
      },
      {
        title: 'Eş Zamanlı Ekip Çalışması',
        description:
          'Google Dokümanlar mantığıyla birden fazla öğrenci aynı video projesi üzerinde farklı sahneleri düzenleyip yorum bırakabilir.',
      },
      {
        title: 'Eğitim Şablonları ve Zaman Çizelgesi',
        description:
          'Karmaşık kurgu yazılımlarına gerek kalmadan sürükle-bırak sahne geçişleri, metin katmanları ve müzik dengesi sunar.',
      },
    ],
    educationUses: [
      'Ters-yüz öğrenme (Flipped Classroom) modeli için 2–3 dakikalık kısa konu ön izleme videoları hazırlama',
      'Tarih, coğrafya ve edebiyat derslerinde öğrenci proje sunumlarını anlatımlı kısa belgesellere dönüştürme',
      'Laboratuvar güvenlik kuralları veya okul oryantasyon rehberleri için görsel bilgilendirme videoları üretme',
      'Yabancı dil derslerinde diyalog, telaffuz ve hikâye anlatımı görevleri oluşturma',
    ],
    teacherBenefits: [
      'Teknik video kurgu bilgisi gerektirmeden mevcut ders notlarını kısa ve anlaşılır anlatım videolarına çevirir.',
      'Derste yetişmeyen veya sık karıştırılan kavramlar için öğrencilerin evde tekrar izleyebileceği mikro dersler hazırlar.',
      'Google Drive ve Classroom ekosistemiyle doğrudan paylaşım sağlayarak dosya taşıma zahmetini ortadan kaldırır.',
    ],
    studentBenefits: [
      'Sadece yazılı ödev teslim etmek yerine görsel, işitsel ve yapılandırılmış anlatım becerilerini geliştirir.',
      'Prompter desteği sayesinde sunum heyecanını azaltır ve akıcı konuşma pratiği yapmasına yardım eder.',
      'Grup projelerinde senaryo, görsel ve seslendirme rollerini paylaşarak gerçek iş birliği deneyimi kazanır.',
    ],
    activity: {
      title: '90 Saniyede Bir Kavram: Mikro Eğitim Videosu Atölyesi',
      duration: '40 Dakika',
      level: 'Ortaokul ve Lise',
      subjectArea: 'Fen Bilimleri / Sosyal Bilgiler / Türkçe',
      preparation:
        'Her 3 kişilik grup bir konu başlığı seçer (ör. Su Döngüsü, İklim Değişikliği veya Noktalama İşaretleri) ve 5 cümlelik özet metnini hazırlar.',
      learningOutcome:
        'Öğrenciler bir ders kavramını 4 sahnelik net bir senaryoya dönüştürür, görsel-metin uyumunu kurar ve 90 saniyelik bir eğitim videosu üretir.',
      steps: [
        {
          stepNumber: 1,
          title: 'Konu Özeti ve 4 Sahnelik Plan',
          durationMinutes: 8,
          teacherGuide:
            'Etkili bir eğitim videosunun 4 bölümden oluştuğunu tahtada gösterin: 1) Merak sorusu, 2) Temel tanım, 3) Günlük hayat örneği, 4) Kısa özet.',
          studentTask:
            'Seçtiğiniz konuyu bu 4 sahneye bölün. Her sahne için ekranda görünecek en fazla 8 kelimelik başlık ve 2 cümlelik anlatım metni yazın.',
          sampleLabel: '4 Sahnelik Örnek Akış',
          sampleContent:
            'Sahne 1 (15 sn): Yağmur bulutları nasıl oluşur?\nSahne 2 (25 sn): Buharlaşma ve yoğuşma tanımı.\nSahne 3 (30 sn): Mutfaktaki çaydanlık kapağında su damlacıkları örneği.\nSahne 4 (20 sn): 3 adımda su döngüsü özeti.',
          deliverable: '4 sahnelik kısa senaryo kâğıdı',
        },
        {
          stepNumber: 2,
          title: 'Google Vids Taslağını Oluşturma',
          durationMinutes: 8,
          teacherGuide:
            'Google Vids üzerinde yeni proje açıp taslak oluşturma ekranını yansıtın. Oluşan otomatik sahnelerin başlangıç taslağı olduğunu ve mutlaka düzenleneceğini belirtin.',
          studentTask:
            'Senaryo notlarınızı Google Vids taslak yardımcısına girerek 4 sahnelik başlangıç zaman çizelgesini oluşturun.',
          sampleLabel: 'Örnek Video Taslak İstemi',
          sampleContent:
            '7. sınıf fen bilimleri öğrencileri için "Su Döngüsü" konusunda 90 saniyelik, 4 sahneli, sade ve anlaşılır bir eğitim videosu taslağı hazırla.',
          deliverable: 'Oluşturulmuş 4 sahneli video taslağı',
        },
        {
          stepNumber: 3,
          title: 'Görsel Sadeleştirme ve Metin Düzeni',
          durationMinutes: 10,
          teacherGuide:
            'Ekranda uzun paragrafların izleyiciyi yorduğunu hatırlatın. Her sahnede tek ana fikir ve okunaklı yazı boyutu kuralını kontrol edin.',
          studentTask:
            'Sahnelerdeki gereksiz uzun metinleri kısaltın, her sahneye konuyu destekleyen sade bir görsel veya diyagram ekleyin ve süreleri 15–30 saniye aralığında dengeleyin.',
          sampleLabel: 'Sahne Tasarım Kuralı',
          sampleContent:
            'Kural 1: Sahne başına en fazla 1 başlık + 1 kısa anahtar ifade.\nKural 2: Görsel ile sesli anlatım birbirini tekrar etmesin, tamamlasın.',
          deliverable: 'Sadeleştirilmiş 4 görsel sahne',
        },
        {
          stepNumber: 4,
          title: 'Seslendirme ve Prompter Kaydı',
          durationMinutes: 8,
          teacherGuide:
            'Grup içinde bir anlatıcı ve bir zaman takipçisi belirleyin. Prompter özelliğini kullanarak sakin, doğal bir konuşma temposu yakalamalarını destekleyin.',
          studentTask:
            'Kendi sesinizle (veya sessiz ortam yoksa taslak seslendirme ile) her sahnenin anlatımını kaydedin ve sahne geçişlerini kontrol edin.',
          sampleLabel: 'Seslendirme İpucu',
          sampleContent:
            'Her cümle sonunda 1 saniye nefes boşluğu bırakın. Önemli kavramı söylerken ses tonunuzu hafifçe vurgulayın.',
          deliverable: 'Seslendirilmiş 90 saniyelik video',
        },
        {
          stepNumber: 5,
          title: 'Sınıf Gösterimi ve Mini Değerlendirme',
          durationMinutes: 6,
          teacherGuide:
            'İki gönüllü grubun videosunu sınıfta izletin. Diğer öğrencilerden "Bu videodan aklımda kalan 1 bilgi" cümlesini paylaşmalarını isteyin.',
          studentTask:
            'Videonuzu sınıf klasörüne kaydedin ve izlediğiniz başka bir grubun videosuna anlaşılırlık açısından yapıcı bir geri bildirim verin.',
          sampleLabel: 'Değerlendirme Ölçütü',
          sampleContent:
            'Süre uyumu (≤90 sn) · Kavramsal doğruluk · Görsel sadelik · Akıcı seslendirme',
          deliverable: 'Paylaşılan eğitim videosu ve akran değerlendirmesi',
        },
      ],
    },
  },
  {
    id: 'google-ai-studio',
    order: '03',
    name: 'Google AI Studio',
    category: 'yapay-zeka',
    categoryLabel: 'Yapay Zeka ve Araştırma',
    shortTagline: 'Sistem talimatı tasarlama, çok modlu test ve prototip geliştirme stüdyosu',
    overview:
      'Google AI Studio, Gemini modellerini doğrudan tarayıcıda denemeye, sistem talimatları (System Instructions) yazmaya, metin-görsel-ses girdilerini test etmeye ve çalışan web prototipleri üretmeye olanak tanıyan güçlü bir geliştirme alanıdır.',
    features: [
      {
        title: 'Sistem Talimatı (Rol Tanımlama)',
        description:
          'Modele belirli bir pedagojik rol (ör. doğrudan cevap vermeyen, ipucuyla yönlendiren matematik rehberi) atanabilir.',
      },
      {
        title: 'Çok Modlu Girdi Desteği',
        description:
          'Metinlerin yanı sıra ders kitabı fotoğrafı, grafik, ses kaydı veya kısa video yükleyerek analiz yapılabilir.',
      },
      {
        title: 'Sıcaklık (Temperature) ve Parametre Kontrolü',
        description:
          'Yanıtların ne kadar tutarlı veya yaratıcı olacağını ayarlayarak yapay zeka davranışının nasıl değiştiği uygulamalı olarak görülür.',
      },
      {
        title: 'İstemden Koda ve Prototipe Geçiş',
        description:
          'Sınıfta tasarlanan iyi bir istem şablonu tek tıkla Python/JavaScript koduna dönüştürülerek yazılım projelerine taşınabilir.',
      },
    ],
    educationUses: [
      'İstem mühendisliği (Prompt Engineering) ve eleştirel yapay zeka okuryazarlığı dersleri',
      'Sokratik yöntemle soru sorarak öğrenciyi çözüme yönlendiren ders çalışma asistanları tasarlama',
      'Farklı dersler için rubrik (dereceli puanlama anahtarı) ve kazanım odaklı soru havuzu üretme',
      'Veri ve grafik görsellerini yorumlama, yabancı dil yazma taslaklarına biçimlendirici geri bildirim alma',
    ],
    teacherBenefits: [
      'Sistem talimatlarını bir kez tasarlayıp tüm sınıfın aynı güvenli ve pedagojik çerçevede çalışmasını sağlar.',
      'Açık uçlu sınavlar, proje rubrikleri ve farklılaştırılmış okuma metinleri hazırlama süresini büyük ölçüde kısaltır.',
      'Yapay zekânın halüsinasyon sınırlarını ve parametre etkilerini sınıfta canlı deneyle gösterebilir.',
    ],
    studentBenefits: [
      'Hazır cevap kopyalamak yerine doğru soru sorma, bağlam verme ve çıktıyı doğrulama alışkanlığı kazanır.',
      'Kendi çalışma tarzına uygun ipucu tabanlı etüt yardımcıları kurmayı öğrenir.',
      'Metin, görsel ve veri arasındaki ilişkileri çok modlu örneklerle keşfeder.',
    ],
    activity: {
      title: 'Cevabı Söylemeyen Sokratik Ders Rehberi Tasarlama',
      duration: '40 Dakika',
      level: 'Lise ve Üniversite',
      subjectArea: 'Matematik / Fizik / Bilişim Teknolojileri',
      preparation:
        'Öğretmen, öğrencilerin zorlandığı 3 örnek problem hazırlar. Her öğrenci veya ikili grup Google AI Studio ekranını açar.',
      learningOutcome:
        'Öğrenciler Sistem Talimatı yazarak bir yapay zeka modelinin pedagojik davranışını sınırlandırır, sıcaklık parametresinin etkisini ölçer ve çıktıları doğruluk açısından test eder.',
      steps: [
        {
          stepNumber: 1,
          title: 'Ham İstem ile Sistem Talimatı Farkını Görme',
          durationMinutes: 7,
          teacherGuide:
            'Önce hiçbir sistem talimatı olmadan bir matematik sorusu sorun. Modelin doğrudan cevabı verdiğini gösterin ve "Bu durum öğrenmeyi neden zayıflatır?" sorusunu sınıfa yöneltin.',
          studentTask:
            'Seçilen örnek soruyu doğrudan sohbet alanına yazın ve gelen cevabın öğrenme açısından güçlü ve zayıf yönlerini 2 maddede not edin.',
          sampleLabel: 'Örnek Test Sorusu',
          sampleContent:
            'Bir araç 60 km/sa hızla 2,5 saat gittikten sonra hızını 80 km/sa çıkarıp 1,5 saat daha gidiyor. Toplam aldığı yol kaç km olur?',
          deliverable: 'İlk gözlem notu',
        },
        {
          stepNumber: 2,
          title: 'Sokratik Sistem Talimatı Yazma',
          durationMinutes: 10,
          teacherGuide:
            'System Instructions (Sistem Talimatları) kutusunu tanıtın. Kuralların net, ölçülebilir ve sınırlandırıcı olması gerektiğini vurgulayın.',
          studentTask:
            'Sistem Talimatı alanına modelin asla doğrudan son cevabı vermeyeceği, her seferinde tek bir yönlendirici soru soracağı bir rol tanımı yazın.',
          sampleLabel: 'Örnek Sistem Talimatı',
          sampleContent:
            'Sen sabırlı bir lise matematik öğretmenisin. Öğrenci bir problem sorduğunda ASLA doğrudan nihai sonucu söyleme. Önce verilenleri sormasını iste, her adımda en fazla 2 cümlelik tek bir ipucu ver ve öğrenci doğru adımı bulduğunda tebrik ederek sonraki adıma geç.',
          deliverable: 'Kişiselleştirilmiş sistem talimatı',
        },
        {
          stepNumber: 3,
          title: 'Rehberi Gerçek Soruyla Sınama',
          durationMinutes: 10,
          teacherGuide:
            'Öğrencilerden sisteme bilerek yanlış bir ara işlem yazmalarını ve modelin bu hatayı nasıl yakaladığını gözlemlemelerini isteyin.',
          studentTask:
            'Aynı problemi bu kez Sokratik rehberinize sorun. Bir adımda bilerek yanlış çarpma sonucu yazın ve rehberin sizi nazikçe nasıl düzelttiğini gözlemleyin.',
          sampleLabel: 'Test Diyaloğu',
          sampleContent:
            'Öğrenci: İlk bölümde 60 x 2,5 = 120 km buldum.\nBeklenen Tepki: Model doğrudan 150 dememeli; "60 ile 2 çarpımı 120 eder, peki yarım saatte kaç km daha gider?" diye sormalıdır.',
          deliverable: 'Doğrulanmış 4 turluk etkileşim kaydı',
        },
        {
          stepNumber: 4,
          title: 'Sıcaklık (Temperature) Deneyi',
          durationMinutes: 7,
          teacherGuide:
            'Sağ paneldeki Temperature sürgüsünü 0.1 ve 1.2 değerlerinde kıyaslatın. Sayısal derslerde düşük, yaratıcı yazarlıkta orta-yüksek değerin neden tercih edildiğini tartışın.',
          studentTask:
            'Sıcaklık değerini önce 0.2, sonra 1.0 yapıp aynı soruyu tekrar deneyin. İki yanıt arasındaki tutarlılık ve anlatım farkını 2 cümleyle özetleyin.',
          sampleLabel: 'Karşılaştırma Notu',
          sampleContent:
            'Temperature 0.2 -> Daha tutarlı, kurala bağlı ve öngörülebilir ipuçları.\nTemperature 1.0 -> Daha çeşitli ifadeler, bazen kural dışına çıkma riski.',
          deliverable: 'Parametre gözlem karşılaştırması',
        },
        {
          stepNumber: 5,
          title: 'İstem Şablonunu Kaydetme ve Paylaşma',
          durationMinutes: 6,
          teacherGuide:
            'Sınıfta en iyi çalışan sistem talimatlarından ikisini tahtada inceleyin. Hangi kural cümlesinin modeli en iyi yönlendirdiğini birlikte belirleyin.',
          studentTask:
            'Çalışan sistem talimatınıza kısa bir başlık verip kaydedin ve arkadaşınızla paylaşarak başka bir ders sorusuyla son testi yapın.',
          sampleLabel: 'Kapanış Kontrolü',
          sampleContent:
            'Rehber cevabı doğrudan söylemediyse ve yanlış ara adımı doğru ipucuyla düzelttiyse etkinlik başarıyla tamamlanmıştır.',
          deliverable: 'Sınıf içi paylaşıma hazır Sokratik istem şablonu',
        },
      ],
    },
  },
  {
    id: 'python',
    order: '04',
    name: 'Python',
    category: 'kodlama',
    categoryLabel: 'Kodlama ve Geliştirme',
    shortTagline: 'Yapay zeka, veri bilimi ve algoritmik düşüncenin temel programlama dili',
    overview:
      'Python, sade ve okunabilir söz dizimi sayesinde programlamaya yeni başlayan öğrencilerden ileri düzey yapay zeka araştırmacılarına kadar eğitimde en yaygın kullanılan programlama dilidir.',
    features: [
      {
        title: 'Okunabilir ve Yalın Söz Dizimi',
        description:
          'Karmaşık noktalama kuralları yerine girinti yapısı kullanarak öğrencinin algoritma mantığına hızla odaklanmasını sağlar.',
      },
      {
        title: 'Zengin Eğitim ve Yapay Zeka Kütüphaneleri',
        description:
          'Matematik, istatistik, grafik çizimi ve makine öğrenmesi (NumPy, Pandas, Matplotlib, scikit-learn) için hazır araçlar sunar.',
      },
      {
        title: 'Adım Adım Etkileşimli Öğrenme',
        description:
          'Küçük kod parçaları anında çalıştırılıp sonuçları görülebildiği için deneyerek öğrenmeye çok uygundur.',
      },
      {
        title: 'Çok Yönlü Proje Desteği',
        description:
          'Basit not ortalaması hesaplayıcısından veri analizi, otomasyon ve yapay zeka API uygulamalarına kadar tek dille ilerlenir.',
      },
    ],
    educationUses: [
      'Algoritma, değişkenler, koşullar, döngüler ve fonksiyonlar gibi temel programlama konularının öğretimi',
      'Matematik ve fizik derslerinde denklem çözme, olasılık simülasyonu ve grafik çizimi uygulamaları',
      'Biyoloji, coğrafya ve ekonomi verilerinin temizlenmesi ve istatistiksel olarak incelenmesi',
      'Yapay zeka ve veri bilimi kulüplerinde model eğitimi ve otomasyon projeleri geliştirme',
    ],
    teacherBenefits: [
      'Kod örnekleri İngilizce günlük cümlelere yakın olduğu için tahtada anlatması ve öğrenci hatasını görmesi kolaydır.',
      'Öğrenci ödev verilerini otomatik analiz eden veya sınıf içi rastgele grup oluşturan küçük yardımcı araçlar yazabilir.',
      'İlkokul üst sınıflarından üniversiteye kadar aynı dil üzerinden kademeli müfredat kurabilir.',
    ],
    studentBenefits: [
      'Soyut matematiksel kuralları çalışan küçük programlara dönüştürerek kalıcı öğrenme sağlar.',
      'Kendi not, harcama, kitap okuma veya deney verilerini analiz ederek dijital üretim becerisi kazanır.',
      'Üniversite ve iş dünyasında yapay zeka alanında doğrudan geçerli bir temel beceri edinir.',
    ],
    activity: {
      title: 'Sınıf Not ve Başarı Analiz Aracı Kodlama',
      duration: '40 Dakika',
      level: 'Ortaokul Üst / Lise / Üniversite',
      subjectArea: 'Bilişim Teknolojileri / Matematik',
      preparation:
        'Öğrencilerin bilgisayarında Python yüklüdür (veya çevrim içi Python ortamı açıktır). Örnek 6 sınav puanı belirlenir.',
      learningOutcome:
        'Öğrenciler liste, döngü, koşul ve fonksiyon yapılarını kullanarak gerçek bir sınıf verisini analiz eden çalışır bir Python programı yazar.',
      steps: [
        {
          stepNumber: 1,
          title: 'Veriyi Listede Tanımlama',
          durationMinutes: 6,
          teacherGuide:
            'Bir sınıftaki tüm notları tek tek değişkenlere yazmak yerine neden liste kullandığımızı kısa bir örnekle açıklayın.',
          studentTask:
            'notlar.py dosyasını oluşturun ve 6 öğrencinin sınav puanlarını içeren bir Python listesi tanımlayıp ekrana yazdırın.',
          sampleLabel: 'Adım 1 Kodu',
          sampleContent:
            'notlar = [72, 85, 64, 91, 58, 79]\nprint("Sınav notları:", notlar)\nprint("Öğrenci sayısı:", len(notlar))',
          deliverable: 'Liste tanımlayan ve eleman sayısını gösteren kod',
        },
        {
          stepNumber: 2,
          title: 'Ortalama, En Yüksek ve En Düşük Puanı Hesaplama',
          durationMinutes: 8,
          teacherGuide:
            'sum(), max(), min() fonksiyonlarının matematiksel karşılıklarını tahtada eşleştirin. Yuvarlama (round) ile okunaklı çıktı üretmenin önemini gösterin.',
          studentTask:
            'Sınıf ortalamasını, en yüksek notu ve en düşük notu hesaplayıp açıklayıcı Türkçe ifadelerle ekrana yazdırın.',
          sampleLabel: 'Adım 2 Kodu',
          sampleContent:
            'ortalama = sum(notlar) / len(notlar)\nprint(f"Sınıf ortalaması: {ortalama:.1f}")\nprint("En yüksek not:", max(notlar))\nprint("En düşük not:", min(notlar))',
          deliverable: 'Temel istatistikleri hesaplayan çıktı',
        },
        {
          stepNumber: 3,
          title: 'Koşul ile Başarı Durumu Sınıflandırma',
          durationMinutes: 10,
          teacherGuide:
            'for döngüsü içinde if-elif-else kullanarak her öğrencinin notunu "Pekiyi", "İyi" veya "Destek Gerekli" şeklinde nasıl etiketleyeceğimizi adım adım izleyin.',
          studentTask:
            'Her notu döngüyle gezip 85 ve üzerini "Pekiyi", 70–84 arasını "İyi", 70 altını "Tekrar Önerilir" olarak yazdırın ve her grubun sayısını sayın.',
          sampleLabel: 'Adım 3 Kodu',
          sampleContent:
            'pekiyi = 0\nfor puan in notlar:\n    if puan >= 85:\n        durum = "Pekiyi"\n        pekiyi += 1\n    elif puan >= 70:\n        durum = "İyi"\n    else:\n        durum = "Tekrar Önerilir"\n    print(f"Puan: {puan} -> {durum}")\nprint("Pekiyi alan öğrenci sayısı:", pekiyi)',
          deliverable: 'Koşullu sınıflandırma yapan döngü',
        },
        {
          stepNumber: 4,
          title: 'Kullanıcıdan Yeni Not Ekleme',
          durationMinutes: 8,
          teacherGuide:
            'input() ile gelen verinin metin (str) olduğunu, sayıya çevirmek için int() gerektiğini hatırlatın. 0–100 aralığı kontrolünü ekleyin.',
          studentTask:
            'Kullanıcıdan yeni bir sınav notu alın, 0 ile 100 arasındaysa listeye ekleyip güncellenmiş ortalamayı yeniden hesaplayın.',
          sampleLabel: 'Adım 4 Kodu',
          sampleContent:
            'yeni_not = int(input("Yeni sınav notunu girin (0-100): "))\nif 0 <= yeni_not <= 100:\n    notlar.append(yeni_not)\n    print(f"Güncel ortalama: {sum(notlar) / len(notlar):.1f}")\nelse:\n    print("Lütfen 0 ile 100 arasında geçerli bir puan girin.")',
          deliverable: 'Etkileşimli veri girişli analiz programı',
        },
        {
          stepNumber: 5,
          title: 'Kod İnceleme ve Genişletme Görevi',
          durationMinutes: 8,
          teacherGuide:
            'Erken bitiren öğrencilere "Ortalamanın üzerindeki notları ayrı bir listede göster" ek görevini verin. Kapanışta 2 öğrencinin kodunu birlikte okuyun.',
          studentTask:
            'Programı farklı uç değerlerle (0, 100, 120) test edin ve ortalamanın üstünde kalan not sayısını ekrana yazdıran son satırı ekleyin.',
          sampleLabel: 'Ek Meydan Okuma',
          sampleContent:
            'ustunde = [p for p in notlar if p > ortalama]\nprint("Ortalamanın üstündeki puanlar:", ustunde)',
          deliverable: 'Test edilmiş ve genişletilmiş Python betiği',
        },
      ],
    },
  },
  {
    id: 'spyder',
    order: '05',
    name: 'Spyder',
    category: 'kodlama',
    categoryLabel: 'Kodlama ve Geliştirme',
    shortTagline: 'Değişken gezgini ve anlık grafik paneliyle bilimsel Python çalışma ortamı',
    overview:
      'Spyder (Scientific Python Development Environment), özellikle fen, matematik, mühendislik ve veri bilimi eğitiminde kod yazarken değişkenleri, tabloları ve grafikleri aynı ekranda canlı görmeyi sağlayan bilimsel bir Python IDE’sidir.',
    features: [
      {
        title: 'Değişken Gezgini (Variable Explorer)',
        description:
          'Program çalışırken bellekteki tüm sayıları, listeleri, matrisleri ve veri tablolarını Excel benzeri bir görünümde canlı izletir.',
      },
      {
        title: 'Hücre Bazlı Çalıştırma (#%%)',
        description:
          'Uzun bir kod dosyasını mantıksal bölümlere ayırıp yalnızca seçili bölümü (Ctrl+Enter) tekrar tekrar çalıştırma kolaylığı sunar.',
      },
      {
        title: 'Dahili Grafik (Plots) Paneli',
        description:
          'Oluşturulan deney ve istatistik grafiklerini ayrı bir panelde biriktirerek karşılaştırmayı ve dışa aktarmayı kolaylaştırır.',
      },
      {
        title: 'IPython Etkileşimli Konsol',
        description:
          'Kod çalıştıktan sonra konsolda anlık sorgular yapmaya, fonksiyonları denemeye ve hata izlerini adım adım takip etmeye imkân verir.',
      },
    ],
    educationUses: [
      'Fizik, kimya ve biyoloji laboratuvarlarında toplanan deney ölçümlerinin grafikleştirilmesi ve analizi',
      'Matematik derslerinde fonksiyon grafikleri, türev yaklaşımı ve istatistik dağılımlarının görselleştirilmesi',
      'Üniversite mühendislik ve veri bilimi derslerinde CSV veri setlerinin tablo olarak incelenmesi',
      'Programlama öğretiminde döngü ve değişken değişimlerini bellekte canlı takip ederek hata ayıklama',
    ],
    teacherBenefits: [
      'Değişken Gezgini sayesinde "Bu satırdan sonra bellekte ne değişti?" sorusunu soyut anlatım yerine doğrudan ekranda gösterir.',
      'Kod hücreleri (#%%) ile bir dersi Giriş, Veri Yükleme, Hesaplama ve Grafik adımlarına bölerek düzenli işler.',
      'Öğrencilerin deney raporlarına koyacağı temiz ve ölçekli grafikleri standart biçimde elde etmesini sağlar.',
    ],
    studentBenefits: [
      'Veri tablolarını ve sayısal dizileri gözle görerek veri yapıları konusundaki kavram yanılgılarını hızla giderir.',
      'Adım adım hata ayıklama (Debug) düğmeleriyle kodun hangi satırda neden takıldığını kendisi bulur.',
      'Bilimsel raporlama ve veri görselleştirme disiplini kazanır.',
    ],
    activity: {
      title: 'Haftalık Sınıf Sıcaklık Ölçümü ve Grafik Analizi',
      duration: '40 Dakika',
      level: 'Lise ve Üniversite',
      subjectArea: 'Fizik / Coğrafya / Veri Bilimi',
      preparation:
        'Spyder açılır. Düzen görünümünde sol tarafta Editör, sağ üstte Değişken Gezgini / Grafikler, sağ altta IPython Konsol görünür yapılır.',
      learningOutcome:
        'Öğrenciler Spyder hücre yapısını (#%%) kullanarak deney verisi oluşturur, Değişken Gezgini üzerinden değerleri doğrular ve etiketli bir çizgi grafiği üretir.',
      steps: [
        {
          stepNumber: 1,
          title: 'Spyder Çalışma Alanını Tanıma',
          durationMinutes: 6,
          teacherGuide:
            'Spyder’ın 3 ana penceresini tanıtın: Kod Editörü (sol), Değişken Gezgini ve Plots (sağ üst), IPython Konsol (sağ alt).',
          studentTask:
            'Yeni bir dosya açıp sicaklik_analizi.py adıyla kaydedin. Sağ üst panelden "Variable Explorer" sekmesini görünür hâle getirin.',
          sampleLabel: 'Kısayol Rehberi',
          sampleContent:
            'F5 -> Tüm dosyayı çalıştır\nCtrl + Enter -> Yalnızca aktif #%% hücresini çalıştır\nShift + Enter -> Hücreyi çalıştır ve sonrakine geç',
          deliverable: 'Hazır Spyder çalışma düzeni',
        },
        {
          stepNumber: 2,
          title: '1. Hücre: Günlük Sıcaklık Verisini Girme',
          durationMinutes: 8,
          teacherGuide:
            'İlk #%% hücresini yazdırın ve çalıştırın. Öğrencilerin Variable Explorer sekmesinde "gunler" ve "sicakliklar" listelerinin tipini ve uzunluğunu görmelerini sağlayın.',
          studentTask:
            'Birinci kod hücresini yazıp Ctrl+Enter ile çalıştırın. Değişken Gezgini’nde sicakliklar listesine çift tıklayarak tabloyu inceleyin.',
          sampleLabel: '1. Hücre Kodu',
          sampleContent:
            '#%%\ngunler = ["Pzt", "Sal", "Çar", "Per", "Cum"]\nsicakliklar = [18.5, 20.0, 19.2, 22.4, 21.1]\nortalama = sum(sicakliklar) / len(sicakliklar)',
          deliverable: 'Değişken Gezgini’nde doğrulanmış veri listeleri',
        },
        {
          stepNumber: 3,
          title: '2. Hücre: Ortalama Sapmasını Hesaplama',
          durationMinutes: 8,
          teacherGuide:
            'Her günün ortalamadan ne kadar sıcak veya serin olduğunu hesaplamanın veri yorumlamadaki önemini kısaca açıklayın.',
          studentTask:
            'İkinci #%% hücresini ekleyerek her günün ortalamadan farkını hesaplayın ve sonucu Değişken Gezgini’nde kontrol edin.',
          sampleLabel: '2. Hücre Kodu',
          sampleContent:
            '#%%\nfarklar = [round(s - ortalama, 2) for s in sicakliklar]\nfor g, s, f in zip(gunler, sicakliklar, farklar):\n    print(f"{g}: {s}°C (Ortalamadan fark: {f:+.2f}°C)")',
          deliverable: 'Günlük sapma hesaplamaları ve konsol tablosu',
        },
        {
          stepNumber: 4,
          title: '3. Hücre: Plots Panelinde Grafik Çizme',
          durationMinutes: 10,
          teacherGuide:
            'Grafiklerde başlık, eksen adı ve birim olmadan bilimsel grafik sayılmayacağını vurgulayın. Plots sekmesinden grafiği inceletin.',
          studentTask:
            'Üçüncü hücrede Matplotlib ile çizgi grafiği ve yatay ortalama çizgisini oluşturun. Plots panelinden grafiği PNG olarak kaydedin.',
          sampleLabel: '3. Hücre Kodu',
          sampleContent:
            '#%%\nimport matplotlib.pyplot as plt\n\nplt.figure(figsize=(7, 4))\nplt.plot(gunler, sicakliklar, marker="o", color="#1D4ED8", label="Günlük Sıcaklık")\nplt.axhline(ortalama, color="#0F766E", linestyle="--", label=f"Ortalama ({ortalama:.1f}°C)")\nplt.title("Haftalık Sınıf Sıcaklık Ölçümü")\nplt.xlabel("Günler")\nplt.ylabel("Sıcaklık (°C)")\nplt.legend()\nplt.grid(alpha=0.3)\nplt.show()',
          deliverable: 'Etiketli ve dışa aktarılmış PNG grafiği',
        },
        {
          stepNumber: 5,
          title: 'Veriyi Değiştirip Grafiği Karşılaştırma',
          durationMinutes: 8,
          teacherGuide:
            'Plots panelinin önceki grafikleri sakladığını gösterin. Bir günü aşırı yüksek bir değerle değiştirince ortalamanın nasıl etkilendiğini tartıştırın.',
          studentTask:
            'Çarşamba sıcaklığını 28.0°C yapıp hücreleri yeniden çalıştırın. Plots panelinde önceki ve yeni grafik arasındaki ortalama çizgisi kaymasını 2 cümleyle yorumlayın.',
          sampleLabel: 'Yorum Sorusu',
          sampleContent:
            'Tek bir aykırı ölçüm (28.0°C) sınıfın 5 günlük ortalamasını kaç derece yukarı çekti? Bilimsel deneylerde hatalı ölçüm neden kontrol edilmelidir?',
          deliverable: 'İki grafiğin karşılaştırmalı yorum notu',
        },
      ],
    },
  },
  {
    id: 'teachable-machine',
    order: '06',
    name: 'Teachable Machine',
    category: 'yapay-zeka',
    categoryLabel: 'Yapay Zeka ve Araştırma',
    shortTagline: 'Kod yazmadan görüntü, ses ve poz ile makine öğrenmesi modeli eğitme aracı',
    overview:
      'Google Teachable Machine, öğrencilerin tarayıcı üzerinden kamera veya mikrofon kullanarak kendi veri setlerini toplayıp dakikalar içinde makine öğrenmesi modelleri eğitebildiği ve test edebildiği ücretsiz bir eğitim platformudur.',
    features: [
      {
        title: 'Kodsuz Model Eğitimi',
        description:
          'Görüntü, ses veya vücut pozu sınıfları oluşturularak tek tuşla sinir ağı modeli doğrudan tarayıcıda eğitilir.',
      },
      {
        title: 'Anlık Tahmin ve Güven Oranı Gösterimi',
        description:
          'Modelin hangi sınıfa yüzde kaç olasılıkla karar verdiğini canlı çubuklarla göstererek olasılıksal düşünmeyi somutlaştırır.',
      },
      {
        title: 'Veri Çeşitliliği ve Önyargı Keşfi',
        description:
          'Yetersiz veya tek tip veriyle eğitilen modelin nasıl yanıldığını anında gözlemleyerek yapay zeka etiği öğretimine zemin hazırlar.',
      },
      {
        title: 'Dışa Aktarım (TensorFlow.js / Python)',
        description:
          'Eğitilen model bağlantı olarak paylaşılabilir veya web, Scratch, Arduino ve Python projelerine aktarılabilir.',
      },
    ],
    educationUses: [
      'Yapay zeka ve makine öğrenmesi temel kavramlarının (eğitim verisi, etiket, doğruluk, önyargı) uygulamalı anlatımı',
      'Fen bilimleri derslerinde yaprak türleri, geri dönüşüm atıkları veya kayaç sınıflandırma etkinlikleri',
      'Müzik ve yabancı dil derslerinde ses veya ritim tanıma projeleri geliştirme',
      'Beden eğitimi ve ergonomi konularında doğru duruş/hareket algılama deneyleri',
    ],
    teacherBenefits: [
      'Kurulum, hesap veya karmaşık kod gerektirmeden tek ders saatinde tüm sınıfa gerçek makine öğrenmesi deneyimi yaşatır.',
      '"Veri kalitesi neden önemlidir?" ve "Yapay zeka neden yanılır?" sorularını tartışmak için somut deney ortamı sunar.',
      'İlkokuldan üniversiteye kadar her yaş grubuna uyarlanabilir etkinlik senaryoları oluşturur.',
    ],
    studentBenefits: [
      'Yapay zekâyı gizemli bir kara kutu olmaktan çıkarıp kendi eğittiği, test ettiği anlaşılır bir sisteme dönüştürür.',
      'Veri toplama, deneme-yanılma ve model iyileştirme döngüsünü bizzat yaşayarak öğrenir.',
      'Kendi tasarladığı sınıflandırıcıyı bir web uygulamasına veya sınıf projesine bağlama motivasyonu kazanır.',
    ],
    activity: {
      title: 'Akıllı Geri Dönüşüm Sınıflandırıcısı Eğitme ve Sınama',
      duration: '40 Dakika',
      level: 'Ortaokul ve Lise',
      subjectArea: 'Fen Bilimleri / Bilişim Teknolojileri / Çevre Eğitimi',
      preparation:
        'Her masada 3 tür nesne bulundurulur: Kâğıt (defter/kâğıt), Plastik (su şişesi/kalem kutusu) ve Metal/Diğer (anahtar/boş masa). Web kamerası izni verilir.',
      learningOutcome:
        'Öğrenciler sınıf etiketleri oluşturur, dengeli görüntü verisi toplar, modeli eğitir ve farklı ışık/açılarda test ederek veri önyargısını gidermeyi öğrenir.',
      steps: [
        {
          stepNumber: 1,
          title: 'Proje Türünü ve Sınıfları Oluşturma',
          durationMinutes: 6,
          teacherGuide:
            'Teachable Machine sitesinde "Image Project -> Standard image model" seçeneğini gösterin. "Boş Masa / Arka Plan" sınıfı eklemenin neden önemli olduğunu sorun.',
          studentTask:
            '3 sınıf tanımlayın: "Kâğıt", "Plastik" ve "Arka Plan". Her sınıfın adını temiz ve anlaşılır şekilde düzenleyin.',
          sampleLabel: 'Sınıf Yapısı',
          sampleContent:
            'Sınıf 1: Kâğıt (kâğıt, defter sayfası, karton)\nSınıf 2: Plastik (pet şişe, kapak, plastik cetvel)\nSınıf 3: Arka Plan (nesne yokken kamera görüntüsü)',
          deliverable: '3 etiketli boş eğitim projesi',
        },
        {
          stepNumber: 2,
          title: 'İlk Veri Setini Toplama (Dengeli Örnekler)',
          durationMinutes: 10,
          teacherGuide:
            'Her sınıf için benzer sayıda (ör. 30’ar adet) görüntü toplamanın sınıf dengesizliğini önlediğini vurgulayın.',
          studentTask:
            'Webcam düğmesini kullanarak her sınıf için yaklaşık 30 örnek kaydedin. İlk turda nesneyi sadece tek bir açıdan tutun.',
          sampleLabel: 'Veri Toplama Hedefi',
          sampleContent:
            'Kâğıt: 30 görüntü · Plastik: 30 görüntü · Arka Plan: 30 görüntü\nNot: İlk turda tek açıdan çekim yaparak testte oluşacak hatayı özellikle gözlemleyeceğiz.',
          deliverable: '90 görüntülük ilk veri seti',
        },
        {
          stepNumber: 3,
          title: 'Modeli Eğitme ve Stres Testi Yapma',
          durationMinutes: 8,
          teacherGuide:
            '"Train Model" butonuna basıp eğitimi tamamlatın. Ardından öğrencilerin eğitimde hiç göstermedikleri yeni bir kâğıt veya farklı açıdaki bir plastik şişeyi kameraya tutmalarını isteyin.',
          studentTask:
            'Modeli eğitin. Önce bildik nesnelerle, sonra farklı renk/açıdaki yeni nesnelerle test edin. Modelin yanıldığı 2 durumu not alın.',
          sampleLabel: 'Test Gözlem Tablosu',
          sampleContent:
            'Test 1 (Aynı şişe, düz açı): %98 Plastik -> Doğru\nTest 2 (Farklı renkli kalem, yan açı): %61 Kâğıt -> Hatalı!\nNeden?: Eğitim verisinde yan açı ve farklı renk yoktu.',
          deliverable: 'İlk modelin hata gözlem raporu',
        },
        {
          stepNumber: 4,
          title: 'Veriyi Çeşitlendirip Yeniden Eğitme',
          durationMinutes: 10,
          teacherGuide:
            'Makine öğrenmesinde başarıyı artırmanın en etkili yolunun daha çeşitli ve temiz veri toplamak olduğunu somutlaştırın.',
          studentTask:
            'Her sınıfa farklı mesafe, açı ve nesnelerden 20’şer yeni örnek daha ekleyin. Modeli yeniden eğitin ve aynı zor test nesnelerini tekrar deneyin.',
          sampleLabel: 'İyileştirme Kuralı',
          sampleContent:
            'Nesneyi yakından, uzaktan, sağdan, soldan ve farklı ışıkta çekin. Eliniz her fotoğrafta aynı yerde kalmasın.',
          deliverable: 'Geliştirilmiş yüksek doğruluklu model',
        },
        {
          stepNumber: 5,
          title: 'Yapay Zeka Etiği ve Sınıf Tartışması',
          durationMinutes: 6,
          teacherGuide:
            '"Veri setinde sadece şeffaf şişe olsaydı mavi şişeyi neden tanıyamazdı?" sorusuyla gerçek dünyadaki veri önyargısı örneklerine bağlayın.',
          studentTask:
            'Eğitim öncesi ve sonrası doğruluk farkını 2 cümleyle yazın; gerçek bir geri dönüşüm tesisinde bu modelin güvenilir olması için hangi ek verilere ihtiyaç olacağını belirtin.',
          sampleLabel: 'Yansıtma Sorusu',
          sampleContent:
            'Modelimiz hangi koşulda hâlâ kararsız kalıyor? Bu deneyden "yapay zeka ve veri kalitesi" hakkında çıkardığınız en önemli sonuç nedir?',
          deliverable: 'Kısa veri önyargısı ve doğruluk değerlendirmesi',
        },
      ],
    },
  },
  {
    id: 'google-flow',
    order: '07',
    name: 'Google Flow',
    category: 'gorsel-medya',
    categoryLabel: 'Görsel, Video ve Diyagram',
    shortTagline: 'Metin ve sahne akışından tutarlı sinematik hikâye ve ders sahneleri üretme aracı',
    overview:
      'Google Flow, metin senaryolarını ve görsel referansları tutarlı kamera açıları ve sahne geçişleriyle kısa sinematik video kliplerine dönüştüren, hikâye anlatımı ve görsel canlandırma odaklı üretken yapay zeka aracıdır.',
    features: [
      {
        title: 'Sahne Akışı (Storyboard) Yönetimi',
        description:
          'Tekil klipler yerine birbirini takip eden sahneleri tek bir zaman akışında kurgulamaya olanak tanır.',
      },
      {
        title: 'Karakter ve Mekân Tutarlılığı',
        description:
          'Referans öğeleri koruyarak bir tarihî mekânın, bilimsel ortamın veya hikâye karakterinin sahneler arasında bütünlüğünü sürdürür.',
      },
      {
        title: 'Kamera Hareketi ve Atmosfer Kontrolü',
        description:
          'Yakın çekim, yavaş kaydırma veya geniş açı gibi görsel anlatım dilini doğrudan metin yönergeleriyle yönetir.',
      },
      {
        title: 'Soyut Kavramları Canlandırma',
        description:
          'Gözle görülemeyen mikroskobik olayları, tarihî sahneleri veya edebî betimlemeleri kısa görsel sahnelere dönüştürür.',
      },
    ],
    educationUses: [
      'Edebiyat ve Türkçe derslerinde roman/hikâye mekânlarını ve sahnelerini görsel betimleme çalışmasına dönüştürme',
      'Tarih derslerinde antik kentlerin, ticaret yollarının veya tarihî dönemlerin canlandırma kliplerini hazırlama',
      'Coğrafya ve astronomi derslerinde doğa olayları ve gezegen hareketleri için kısa giriş sahneleri üretme',
      'Medya okuryazarlığı derslerinde sentetik medya tanıma, telif ve etik etiketleme bilinci geliştirme',
    ],
    teacherBenefits: [
      'Dersin girişinde öğrencilerin dikkatini anında toplayan 10–15 saniyelik özgün görsel canlandırmalar oluşturur.',
      'Soyut metinleri ve tarihî tasvirleri görselleştirerek özellikle görsel öğrenen öğrencilerin kavramasını güçlendirir.',
      'Yapay zeka ile üretilen görselleri eleştirel okuma ve kaynak doğrulama derslerinde somut materyal olarak kullanır.',
    ],
    studentBenefits: [
      'Ayrıntılı Türkçe betimleme, sıfat seçimi ve görsel kurgu yazma becerilerini geliştirir.',
      'Kendi yazdığı kısa hikâyeyi veya bilimsel senaryoyu profesyonel görünümlü bir sahne akışına dönüştürmenin heyecanını yaşar.',
      'Üretilen yapay zeka videolarını bilimsel/tarihî doğruluk açısından sorgulama alışkanlığı kazanır.',
    ],
    activity: {
      title: 'Tarihî veya Edebî Bir Sahneyi 3 Klipte Canlandırma',
      duration: '40 Dakika',
      level: 'Lise ve Üniversite',
      subjectArea: 'Türk Dili ve Edebiyatı / Tarih / Medya Okuryazarlığı',
      preparation:
        'Öğretmen ders kitabından 1 paragraflık güçlü bir mekân veya olay betimlemesi seçer (ör. İpek Yolu kervansarayı veya bir öykü girişi).',
      learningOutcome:
        'Öğrenciler yazılı bir betimlemeyi 3 sahnelik görsel senaryoya ayırır, sahne tutarlılığını koruyarak klip üretir ve çıktıyı tarihî/metinsel doğruluk açısından eleştirir.',
      steps: [
        {
          stepNumber: 1,
          title: 'Metinden Görsel Öğeleri Çıkarma',
          durationMinutes: 8,
          teacherGuide:
            'Seçilen paragrafı birlikte okuyun. Metindeki "mekân, zaman/ışık, temel nesneler ve hareket" başlıklarını tahtada dört sütuna ayırın.',
          studentTask:
            'Metinden 3 ardışık sahne belirleyin: 1) Geniş mekân tanıtımı, 2) Ana olay/hareket, 3) Detay kapanış karesi.',
          sampleLabel: 'Örnek Sahne Ayrımı',
          sampleContent:
            'Sahne 1 (Geniş Açı): Gün batımında taş duvarlı Anadolu kervansarayı avlusu.\nSahne 2 (Orta Plan): Avluda yük indiren tüccarlar ve fener ışıkları.\nSahne 3 (Yakın Çekim): Taş kemer altındaki oyma motifler ve parşömen harita.',
          deliverable: '3 sahnelik görsel betimleme tablosu',
        },
        {
          stepNumber: 2,
          title: 'Tutarlı İstem Dilini Yazma',
          durationMinutes: 8,
          teacherGuide:
            'Üç sahnenin aynı filmden çıkmış gibi görünmesi için ortak atmosfer, ışık ve renk tanımının her istemde korunması gerektiğini gösterin.',
          studentTask:
            'Her sahne için mekân, ışık, kamera hareketi ve üslup içeren net istemler hazırlayın. Dönem dışı modern öğelerin olmamasına dikkat edin.',
          sampleLabel: 'Örnek Sahne İstemi',
          sampleContent:
            '13. yüzyıl Anadolu taş kervansarayı avlusu, sıcak gün batımı ışığı, yavaş yatay kamera kaydırması, belgesel gerçekçiliğinde, modern nesneler olmadan.',
          deliverable: '3 tutarlı sahne istemi',
        },
        {
          stepNumber: 3,
          title: 'Sahneleri Google Flow Akışında Üretme',
          durationMinutes: 12,
          teacherGuide:
            'Üretim sırasında bir sahneyi projeksiyonda birlikte oluşturun. İlk denemede anakronizm (dönem hatası) çıkarsa istemi nasıl düzelteceğimizi gösterin.',
          studentTask:
            'Hazırladığınız 3 sahneyi Google Flow üzerinde sırayla oluşturup aynı hikâye akışında birleştirin.',
          sampleLabel: 'Akış Kontrol Noktası',
          sampleContent:
            'Işık tutarlı mı? (Üç sahne de gün batımı mı?)\nMekân dokusu benzer mi? (Taş kemer yapısı korunmuş mu?)',
          deliverable: '3 kliplik birleştirilmiş kısa video akışı',
        },
        {
          stepNumber: 4,
          title: 'Doğruluk ve Medya Okuryazarlığı Denetimi',
          durationMinutes: 7,
          teacherGuide:
            'Üretken yapay zekânın tarihî veya bilimsel hatalar uydurabileceğini hatırlatın. Öğrencilerden kendi kliplerinde en az 1 gerçeklik kontrolü yapmalarını isteyin.',
          studentTask:
            'Üretilen klipleri ders kitabındaki metinle kıyaslayın. Uyumsuz bir ayrıntı varsa not alın ve videonun sonuna "Yapay zeka ile eğitim amaçlı canlandırılmıştır" bilgisini ekleyin.',
          sampleLabel: 'Doğruluk Kontrol Listesi',
          sampleContent:
            '1. Metindeki zaman ve mekân bilgisine sadık mı?\n2. Dönem dışı kıyafet/nesne hatası var mı?\n3. Sentetik medya etiketi eklendi mi?',
          deliverable: 'Doğruluk raporu ve etik etiketleme',
        },
        {
          stepNumber: 5,
          title: 'Sınıf Sunumu ve Anlatım Bağlantısı',
          durationMinutes: 5,
          teacherGuide:
            'İki grubun 15 saniyelik akışını izletip metindeki orijinal paragrafla eşleştirin.',
          studentTask:
            'Kliplerinizi izletirken hangi kelimenin sahneyi en doğru biçimde şekillendirdiğini sınıfla paylaşın.',
          sampleLabel: 'Paylaşım Sorusu',
          sampleContent:
            'Yazılı metindeki hangi sıfat veya mekân detayı görsel sahneye aktarıldığında anlatımı en çok güçlendirdi?',
          deliverable: 'Sunulan 3 sahnelik görsel canlandırma',
        },
      ],
    },
  },
  {
    id: 'napkin-ai',
    order: '08',
    name: 'Napkin AI',
    category: 'gorsel-medya',
    categoryLabel: 'Görsel, Video ve Diyagram',
    shortTagline: 'Ders metinlerini saniyeler içinde anlaşılır şema ve infografiklere dönüştüren araç',
    overview:
      'Napkin AI, düz metin halindeki ders notlarını, süreç adımlarını ve kavram karşılaştırmalarını analiz ederek anında düzenlenebilir diyagramlara, zaman çizelgelerine ve temiz infografiklere dönüştüren görsel düşünme aracıdır.',
    features: [
      {
        title: 'Metinden Tek Tıkla Şema Üretimi',
        description:
          'Yapıştırılan bir paragrafı otomatik yorumlayarak akış şeması, zihin haritası, karşılaştırma tablosu veya döngü diyagramı önerir.',
      },
      {
        title: 'Tamamen Düzenlenebilir Vektör Öğeler',
        description:
          'Oluşan şemadaki yazılar, simgeler, renk uyumu ve bağlantılar dersin ihtiyaçlarına göre kolayca sadeleştirilebilir.',
      },
      {
        title: 'Çoklu Stil ve Görsel Alternatifler',
        description:
          'Aynı ders metni için birden fazla görsel düzen seçeneği sunarak konuya en uygun yapıyı seçmeyi kolaylaştırır.',
      },
      {
        title: 'Sunum ve Çalışma Kâğıdı Çıktısı',
        description:
          'Hazırlanan diyagramlar PNG, SVG veya PDF olarak dışa aktarılıp slaytlara ve sınav/çalışma kâğıtlarına doğrudan eklenebilir.',
      },
    ],
    educationUses: [
      'Uzun ders notlarını tek bakışta kavranabilir özet şemalara ve kavram haritalarına dönüştürme',
      'Fen bilimlerinde süreç döngüleri, sosyal bilimlerde neden-sonuç ilişkileri ve zaman çizelgeleri hazırlama',
      'Öğrenci sunumlarında metin dolu slaytlar yerine net ve okunaklı infografikler oluşturma',
      'Sınav öncesi tekrar föyleri ve sınıf panosu posterleri tasarlama',
    ],
    teacherBenefits: [
      'Grafik tasarım programlarına saatler harcamadan ders slaytları ve çalışma yaprakları için profesyonel diyagramlar hazırlar.',
      'Soyut ilişkileri (karşılaştırma, hiyerarşi, döngü) görselleştirerek sınıf içi anlatım netliğini artırır.',
      'Aynı konuyu hem metin hem şema olarak sunarak farklı öğrenme stillerini destekler.',
    ],
    studentBenefits: [
      'Uzun bir metni görselleştirmeden önce anahtar kavramları ayıklama ve özetleme becerisi kazanır.',
      'Görsel hafızayı harekete geçirerek sınav tekrarlarını daha kalıcı ve hızlı hâle getirir.',
      'Proje raporlarını ve sunumlarını kalabalık paragraflardan kurtarıp anlaşılır hâle getirir.',
    ],
    activity: {
      title: '1 Sayfalık Ders Notunu Tek Bakışta İnfografiğe Dönüştürme',
      duration: '35 Dakika',
      level: 'Ortaokul, Lise ve Üniversite',
      subjectArea: 'Tüm Dersler (Biyoloji, Tarih, Coğrafya, Felsefe)',
      preparation:
        'Öğretmen, o haftanın konusunu anlatan 150–200 kelimelik bir ders paragrafı dağıtır (ör. Fotosentez ve Solunum Karşılaştırması veya Yenilenebilir Enerji Kaynakları).',
      learningOutcome:
        'Öğrenciler uzun bir ders metnindeki ana fikirleri damıtır, bilgi türüne en uygun diyagram yapısını seçer ve sınıf sunumuna hazır bir görsel özet üretir.',
      steps: [
        {
          stepNumber: 1,
          title: 'Metindeki Bilgi Türünü Belirleme',
          durationMinutes: 6,
          teacherGuide:
            'Her metnin aynı şemaya uymayacağını anlatın: sıralı olaylar için zaman çizelgesi, iki kavram için karşılaştırma, döngüsel olaylar için çember şema seçilir.',
          studentTask:
            'Dağıtılan metni okuyun, en önemli 4–5 anahtar maddeyi çıkarın ve bu bilginin hangi yapıya (süreç, karşılaştırma, hiyerarşi) uyduğunu belirleyin.',
          sampleLabel: 'Örnek Özet Metin',
          sampleContent:
            'Yenilenebilir Enerji Kaynakları:\n1. Güneş Enerjisi: Panellerle doğrudan elektrik üretir, temizdir.\n2. Rüzgâr Enerjisi: Türbinlerle hareket enerjisini elektriğe çevirir.\n3. Hidroelektrik: Akan suyun gücünden yararlanır.\n4. Jeotermal: Yer altındaki sıcak su ve buhar ısısını kullanır.',
          deliverable: '4–5 maddelik sadeleştirilmiş metin',
        },
        {
          stepNumber: 2,
          title: 'Napkin AI ile İlk Şema Önerilerini Üretme',
          durationMinutes: 7,
          teacherGuide:
            'Napkin AI sayfasında metni yapıştırıp sol kenardaki şema oluşturma butonuna basarak 3 farklı görsel alternatifi tahtada karşılaştırın.',
          studentTask:
            'Sadeleştirdiğiniz metni Napkin AI çalışma sayfasına yapıştırın ve otomatik önerilen görsel seçeneklerden en az 3 tanesini inceleyin.',
          sampleLabel: 'Seçim Ölçütü',
          sampleContent:
            'Soru: Bu diyagrama 5 saniye bakan bir arkadaşım konunun ana başlıklarını hemen anlayabiliyor mu?',
          deliverable: 'Seçilmiş en uygun şema taslağı',
        },
        {
          stepNumber: 3,
          title: 'Görseli Sadeleştirme ve Renk Disiplini',
          durationMinutes: 10,
          teacherGuide:
            'Karmaşık ve aşırı renkli şemaların dikkati dağıttığını vurgulayın. Öğrencilerden en fazla 2 vurgu rengi ve kısa etiketler kullanmalarını isteyin.',
          studentTask:
            'Seçtiğiniz şemadaki uzun cümleleri 5–7 kelimelik net ifadelere indirin, tutarlı ve sakin bir renk düzeni seçin, gereksiz süslemeleri kaldırın.',
          sampleLabel: 'Düzenleme Örneği',
          sampleContent:
            'Uzun: "Güneş enerjisi paneller yardımıyla doğrudan elektrik enerjisine dönüştürülür."\nSade: "Güneş · Panellerle doğrudan elektrik"',
          deliverable: 'Sadeleştirilmiş ve okunaklı infografik',
        },
        {
          stepNumber: 4,
          title: 'Dışa Aktarma ve Başlık Kontrolü',
          durationMinutes: 6,
          teacherGuide:
            'Her infografiğin üstünde konuyu açıklayan tek bir net başlık ve altında kaynak/hazırlayan bilgisi bulunmasını kontrol edin.',
          studentTask:
            'Diyagramınıza net bir başlık ekleyin ve sınıf çalışma klasörüne PNG veya PDF biçiminde dışa aktarın.',
          sampleLabel: 'Son Kontrol',
          sampleContent:
            'Başlık net mi? · Yazım hatası var mı? · Okuma sırası soldan sağa veya yukarıdan aşağıya açık mı?',
          deliverable: 'Paylaşıma hazır PNG/PDF infografik dosyası',
        },
        {
          stepNumber: 5,
          title: 'Galeri Yürüyüşü (30 Saniyede Anlatım)',
          durationMinutes: 6,
          teacherGuide:
            'Seçilen 3 farklı şema türünü (ör. liste, çember, tablo) tahtada yan yana gösterip hangisinin hangi bilgiyi daha iyi aktardığını tartıştırın.',
          studentTask:
            'Oluşturduğunuz infografiği sıranızdaki arkadaşınıza sadece şemaya bakarak 30 saniyede anlatın.',
          sampleLabel: 'Yansıtma Sorusu',
          sampleContent:
            'Düz metin hâline göre şema üzerinde anlatım yaparken hangi bağlantıları açıklamak daha kolay oldu?',
          deliverable: '30 saniyelik sözlü görsel özet sunumu',
        },
      ],
    },
  },
  {
    id: 'notebooklm',
    order: '09',
    name: 'NotebookLM',
    category: 'yapay-zeka',
    categoryLabel: 'Yapay Zeka ve Araştırma',
    shortTagline: 'Yalnızca yüklenen ders kaynaklarına dayalı kişisel araştırma ve çalışma defteri',
    overview:
      'NotebookLM, genel internet araması yerine yalnızca sizin yüklediğiniz PDF ders notları, makaleler, slaytlar ve ders videoları üzerinden çalışan; alıntılı yanıtlar, çalışma kılavuzları ve sesli özetler üreten kaynak temelli bir yapay zeka çalışma defteridir.',
    features: [
      {
        title: 'Kaynak Temelli ve Alıntılı Yanıtlar',
        description:
          'Her yanıtın hangi belgenin hangi bölümünden geldiğini numaralı atıflarla göstererek uydurma bilgi riskini ciddi biçimde azaltır.',
      },
      {
        title: 'Otomatik Çalışma Rehberi ve SSS Üretimi',
        description:
          'Yüklenen ünite notlarından kavram sözlüğü, sınav tekrar soruları, zaman çizelgesi ve özet brifing belgesi oluşturur.',
      },
      {
        title: 'Sesli Özet (Audio Overview)',
        description:
          'Uzun okuma metinlerini iki kişinin tartıştığı anlaşılır bir podcast benzeri sesli özete dönüştürerek dinleyerek tekrar imkânı verir.',
      },
      {
        title: 'Çoklu Kaynak Sentezi',
        description:
          'Farklı makaleleri, ders slaytlarını ve notları aynı defterde birleştirerek ortak noktaları ve çelişkileri karşılaştırır.',
      },
    ],
    educationUses: [
      'Sınav ve ünite tekrarları için öğretmenin onaylı PDF notlarından güvenli çalışma defteri oluşturma',
      'Lise ve üniversite araştırma ödevlerinde birden fazla makaleyi karşılaştırıp kaynakça temelli özet çıkarma',
      'İşitsel öğrenen öğrenciler için uzun metinlerin sesli özetleriyle ders tekrarı yapma',
      'Öğretmenlerin müfredat kılavuzlarını, yönetmelikleri veya kitap bölümlerini hızla tarayıp ders planı hazırlaması',
    ],
    teacherBenefits: [
      'Öğrencilerin internetten doğrulanmamış bilgiler kopyalaması yerine yalnızca öğretmenin seçtiği güvenilir kaynaklarla çalışmasını sağlar.',
      'Yüzlerce sayfalık müfredat veya akademik metinden dakikalar içinde tartışma soruları, kavram listesi ve kısa sınav taslağı üretir.',
      'Aynı ünitenin farklı kaynaklardaki anlatımlarını karşılaştırarak zengin ders notları oluşturur.',
    ],
    studentBenefits: [
      'Her cevabın orijinal sayfa alıntısına tıklayarak bilgiyi kaynağından doğrulama ve akademik dürüstlük alışkanlığı edinir.',
      'Karmaşık PDF ve ders notlarını kendi seviyesine uygun sorular sorarak adım adım kavrar.',
      'Yolculukta veya tekrar zamanlarında sesli özetleri dinleyerek ders materyalini pekiştirir.',
    ],
    activity: {
      title: 'Kaynak Doğrulamalı Ünite Çalışma Defteri ve Soru Bankası',
      duration: '40 Dakika',
      level: 'Lise ve Üniversite',
      subjectArea: 'Tarih / Biyoloji / Edebiyat / Sosyal Bilimler',
      preparation:
        'Öğretmen, işlenen üniteyle ilgili 2 kısa güvenilir PDF belge veya metin dosyasını sınıf paylaşım klasörüne yükler.',
      learningOutcome:
        'Öğrenciler yalnızca onaylı kaynakları kullanarak çalışma defteri oluşturur, numaralı alıntıları doğrulayarak bilgi güvenilirliğini kontrol eder ve 5 soruluk mini test üretir.',
      steps: [
        {
          stepNumber: 1,
          title: 'Defter Oluşturma ve Kaynakları Yükleme',
          durationMinutes: 6,
          teacherGuide:
            'NotebookLM’in genel bir sohbet botundan temel farkının "sadece sol paneldeki kaynaklara bağlı kalması" olduğunu vurgulayın.',
          studentTask:
            'Yeni bir çalışma defteri açın, ünite adını verin ve öğretmenin paylaştığı 2 kaynak belgesini sol panele yükleyin.',
          sampleLabel: 'Defter Adlandırma Örneği',
          sampleContent:
            'Defter Adı: 10. Sınıf Biyoloji - Ekosistem Ekolojisi\nKaynak 1: Ders Özeti.pdf · Kaynak 2: Besin Zinciri Okuma Metni.pdf',
          deliverable: '2 güvenilir kaynaklı çalışma defteri',
        },
        {
          stepNumber: 2,
          title: 'Kavram Sözlüğü ve Özet Çıkarma',
          durationMinutes: 8,
          teacherGuide:
            'Çıkan yanıtlardaki numaralı alıntı ikonlarına (1, 2, 3) tıklandığında orijinal metindeki ilgili paragrafın açıldığını gösterin.',
          studentTask:
            'Yüklediğiniz iki kaynaktan en önemli 5 kavramı açıklayan bir sözlük isteyin ve en az 2 kavramın alıntı numarasına tıklayarak metindeki yerini doğrulayın.',
          sampleLabel: 'Örnek Araştırma İstemi',
          sampleContent:
            'Yalnızca yüklediğim iki kaynağa dayanarak bu ünitedeki en temel 5 kavramı ikişer cümleyle açıkla. Hangi bilginin hangi kaynaktan geldiğini belirt.',
          deliverable: 'Alıntısı doğrulanmış 5 kavramlık sözlük',
        },
        {
          stepNumber: 3,
          title: 'Kaynaklar Arası Karşılaştırma Sorusu',
          durationMinutes: 10,
          teacherGuide:
            'İyi araştırmacıların iki farklı kaynağın hangi noktada örtüştüğünü ve hangi ayrıntıyı eklediğini sorguladığını açıklayın.',
          studentTask:
            'İki belgenin ortak vurguladığı ana fikri ve sadece ikinci kaynakta geçen bir ek örneği bulan karşılaştırma sorusu sorun.',
          sampleLabel: 'Örnek Karşılaştırma İstemi',
          sampleContent:
            'İki kaynak arasında ortak olarak vurgulanan temel ilkeler nelerdir? İkinci kaynağın birinci kaynağa eklediği somut örnekleri maddeler hâlinde listele.',
          deliverable: 'İki kaynaklı karşılaştırma notu',
        },
        {
          stepNumber: 4,
          title: 'Kendini Sınama Testi ve Sesli Özet',
          durationMinutes: 10,
          teacherGuide:
            'Studio bölümündeki Çalışma Kılavuzu ve Sesli Özet (Audio Overview) özelliklerini tanıtın. Öğrencilerin önce kendi cevaplarını düşünüp sonra kontrol etmelerini sağlayın.',
          studentTask:
            'Kaynaklara dayalı 3 açık uçlu ve 2 çoktan seçmeli çalışma sorusu ürettirin. Soruları cevaplarını görmeden çözüp ardından kaynak alıntılarıyla kontrol edin.',
          sampleLabel: 'Örnek Sınav Hazırlık İstemi',
          sampleContent:
            'Yüklediğim notlardan orta zorlukta 3 kısa cevaplı, 2 çoktan seçmeli soru hazırla. Cevap anahtarını hemen verme; ben yanıtlarımı yazdıktan sonra kaynak göstererek değerlendir.',
          deliverable: 'Çözülmüş 5 soruluk öz değerlendirme testi',
        },
        {
          stepNumber: 5,
          title: 'Kaynak Dışı Soru Testi ve Kapanış',
          durationMinutes: 6,
          teacherGuide:
            'Sınıfla birlikte kaynaklarda hiç geçmeyen bir soru sorup NotebookLM’in "bu bilgi kaynaklarda yer almıyor" uyarısını göstermesini deneyimleyin.',
          studentTask:
            'Kaynaklarla ilgisiz bir soru sorarak aracın sınırını gözlemleyin ve kaynak temelli çalışmanın ödev güvenilirliğine katkısını 1 cümleyle not edin.',
          sampleLabel: 'Doğrulama Deneyi',
          sampleContent:
            'Soru: "Bu ünitenin 2030 sınav tarihleri nedir?" -> Beklenen durum: Aracın kaynaklarda bu bilginin bulunmadığını açıkça belirtmesi.',
          deliverable: 'Kaydedilmiş çalışma notları ve doğrulama bilinci',
        },
      ],
    },
  },
  {
    id: 'mermaid-live-editor',
    order: '10',
    name: 'Mermaid Live Editor',
    category: 'gorsel-medya',
    categoryLabel: 'Görsel, Video ve Diyagram',
    shortTagline: 'Basit metin kodlarıyla anında akış şeması, zihin haritası ve diyagram çizme editörü',
    overview:
      'Mermaid Live Editor, fareyle kutu ve ok sürüklemekle uğraşmadan yalnızca birkaç satırlık okunabilir metin yazarak akış şemaları, sıralama diyagramları, zihin haritaları ve Gantt proje planları üreten ücretsiz bir tarayıcı editörüdür.',
    features: [
      {
        title: 'Metinden Canlı Diyagram Oluşturma',
        description:
          'Sol panelde yazılan basit ok ve kutu tanımları sağ panelde anında dengeli ve hizalı bir diyagrama dönüşür.',
      },
      {
        title: 'Çok Çeşitli Diyagram Türleri',
        description:
          'Akış şeması (flowchart), zihin haritası (mindmap), zaman çizelgesi (timeline), sınıf diyagramı ve Gantt şeması destekler.',
      },
      {
        title: 'GitHub ve Markdown ile Doğal Uyum',
        description:
          'Yazılan diyagram kodları doğrudan GitHub README dosyalarına ve ders dokümanlarına yapıştırıldığında otomatik çizilir.',
      },
      {
        title: 'Temiz SVG ve PNG Dışa Aktarımı',
        description:
          'Sınav kâğıtları, ödev raporları ve sunumlar için yüksek çözünürlüklü, bozulmayan vektör çıktılar verir.',
      },
    ],
    educationUses: [
      'Algoritma ve programlama derslerinde karar yapılarını (if/else) ve döngüleri standart akış şemasıyla gösterme',
      'Proje derslerinde haftalık görev takvimini Gantt diyagramıyla planlama',
      'Tarih derslerinde kronolojik zaman çizelgeleri, fen derslerinde sınıflandırma ve süreç ağaçları hazırlama',
      'Yazılım mühendisliği ve bilişim derslerinde veritabanı (ER) ve sistem mimarisi diyagramları çizme',
    ],
    teacherBenefits: [
      'Kutu hizalama ve ok birleştirme derdi olmadan ders materyalleri ve sınav soruları için temiz akış şemaları oluşturur.',
      'Diyagramlar metin tabanlı olduğu için bir adımı eklemek veya güncellemek saniyeler sürer.',
      'Öğrencilerin algoritmik düşünce yapısını kod yazmaya geçmeden önce görsel olarak ölçebilir.',
    ],
    studentBenefits: [
      'Bir problemi başlangıç, karar noktası ve sonuç adımlarına ayırarak yapısal düşünme pratiği yapar.',
      'Diyagramları metin olarak saklayabildiği için ödevlerinde kolayca düzenleme ve sürüm takibi yapar.',
      'Kod yazma mantığına yumuşak, görsel geri bildirimli bir geçiş deneyimi yaşar.',
    ],
    activity: {
      title: 'Günlük Bir Karar Sürecini Akış Şemasına Dönüştürme',
      duration: '35 Dakika',
      level: 'Ortaokul, Lise ve Üniversite',
      subjectArea: 'Bilişim Teknolojileri / Matematik / Proje Yönetimi',
      preparation:
        'Tarayıcıda mermaid.live açılır. Öğretmen temel 3 şekil kuralını tahtaya yazar: [İşlem Kutusu], {Karar Baklavası}, --> Akış Oku.',
      learningOutcome:
        'Öğrenciler metin tabanlı Mermaid söz dizimini kullanarak en az iki karar noktası içeren hatasız bir akış şeması tasarlar ve görsel olarak dışa aktarır.',
      steps: [
        {
          stepNumber: 1,
          title: 'Akış Şeması Şekillerini Tanıma',
          durationMinutes: 6,
          teacherGuide:
            'Başla/Bitir, İşlem ve Karar şekillerinin Mermaid karşılıklarını tahtada tek bir 4 satırlık örnekle gösterin.',
          studentTask:
            'Mermaid Live Editor’deki örnek kodu temizleyin ve yalnızca Başla ile Bitir arasında 2 işlem adımı olan en basit akış şemasını yazın.',
          sampleLabel: 'Başlangıç Kodu',
          sampleContent:
            'flowchart TD\n    A([Başla]) --> B[Ödev konusunu oku]\n    B --> C[Kaynakları topla]\n    C --> D([Bitir])',
          deliverable: 'Çalışan 4 düğümlü temel akış şeması',
        },
        {
          stepNumber: 2,
          title: 'Karar Noktası (Evet / Hayır) Ekleme',
          durationMinutes: 9,
          teacherGuide:
            'Süslü parantez { } ile karar baklavası açıldığını ve okların üzerine |Evet| / |Hayır| etiketi yazıldığını gösterin.',
          studentTask:
            'Akışınıza bir karar sorusu ekleyin: "Sınav notu 70 ve üzeri mi?" veya "Kaynaklar yeterli mi?" sorusuna göre iki farklı yol çizin.',
          sampleLabel: 'Karar Yapısı Kodu',
          sampleContent:
            'flowchart TD\n    A([Başla]) --> B[Sınav notunu gir]\n    B --> C{Not >= 70 mi?}\n    C -->|Evet| D[Tebrikler, konu pekişti]\n    C -->|Hayır| E[Eksik konuları tekrar et]\n    D --> F([Bitir])\n    E --> F',
          deliverable: 'Dallanma içeren akış şeması',
        },
        {
          stepNumber: 3,
          title: 'Geri Dönüş (Döngü) Bağlantısı Kurma',
          durationMinutes: 8,
          teacherGuide:
            'Bir sürecin başarısız olduğunda önceki adıma geri dönmesinin programlamadaki "döngü" mantığı olduğunu açıklayın.',
          studentTask:
            'Hayır yolunu doğrudan Bitir’e bağlamak yerine "Tekrar çalış ve kısa test çöz" adımından karar kutusuna geri bağlayarak bir öğrenme döngüsü oluşturun.',
          sampleLabel: 'Döngülü Akış Şeması',
          sampleContent:
            'flowchart TD\n    A([Başla]) --> B[Konuyu çalış]\n    B --> C[5 soruluk test çöz]\n    C --> D{En az 4 doğru var mı?}\n    D -->|Evet| E[Sonraki üniteye geç]\n    D -->|Hayır| F[Yanlış soruları incele]\n    F --> B\n    E --> G([Tamamlandı])',
          deliverable: 'Geri bildirim döngülü algoritma diyagramı',
        },
        {
          stepNumber: 4,
          title: 'Zihin Haritası (Mindmap) Alternatifini Deneme',
          durationMinutes: 6,
          teacherGuide:
            'Mermaid’in sadece akış şeması değil, ders özeti için zihin haritası da çizdiğini kısaca gösterin.',
          studentTask:
            'Akış şemanızı kopyalayıp sakladıktan sonra bir ders ünitesi için 6 satırlık küçük bir mindmap deneyin ve sağ paneldeki görünümü inceleyin.',
          sampleLabel: 'Örnek Zihin Haritası',
          sampleContent:
            'mindmap\n  root((Yapay Zeka))\n    Veri\n      Toplama\n      Temizleme\n    Model\n      Eğitim\n      Test\n    Etik\n      Doğrulama',
          deliverable: 'Oluşturulmuş zihin haritası örneği',
        },
        {
          stepNumber: 5,
          title: 'SVG/PNG Dışa Aktarma ve Akran Kontrolü',
          durationMinutes: 6,
          teacherGuide:
            'Actions panelinden PNG/SVG indirme butonunu gösterin. Komşu öğrencilerin birbirlerinin akış şemasında "çıkmaz sokak (bitmeyen dal)" olup olmadığını kontrol etmelerini isteyin.',
          studentTask:
            'Akış şemanızı PNG olarak indirin ve arkadaşınızla değiş tokuş yaparak tüm dalların mantıklı bir sonuca ulaştığını doğrulayın.',
          sampleLabel: 'Kontrol Sorusu',
          sampleContent:
            'Her karar kutusundan hem Evet hem Hayır çıkışı var mı? Sonsuz döngüye girmeden tamamlanabiliyor mu?',
          deliverable: 'Dışa aktarılmış, akran onaylı akış şeması',
        },
      ],
    },
  },
  {
    id: 'github',
    order: '11',
    name: 'GitHub',
    category: 'kodlama',
    categoryLabel: 'Kodlama ve Geliştirme',
    shortTagline: 'Kod, proje ve ders materyali paylaşımı, sürüm takibi ve iş birliği platformu',
    overview:
      'GitHub, yazılım projelerinin, ders notlarının ve grup ödevlerinin düzenli biçimde saklandığı, her değişikliğin tarihçesiyle kaydedildiği ve öğrencilerin kendi dijital portfolyolarını oluşturabildiği küresel iş birliği platformudur.',
    features: [
      {
        title: 'Sürüm Geçmişi (Commit Takibi)',
        description:
          '"Odev_son_v3_gercek_son" dosya karmaşasını bitirir; her değişikliğin ne zaman, kim tarafından ve neden yapıldığını saklar.',
      },
      {
        title: 'Markdown ve README Belgeleme',
        description:
          'Her projenin giriş sayfasında proje amacını, kullanım adımlarını ve Mermaid diyagramlarını temiz biçimde sunar.',
      },
      {
        title: 'Issue ve Pull Request ile İş Birliği',
        description:
          'Grup arkadaşlarının görev paylaşımı yapmasını, kod incelemesi (Code Review) yapmasını ve öğretmen geri bildirimi almasını sağlar.',
      },
      {
        title: 'GitHub Pages ile Ücretsiz Yayınlama',
        description:
          'Öğrencilerin hazırladığı statik web sayfalarını ve proje sunumlarını birkaç tıklamayla canlı bir internet adresinde yayınlar.',
      },
    ],
    educationUses: [
      'Yazılım ve proje derslerinde öğrencilerin dönem sonu dijital portfolyo oluşturması',
      'Grup projelerinde kimin hangi görevi tamamladığının şeffaf biçimde takip edilmesi',
      'Öğretmenlerin ders kod örneklerini, çalışma yapraklarını ve şablon projelerini tek merkezden güncel tutması',
      'Açık kaynak kültürü, lisanslama ve dokümantasyon yazma alışkanlığının kazandırılması',
    ],
    teacherBenefits: [
      'Tüm sınıfın ödev ve projelerini e-posta ekleri yerine düzenli depolar (repository) üzerinden tek yerden inceler.',
      'Değişiklik geçmişi sayesinde grup ödevlerinde her öğrencinin gerçek katkısını nesnel biçimde görür.',
      'Satır bazlı yorum bırakarak öğrencilere hedefli ve kalıcı teknik geri bildirim verir.',
    ],
    studentBenefits: [
      'Yaptığı tüm projeleri düzenli bir dijital özgeçmiş (portfolyo) hâline getirerek geleceğe taşır.',
      'Yanlış bir değişiklik yaptığında eski çalışan sürüme güvenle geri dönmenin rahatlığını yaşar.',
      'Profesyonel yazılım ekiplerinin kullandığı belgeleme ve ortak çalışma disiplinini okul yıllarında kazanır.',
    ],
    activity: {
      title: 'İlk Dijital Öğrenci Portfolyo Deposu ve README Hazırlama',
      duration: '40 Dakika',
      level: 'Lise ve Üniversite',
      subjectArea: 'Bilişim Teknolojileri / Proje Hazırlama',
      preparation:
        'Öğrenciler GitHub hesaplarına giriş yapar (veya okul laboratuvarında ikili gruplarla ortak depo açar).',
      learningOutcome:
        'Öğrenciler yeni bir depo (repository) oluşturur, düzenli Markdown belgesi (README.md) yazar, anlamlı commit mesajlarıyla değişiklik kaydeder ve Issue üzerinden görev açar.',
      steps: [
        {
          stepNumber: 1,
          title: 'Yeni Proje Deposu (Repository) Oluşturma',
          durationMinutes: 7,
          teacherGuide:
            'Depo adlandırmada boşluk ve Türkçe özel karakter yerine kısa tire (-) kullanmanın neden standart olduğunu açıklayın (ör. yapay-zeka-ders-notlarim).',
          studentTask:
            'GitHub’da "New Repository" seçin, "ders-projelerim" adını verin, kısa bir Türkçe açıklama yazın ve "Add a README file" kutusunu işaretleyerek depoyu oluşturun.',
          sampleLabel: 'Depo Ayarları',
          sampleContent:
            'Repository Name: ders-projelerim\nDescription: Üretken yapay zeka ve yazılım dersi uygulama çalışmalarım.\nSeçenek: Add a README file (İşaretli)',
          deliverable: 'Oluşturulmuş yeni GitHub deposu',
        },
        {
          stepNumber: 2,
          title: 'Düzenli Bir README.md Sayfası Yazma',
          durationMinutes: 10,
          teacherGuide:
            'Bir projenin kapak sayfasının README.md olduğunu vurgulayın. Başlık (#), liste (-) ve kod bloğu (```) Markdown kurallarını gösterin.',
          studentTask:
            'README.md dosyasını düzenle (kalem ikonu) butonuna basın. Kendinizi, ders hedeflerinizi ve bu dönemde yapacağınız 3 uygulamayı düzenli Markdown ile yazın.',
          sampleLabel: 'Örnek README.md Şablonu',
          sampleContent:
            '# Ders Projelerim\n\nBu depo, Üretken Yapay Zeka Uygulamaları dersi kapsamında geliştirdiğim çalışmaları içerir.\n\n## Dönem Hedeflerim\n- Python ile veri analizi yapmak\n- Mermaid ile algoritma akış şemaları çizmek\n- Küçük web prototipleri paylaşmak\n\n## Tamamlanan Etkinlikler\n1. Sınıf Not Analiz Aracı\n2. Akıllı Geri Dönüşüm Modeli',
          deliverable: 'Biçimlendirilmiş README.md sayfası',
        },
        {
          stepNumber: 3,
          title: 'Anlamlı Commit Mesajı ile Kaydetme',
          durationMinutes: 6,
          teacherGuide:
            '"güncelleme" veya "asdf" gibi belirsiz commit mesajları yerine ne değiştiğini anlatan kısa ve net mesajlar yazmanın önemini vurgulayın.',
          studentTask:
            '"Commit changes" butonuna tıklayın ve değişiklik özetine "README dosyasına dönem hedefleri eklendi" yazarak kaydedin.',
          sampleLabel: 'İyi vs. Zayıf Commit Örneği',
          sampleContent:
            'Zayıf: "degisiklik1"\nİyi: "README dosyasına dönem hedefleri ve etkinlik listesi eklendi"',
          deliverable: 'Anlamlı mesajla kaydedilmiş ilk sürüm',
        },
        {
          stepNumber: 4,
          title: 'Yeni Ders Dosyası Ekleme ve Sürüm Geçmişini Görme',
          durationMinutes: 10,
          teacherGuide:
            '"Add file -> Create new file" ile depoya bir Python veya not dosyası ekletin. Ardından "Commits" sekmesine tıklayıp değişiklik geçmişinin nasıl saklandığını gösterin.',
          studentTask:
            'Depoya "notlar/hafta-01.md" adında yeni bir dosya oluşturun (eğik çizgi otomatik klasör açar), dersten öğrendiğiniz 3 bilgiyi yazıp kaydedin ve "History" ekranını inceleyin.',
          sampleLabel: 'Yeni Dosya Yolu ve İçeriği',
          sampleContent:
            'Dosya yolu: notlar/hafta-01.md\nİçerik:\n## 1. Hafta Öğrenme Notları\n- Sürüm kontrolü eski sürümlere dönüş sağlar.\n- Markdown ile düzenli proje dokümanı yazılır.',
          deliverable: 'Klasör yapılı yeni dosya ve commit geçmişi',
        },
        {
          stepNumber: 5,
          title: 'Issue (Görev Kartı) Açma ve Akran İncelemesi',
          durationMinutes: 7,
          teacherGuide:
            'Issues sekmesinin bir proje yapılacaklar listesi gibi çalıştığını gösterin. Öğrencilerden kendi depolarına bir sonraki haftanın görevini açmalarını isteyin.',
          studentTask:
            'Issues sekmesinde "2. Hafta: Python analiz kodunu ekle" başlıklı bir görev açın. Sıra arkadaşınızın deposunu inceleyip README okunabilirliği hakkında kısa bir yorum paylaşın.',
          sampleLabel: 'Örnek Görev Kartı',
          sampleContent:
            'Başlık: 2. Hafta - Python not analiz betiğini yükle\nAçıklama: notlar.py dosyasını ekleyip kullanım adımlarını README içine yaz.',
          deliverable: 'Açık görev kartı ve akran incelemesi',
        },
      ],
    },
  },
  {
    id: 'terminal',
    order: '12',
    name: 'Terminal',
    category: 'kodlama',
    categoryLabel: 'Kodlama ve Geliştirme',
    shortTagline: 'Komut satırı üzerinden hızlı dosya yönetimi, program çalıştırma ve otomasyon',
    overview:
      'Terminal (Komut Satırı Arayüzü), bilgisayarla grafik menüler yerine doğrudan kısa ve net metin komutlarıyla iletişim kurmayı sağlayan; Python, Git ve yapay zeka geliştirme araçlarının temel çalışma merkezidir.',
    features: [
      {
        title: 'Hızlı Klasör ve Dosya Yönetimi',
        description:
          'Birkaç karakterlik komutla klasör oluşturma, taşıma, listeleme ve dosya içeriği görüntüleme işlemlerini saniyeler içinde yapar.',
      },
      {
        title: 'Python ve Geliştirme Araçlarını Çalıştırma',
        description:
          'Yazılan Python betiklerini çalıştırma, sanal ortam (venv) kurma ve gerekli kütüphaneleri yükleme işlemlerini yönetir.',
      },
      {
        title: 'Git ile Doğrudan Sürüm Kontrolü',
        description:
          'Projeleri yerel bilgisayardan GitHub depolarına gönderme, çekme ve durum sorgulama adımlarını tek yerden yürütür.',
      },
      {
        title: 'Tekrarlanabilir ve Hatasız Otomasyon',
        description:
          'Aynı işlem adımlarının her seferinde menülerde aramadan kesin ve tutarlı komutlarla tekrar edilmesini sağlar.',
      },
    ],
    educationUses: [
      'İşletim sistemleri ve dosya hiyerarşisi (dizin ağacı, mutlak/göreli yol) kavramlarının uygulamalı öğretimi',
      'Python, Node.js veya veri bilimi projelerinde bağımlılık kurulumu ve betik çalıştırma',
      'Git ve GitHub derslerinde temel sürüm kontrol komutlarının (status, add, commit) pratiği',
      'Siber güvenlik, ağ temelleri ve sistem yönetimine giriş atölyeleri',
    ],
    teacherBenefits: [
      'Farklı işletim sistemlerinde (Windows PowerShell, macOS, Linux) ortak çalışma mantığını standart komutlarla öğretir.',
      'Öğrencilerin "Dosyam nereye kayboldu?" ve "Programım neden çalışmıyor?" sorunlarını dizin yapısını göstererek kökten çözer.',
      'Çok sayıda öğrenci klasörü veya şablon dosya oluşturma gibi tekrarlı hazırlıkları tek komutla hızlandırır.',
    ],
    studentBenefits: [
      'Bilgisayarın klasör yapısını ve programların arka planda nasıl çalıştığını gerçekten anlamaya başlar.',
      'Siyah komut ekranına karşı duyulan çekingenliği yenerek özgüvenli bir teknik temel kazanır.',
      'Yazılım ve yapay zeka rehberlerindeki kurulum adımlarını korkmadan okuyup uygulayabilir.',
    ],
    activity: {
      title: 'Komut Satırında 5 Dakikada Ders Proje Klasörü Kurma',
      duration: '35 Dakika',
      level: 'Ortaokul Üst, Lise ve Üniversite',
      subjectArea: 'Bilişim Teknolojileri / Bilgisayar Bilimi',
      preparation:
        'Öğrenciler bilgisayarlarında Terminal (macOS/Linux) veya PowerShell (Windows) penceresini açar. Tab tuşuyla otomatik tamamlama özelliği kısaca hatırlatılır.',
      learningOutcome:
        'Öğrenciler fare kullanmadan temel terminal komutlarıyla kendi konumlarını görür, düzenli bir proje klasör ağacı oluşturur, içine Python dosyası yazar ve komut satırından çalıştırır.',
      steps: [
        {
          stepNumber: 1,
          title: 'Nerede Olduğunu ve Neler Olduğunu Görme',
          durationMinutes: 6,
          teacherGuide:
            'Terminali bir binanın içinde yürümeye benzetin: "pwd" şu an hangi odada olduğunuzu, "ls" odadaki eşyaları gösterir.',
          studentTask:
            'Terminalde sırasıyla bulunduğunuz klasör yolunu yazdırın ve içindeki dosya/klasörleri listeleyin.',
          sampleLabel: 'Konum Komutları',
          sampleContent:
            'pwd\nls',
          deliverable: 'Mevcut çalışma dizini ve liste çıktısı',
        },
        {
          stepNumber: 2,
          title: 'Düzenli Proje Klasör Yapısı Oluşturma',
          durationMinutes: 7,
          teacherGuide:
            '"mkdir" (make directory) ve "cd" (change directory) komutlarının İngilizce açılımlarını yazın; böylece ezber değil anlam kurarak öğrenmelerini sağlayın.',
          studentTask:
            '"yz-atolyem" adında ana klasör oluşturun, içine girin ve "veriler" ile "kodlar" adında iki alt klasör açın.',
          sampleLabel: 'Klasör Oluşturma Komutları',
          sampleContent:
            'mkdir yz-atolyem\ncd yz-atolyem\nmkdir veriler kodlar\nls',
          deliverable: 'İki alt klasörlü düzenli proje dizini',
        },
        {
          stepNumber: 3,
          title: 'Komut Satırından Dosya Oluşturma ve Okuma',
          durationMinutes: 8,
          teacherGuide:
            'Fareye dokunmadan bir metin dosyası oluşturup içeriğini ekranda okumanın hızını gösterin.',
          studentTask:
            'Ana klasör içinde kısa bir bilgi dosyası oluşturup içeriğini terminal ekranında okuyun.',
          sampleLabel: 'Dosya Oluşturma ve Okuma',
          sampleContent:
            'echo "Üretken Yapay Zeka Atölyesi - 1. Gün" > not.txt\ncat not.txt',
          deliverable: 'Oluşturulmuş ve terminalde okunmuş not.txt dosyası',
        },
        {
          stepNumber: 4,
          title: 'Python Betiğini Terminalden Çalıştırma',
          durationMinutes: 8,
          teacherGuide:
            'Bir Python dosyasının editör butonu olmadan doğrudan terminal üzerinden nasıl çalıştırıldığını ve parametre alabildiğini gösterin.',
          studentTask:
            'kodlar klasörüne girin, küçük bir merhaba.py dosyası oluşturun ve python3 (veya python) komutuyla çalıştırın.',
          sampleLabel: 'Python Çalıştırma Komutları',
          sampleContent:
            'cd kodlar\necho \'print("Terminalden merhaba, proje hazır!")\' > merhaba.py\npython3 merhaba.py',
          deliverable: 'Terminalden başarıyla çalıştırılan Python betiği',
        },
        {
          stepNumber: 5,
          title: 'Üst Klasöre Dönme ve Komut Geçmişi Pratiği',
          durationMinutes: 6,
          teacherGuide:
            '"cd .." ile bir üst klasöre çıkıldığını, Yukarı Ok tuşunun önceki komutları geri getirdiğini ve "clear" komutunun ekranı temizlediğini uygulatın.',
          studentTask:
            'Bir üst klasöre dönün, Yukarı Ok tuşuyla önceki "ls" komutunu tekrar çalıştırın ve öğrendiğiniz 5 temel komutu kendi cümlelerinizle defterinize özetleyin.',
          sampleLabel: '5 Temel Komut Özeti',
          sampleContent:
            'pwd   -> Bulunduğun yolu gösterir\nls    -> Klasör içeriğini listeler\nmkdir -> Yeni klasör oluşturur\ncd    -> Klasörler arasında gezinir (cd .. bir üst)\nclear -> Terminal ekranını temizler',
          deliverable: '5 komutluk kişisel terminal rehberi',
        },
      ],
    },
  },
];
