/* =========================================================
   ZAYA Dance Festival · SİTE İÇERİĞİ
   Sitedeki bütün metinler, sanatçılar, program, paketler ve
   fiyatlar bu dosyada. Kodla uğraşmadan buradan değiştir.
   (Tarih, isim ve fiyatlar şu an ÖRNEK / yer tutucu.)
   ========================================================= */

window.ZAYA = {
  festival: {
    dates: "22–26 Nisan 2027",
    startISO: "2027-04-22T13:00:00+03:00", // geri sayımın hedefi
    place: "Ölüdeniz · Fethiye",
    venue: "Liberty Lykia",
    airport: "Dalaman Havalimanı",
    instagram: "https://www.instagram.com/zayadancefest/",
    whatsapp: "#",
    email: "info@zayafestival.com",
    currency: "€",
  },

  stats: [
    { value: "4", label: "Gün" },
    { value: "4", label: "Tema gecesi" },
    { value: "36", label: "Sanatçı & Eğitmen" },
    { value: "6", label: "DJ" },
  ],

  styles: ["Bachata", "Bachatazouk", "Lady Style", "Salsa", "Kizomba", "Zouk"],

  // Bir festival günü: fotoğraflı zaman çizelgesi (img: assets/img altındaki görsel)
  day: [
    { time: "10:30", label: "Workshop", text: "Cam salonlarda, Ölüdeniz manzarasına karşı Türkiye'den ve yurt dışından eğitmenlerle dersler.", img: "assets/img/tl2-workshop.jpg" },
    { time: "15:00", label: "Havuz & plaj", text: "Öğleden sonra panoramik havuzlar ve turkuaz plaj. Pool party ve beach social.", img: "assets/img/tl2-plaj.jpg" },
    { time: "19:00", label: "Gün batımı", text: "Güneş Babadağ'ın ardından batarken deniz kenarında sunset social.", img: "assets/img/tl2-sunset.jpg" },
    { time: "22:30", label: "Gece partisi", text: "Balo salonlarında dünyaca ünlü DJ'lerle sabaha kadar sosyal dans.", img: "assets/img/tl2-party.jpg" },
  ],

  // Atmosfer kareleri: fotoğrafı olmayan sanatçı / DJ / okul kartlarının zemini (kişi portresi değil)
  scenes: {
    dance: ["assets/img/scene-01.jpg", "assets/img/scene-02.jpg", "assets/img/scene-03.jpg", "assets/img/scene-04.jpg", "assets/img/scene-07.jpg", "assets/img/scene-08.jpg"],
    stage: ["assets/img/scene-06.jpg", "assets/img/scene-15.jpg", "assets/img/scene-08.jpg", "assets/img/scene-03.jpg"],
    place: ["assets/img/scene-09.jpg", "assets/img/scene-10.jpg", "assets/img/scene-11.jpg", "assets/img/scene-12.jpg", "assets/img/scene-13.jpg", "assets/img/scene-14.jpg", "assets/img/scene-16.jpg", "assets/img/scene-09.jpg"],
  },

  // Pistten kareler: Instagram videoları (orijinal kalite). Ortadaki yüklenir, diğerleri sadece kapak resmi.
  reels: [
    {"src": "assets/video/reels/reel-04.mp4", "poster": "assets/img/reels/reel-04.jpg", "title": "Liberty Lykia'da gün batımı", "handles": [], "cat": "oludeniz"},
    {"src": "assets/video/reels/reel-18.mp4", "poster": "assets/img/reels/reel-18.jpg", "title": "Il tramonto, la nostra bachata", "handles": ["andreaysilvia_official"], "cat": "oludeniz"},
    {"src": "assets/video/reels/reel-07.mp4", "poster": "assets/img/reels/reel-07.jpg", "title": "Kelimelere sığmayan dans", "handles": [], "cat": "sosyal"},
    {"src": "assets/video/reels/reel-24.mp4", "poster": "assets/img/reels/reel-24.jpg", "title": "Golden Hour", "handles": ["gintare_malinauskaite"], "cat": "oludeniz"},
    {"src": "assets/video/reels/reel-09.mp4", "poster": "assets/img/reels/reel-09.jpg", "title": "Jack & Jill · Fethiye etabı", "handles": ["jackandjillworldleague"], "cat": "sosyal"},
    {"src": "assets/video/reels/reel-16.mp4", "poster": "assets/img/reels/reel-16.jpg", "title": "Venezuela ve Kolombiya pistte", "handles": [], "cat": "sosyal"},
    {"src": "assets/video/reels/reel-05.mp4", "poster": "assets/img/reels/reel-05.jpg", "title": "Gün batımında dans", "handles": [], "cat": "oludeniz"},
    {"src": "assets/video/reels/reel-22.mp4", "poster": "assets/img/reels/reel-22.jpg", "title": "Quimbara at Fethiye", "handles": [], "cat": "sosyal"},
    {"src": "assets/video/reels/reel-10.mp4", "poster": "assets/img/reels/reel-10.jpg", "title": "Marvin & Gintare workshop", "handles": ["marvin_gintare_bachata"], "cat": "workshop"},
    {"src": "assets/video/reels/reel-17.mp4", "poster": "assets/img/reels/reel-17.jpg", "title": "Bongo solosu", "handles": ["seref.ozdance"], "cat": "sosyal"},
    {"src": "assets/video/reels/reel-15.mp4", "poster": "assets/img/reels/reel-15.jpg", "title": "Plajda mola", "handles": [], "cat": "oludeniz"},
    {"src": "assets/video/reels/reel-21.mp4", "poster": "assets/img/reels/reel-21.jpg", "title": "Manzaraya karşı mini koreografi", "handles": ["smyraydemir"], "cat": "workshop"},
    {"src": "assets/video/reels/reel-11.mp4", "poster": "assets/img/reels/reel-11.jpg", "title": "Bachata Talks · 1", "handles": [], "cat": "sohbet"},
    {"src": "assets/video/reels/reel-06.mp4", "poster": "assets/img/reels/reel-06.jpg", "title": "Tempo check", "handles": [], "cat": "workshop"},
    {"src": "assets/video/reels/reel-19.mp4", "poster": "assets/img/reels/reel-19.jpg", "title": "Learn it, feel it, dance it", "handles": [], "cat": "workshop"},
    {"src": "assets/video/reels/reel-20.mp4", "poster": "assets/img/reels/reel-20.jpg", "title": "Mamacita", "handles": ["yagmuruysakdancecompany"], "cat": "workshop"},
    {"src": "assets/video/reels/reel-26.mp4", "poster": "assets/img/reels/reel-26.jpg", "title": "Sürpriz final", "handles": [], "cat": "oludeniz"},
    {"src": "assets/video/reels/reel-12.mp4", "poster": "assets/img/reels/reel-12.jpg", "title": "Bachata Talks · 2", "handles": [], "cat": "sohbet"},
    {"src": "assets/video/reels/reel-25.mp4", "poster": "assets/img/reels/reel-25.jpg", "title": "Şarkının içinde kaybolmak", "handles": ["canyigitdance"], "cat": "workshop"},
    {"src": "assets/video/reels/reel-29.mp4", "poster": "assets/img/reels/reel-29.jpg", "title": "Salsa Shine", "handles": [], "cat": "workshop"},
    {"src": "assets/video/reels/reel-30.mp4", "poster": "assets/img/reels/reel-30.jpg", "title": "Türkiye", "handles": [], "cat": "oludeniz"},
    {"src": "assets/video/reels/reel-27.mp4", "poster": "assets/img/reels/reel-27.jpg", "title": "Cantinero, una copa más", "handles": [], "cat": "oludeniz"},
    {"src": "assets/video/reels/reel-28.mp4", "poster": "assets/img/reels/reel-28.jpg", "title": "Amnesia · Dalvin La Melodia", "handles": [], "cat": "workshop"},
    {"src": "assets/video/reels/reel-13.mp4", "poster": "assets/img/reels/reel-13.jpg", "title": "Bachata Talks · 3", "handles": [], "cat": "sohbet"},
    {"src": "assets/video/reels/reel-08.mp4", "poster": "assets/img/reels/reel-08.jpg", "title": "Zaya ekibi bu sefer sahada", "handles": [], "cat": "oludeniz"},
    {"src": "assets/video/reels/reel-23.mp4", "poster": "assets/img/reels/reel-23.jpg", "title": "Pistin en tatlı anı", "handles": [], "cat": "oludeniz"},
    {"src": "assets/video/reels/reel-14.mp4", "poster": "assets/img/reels/reel-14.jpg", "title": "Bachata Talks · 4", "handles": [], "cat": "sohbet"},
    {"src": "assets/video/reels/reel-01.mp4", "poster": "assets/img/reels/reel-01.jpg", "title": "Social Salsa Dancers", "handles": ["atlasokudan", "badeguleryuz"], "cat": "sosyal"},
    {"src": "assets/video/reels/reel-02.mp4", "poster": "assets/img/reels/reel-02.jpg", "title": "Social Salsa Dancers", "handles": ["ege_donmez_", "diilaycetin"], "cat": "sosyal"},
    {"src": "assets/video/reels/reel-03.mp4", "poster": "assets/img/reels/reel-03.jpg", "title": "Social Bachata Dancers", "handles": ["pinuzzoagua", "stella_petrarca_dancer"], "cat": "sosyal"},
  ],

  reelInstagram: "zayadancefest",

  // Giriş galerisi: mozaik (ilki büyük). Fotoğraflar libertyhotels.com
  gallery: [
    { img: "assets/img/otel/havuz-havadan.jpg", label: "Liberty Lykia, Ölüdeniz" },
    { img: "assets/img/otel/havuz-gun-batimi.jpg", label: "Gün batımında havuz" },
    { img: "assets/img/otel/restoran.jpg", label: "Deniz manzaralı restoran" },
    { img: "assets/img/otel/deniz-masa.jpg", label: "Koyda bir masa" },
    { img: "assets/img/rooms/deluxe-deniz-manzarali-standart-oda.jpg", label: "Odalar" },
  ],

  // Liberty Lykia oda tipleri (görseller: libertyhotels.com)
  rooms: [
    { name: "Standart Oda", view: "Bahçe manzaralı", m2: 24, img: "assets/img/rooms/standart-oda-bahce-manzarali.jpg" },
    { name: "Deluxe Oda", view: "Bahçe manzaralı", m2: 35, img: "assets/img/rooms/deluxe-bahce-manzarali-standart-oda.jpg" },
    { name: "Deluxe Oda", view: "Kısmi deniz manzaralı", m2: 35, img: "assets/img/rooms/deluxe-kismi-deniz-manzarali-oda.jpg" },
    { name: "Deluxe Oda", view: "Deniz manzaralı", m2: 36, img: "assets/img/rooms/deluxe-deniz-manzarali-standart-oda.jpg" },
    { name: "Deluxe Jakuzili Oda", view: "Deniz manzaralı", m2: 36, img: "assets/img/rooms/deluxe-deniz-manzarali-jakuzili-oda.jpg" },
  ],

  /* Sanatçılar: yeni biri gelince listeye bir satır ekle, site onu doğru sıraya kendisi koyar.
     tier:   "headliner" (baş sanatçı) · "artist" (eğitmen) · "dj" · "school" (okul sahibi) · "surprise" (henüz açıklanmadı)
     styles: kartta gösterilecek dans stilleri · origin: ülke · bio: kısa tanıtım · instagram: kullanıcı adı
     DEMO: isimler ve workshoplar TR Bachata Congress programından alındı. */
  artists: [
    { name: "Mayra & Michael", tier: "headliner", styles: ["Bachata"], origin: "", photo: "assets/artists/j-michael-mayra.webp" },
    {
      name: "Andrea & Silvia", tier: "headliner", styles: ["Bachata"], origin: "",
      bio: "Dünya bachata şampiyonları Andrea ve Silvia, Extravagance Dance School’un sanat yönetmenliğini birlikte yürütüyor.",
      headroom: 11, photo: "assets/artists/j-andrea-silvia.webp",
      video: "assets/video/artists/andrea-silvia.mp4",
      instagram: "andreaysilvia_official"
    },
    { name: "Can & Ira", tier: "headliner", styles: ["Bachatazouk"], origin: "", headroom: 3, photo: "assets/artists/can-irina.jpg" },
    { name: "Marvin & Gintare", tier: "headliner", styles: ["Bachata"], origin: "", headroom: 24, photo: "assets/artists/j-marvin-gintare.webp" },
    { name: "Hasrat & Diana", tier: "headliner", styles: ["Bachata"], origin: "", headroom: 12, photo: "assets/artists/j-hasrat-diana.webp" },
    { name: "Nervif & Mireia", tier: "headliner", styles: ["Bachata"], origin: "", headroom: 12, photo: "assets/artists/j-nervin-miereia.webp" },
    { name: "Aylin & David", tier: "headliner", styles: ["Bachata"], origin: "", headroom: 10, photo: "assets/artists/j-david-aylin.webp" },
    { name: "Andrés & Ekaterina", tier: "headliner", styles: ["Bachata"], origin: "", photo: "assets/artists/j-andreas-katrina.webp" },
    { name: "Kristina Žaper", tier: "headliner", styles: ["Bachata"], origin: "", photo: "assets/artists/j-kristina.webp" },
    { name: "Azael", tier: "headliner", styles: ["Bachatazouk"], origin: "", photo: "assets/artists/j-aza-salazar.webp" },
    { name: "Marvin Ramos", tier: "headliner", styles: ["Bachata"], origin: "", photo: "assets/artists/j-marvin-ramos.webp" },
    { name: "Adrian Oliver", tier: "artist", styles: ["Bachata"], origin: "", photo: "assets/artists/sanatci-01.jpg" },
    { name: "Alize & Eser", tier: "artist", styles: ["Bachata"], origin: "", photo: "assets/artists/sanatci-02.jpg" },
    { name: "Anastasiya", tier: "artist", styles: ["Lady Style"], origin: "", photo: "assets/artists/sanatci-03.jpg" },
    { name: "Anıl Sezgin", tier: "artist", styles: ["Bachata"], origin: "", photo: "assets/artists/sanatci-04.jpg" },
    { name: "Batu & Sude", tier: "artist", styles: ["Bachata"], origin: "", photo: "assets/artists/sanatci-05.jpg" },
    { name: "Batuhan & Gülnihal", tier: "artist", styles: ["Bachata"], origin: "", photo: "assets/artists/sanatci-06.jpg" },
    { name: "Başak Toprak", tier: "artist", styles: ["Lady Style"], origin: "", photo: "assets/artists/sanatci-07.jpg" },
    { name: "Beytu & Daria", tier: "artist", styles: ["Bachata"], origin: "", photo: "assets/artists/sanatci-08.jpg" },
    { name: "Büşra Yaşlı", tier: "artist", styles: ["Lady Style"], origin: "", photo: "assets/artists/sanatci-09.jpg" },
    { name: "Ceren Yaman", tier: "artist", styles: ["Lady Style"], origin: "", photo: "assets/artists/sanatci-10.jpg" },
    { name: "Ecem Akbaba", tier: "artist", styles: ["Lady Style"], origin: "", photo: "assets/artists/sanatci-11.jpg" },
    { name: "Görkem Çitim", tier: "artist", styles: ["Bachata"], origin: "", photo: "assets/artists/mayra.jpg" },
    { name: "Gülden Melek", tier: "artist", styles: ["Lady Style"], origin: "", photo: "assets/artists/andrea-sil.jpg" },
    { name: "Kerem & Sude", tier: "artist", styles: ["Bachatazouk"], origin: "", photo: "assets/artists/can-irina.jpg" },
    { name: "Marta Lipska", tier: "artist", styles: ["Lady Style"], origin: "", photo: "assets/artists/ali.jpg" },
    { name: "Onur Alp Sancaktar", tier: "artist", styles: ["Bachata"], origin: "", photo: "assets/artists/can-betul.jpg" },
    { name: "Soreş Yörük", tier: "artist", styles: ["Bachata"], origin: "", photo: "assets/artists/j-michael-mayra.webp" },
    { name: "Sude Kaya", tier: "artist", styles: ["Lady Style"], origin: "", photo: "assets/artists/j-marvin-gintare.webp" },
    { name: "Tamir & Anastasiya", tier: "artist", styles: ["Bachata"], origin: "", photo: "assets/artists/j-hasrat-diana.webp" },
    { name: "Timuçin Çakıroğlu", tier: "artist", styles: ["Bachata"], origin: "", photo: "assets/artists/j-david-aylin.webp" },
    { name: "Umut & Berna", tier: "artist", styles: ["Bachata"], origin: "", photo: "assets/artists/j-kristina.webp" },
    { name: "Yasin & Merve", tier: "artist", styles: ["Bachatazouk"], origin: "", photo: "assets/artists/j-aza-salazar.webp" },
    { name: "Yağmur Uysak", tier: "artist", styles: ["Lady Style"], origin: "", photo: "assets/artists/j-marvin-ramos.webp" },
    { name: "Ali", tier: "artist", styles: ["Salsa"], origin: "", headroom: 0, photo: "assets/artists/ali.jpg" },
    { name: "Can & Betül", tier: "artist", styles: ["Bachata"], origin: "", headroom: 12, photo: "assets/artists/can-betul.jpg" },
    // DEMO: DJ'ler (fotoğraflar temsili)
    { name: "DJ Mertcan", tier: "dj", styles: ["Salsa · Bachata"], origin: "", photo: "assets/artists/j-andreas-katrina.webp" },
    { name: "DJ Selin", tier: "dj", styles: ["Kizomba · Urban Kiz"], origin: "", photo: "assets/artists/j-nervin-miereia.webp" },
    { name: "DJ Kaan", tier: "dj", styles: ["Bachata"], origin: "", photo: "assets/artists/j-andrea-silvia.webp" },
    { name: "DJ Elif", tier: "dj", styles: ["Zouk"], origin: "", photo: "assets/artists/sanatci-01.jpg" },
    { name: "DJ Bora", tier: "dj", styles: ["Salsa · Timba"], origin: "", photo: "assets/artists/sanatci-02.jpg" },
    { name: "DJ Nil", tier: "dj", styles: ["Bachata · Kizomba"], origin: "", photo: "assets/artists/sanatci-03.jpg" },
    { name: "Yakında açıklanacak", tier: "surprise", styles: [], origin: "", photo: "assets/artists/sanatci-02.jpg" },
    { name: "Yakında açıklanacak", tier: "surprise", styles: [], origin: "", photo: "assets/artists/sanatci-03.jpg" },
    { name: "Yakında açıklanacak", tier: "surprise", styles: [], origin: "", photo: "assets/artists/sanatci-04.jpg" },
    { name: "Yakında açıklanacak", tier: "surprise", styles: [], origin: "", photo: "assets/artists/sanatci-05.jpg" },
    { name: "Yakında açıklanacak", tier: "surprise", styles: [], origin: "", photo: "assets/artists/sanatci-06.jpg" },
    { name: "Yakında açıklanacak", tier: "surprise", styles: [], origin: "", photo: "assets/artists/sanatci-07.jpg" },
    { name: "Yakında açıklanacak", tier: "surprise", styles: [], origin: "", photo: "assets/artists/sanatci-09.jpg" },
    { name: "Yakında açıklanacak", tier: "surprise", styles: [], origin: "", photo: "assets/artists/sanatci-10.jpg" },
    { name: "Yakında açıklanacak", tier: "surprise", styles: [], origin: "", photo: "assets/artists/sanatci-11.jpg" },
  ],

  // DEMO: katılımcı okullar (temsili liste)
  schools: [
    { name: "Bachata Studio İstanbul", city: "İstanbul" }, { name: "Latin Ritim Dans Akademi", city: "İstanbul" },
    { name: "Sensual Dance House", city: "İstanbul" }, { name: "Ankara Latin Dans Merkezi", city: "Ankara" },
    { name: "Başkent Bachata", city: "Ankara" }, { name: "İzmir Salsa & Bachata", city: "İzmir" },
    { name: "Ege Dans Atölyesi", city: "İzmir" }, { name: "Antalya Latin Dance", city: "Antalya" },
    { name: "Fethiye Dans Evi", city: "Muğla" }, { name: "Bodrum Dance Club", city: "Muğla" },
    { name: "Bursa Latin Akademi", city: "Bursa" }, { name: "Eskişehir Dans Okulu", city: "Eskişehir" },
    { name: "Adana Ritim Dans", city: "Adana" }, { name: "Mersin Latin Dans", city: "Mersin" },
    { name: "Kocaeli Bachata Club", city: "Kocaeli" }, { name: "Trabzon Dans Akademi", city: "Trabzon" },
  ],

  // Program. Workshop: { time, end, artist, title, place, level } · Diğerleri: { time, end, title, place, type }
  // type: "Workshop" | "Parti" | "Show" | "Sosyal" · DEMO: workshoplar TR Bachata Congress programından
  schedule: [
    { day: "Perşembe", num: "22", month: "Nisan", date: "22 Nis",
      items: [
        {"id": "x-2026-11-05-0", "time": "13:00", "end": "14:30", "title": "Otele giriş & bileklik teslimi", "place": "Lobi", "type": "Sosyal"},
        {"id": "w15", "time": "15:00", "end": "15:50", "artist": "Alize & Eser", "title": "Bachata Partnerwork", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w1", "time": "16:00", "end": "16:50", "artist": "Gülden Melek", "title": "Bachata Ladies Styling Musicality", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w0", "time": "17:00", "end": "17:50", "artist": "Yağmur Uysak", "title": "Bachata Ladies Styling", "place": "Salon A", "type": "Workshop", "level": "Orta"},
        {"id": "custom-1793788424944-4ok238", "time": "18:00", "end": "18:50", "artist": "Anıl Sezgin", "title": "Bachata Partnerwork", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "x-2026-11-05-1", "time": "19:30", "end": "21:00", "title": "Hoş geldin sunset social", "place": "Panorama Havuz", "type": "Sosyal"},
        {"id": "x-2026-11-05-2", "time": "23:00", "end": "04:00", "title": "Bad Taste Party", "place": "Balo Salonu", "type": "Parti"}
      ] },
    { day: "Cuma", num: "23", month: "Nisan", date: "23 Nis",
      items: [
        {"id": "custom-1793729737770-olt1u9", "time": "10:00", "end": "10:50", "artist": "Büşra Yaşlı", "title": "Bachata Ladies Styling", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "timucin-cakir", "time": "10:00", "end": "10:50", "artist": "Timuçin Çakıroğlu", "title": "Fusion Bachata Footwork", "place": "Salon B", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w3", "time": "11:00", "end": "11:50", "artist": "Marvin & Gintare", "title": "Bachata Fusion Sensual", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w10", "time": "11:00", "end": "11:50", "artist": "Batuhan & Gülnihal", "title": "Fusion Bachata Partnerwork", "place": "Salon B", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w4", "time": "12:00", "end": "12:50", "artist": "Mayra & Michael", "title": "Beyond Bachata (Connection & Creativity)", "place": "Salon A", "type": "Workshop", "level": "Açık seviye"},
        {"id": "w11", "time": "12:00", "end": "12:50", "artist": "Tamir & Anastasiya", "title": "Bachata Partnerwork", "place": "Salon B", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "x-2026-11-06-0", "time": "13:00", "end": "14:00", "title": "Öğle arası", "place": "Restoran", "type": "Sosyal"},
        {"id": "w2", "time": "14:00", "end": "14:50", "artist": "Hasrat & Diana", "title": "Bachata Partnerwork & Arm Creativity", "place": "Salon A", "type": "Workshop", "level": "Orta–İleri"},
        {"id": "w6", "time": "14:00", "end": "14:50", "artist": "Nervif & Mireia", "title": "BachaBOOM (Bachata Shine)", "place": "Salon B", "type": "Workshop", "level": "Orta"},
        {"id": "w33", "time": "15:00", "end": "15:50", "artist": "Marta Lipska", "title": "Bachata Ladies Styling", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w13", "time": "15:00", "end": "15:50", "artist": "Umut & Berna", "title": "Bachata Musicality Partnerwork", "place": "Salon B", "type": "Workshop", "level": "İleri"},
        {"id": "w37", "time": "16:00", "end": "16:50", "artist": "Azael", "title": "MAS Bachazouk — Partnerwork", "place": "Salon A", "type": "Workshop", "level": "Orta–İleri"},
        {"id": "yasin-sirma", "time": "16:00", "end": "16:50", "artist": "Yasin & Merve", "title": "Bachatazouk", "place": "Salon B", "type": "Workshop", "level": "Başlangıç"},
        {"id": "w9", "time": "17:00", "end": "17:50", "artist": "Can & Ira", "title": "Bachatazouk", "place": "Salon A", "type": "Workshop", "level": "İleri"},
        {"id": "gorkem-citim", "time": "17:00", "end": "17:50", "artist": "Görkem Çitim", "title": "Bachata Combination", "place": "Salon B", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w7", "time": "18:00", "end": "18:50", "artist": "Andrés & Ekaterina", "title": "Bachata Partnerwork", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w8", "time": "18:00", "end": "18:50", "artist": "Onur Alp Sancaktar", "title": "Urban Reggaeton", "place": "Salon B", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "x-2026-11-06-1", "time": "19:30", "end": "21:00", "title": "Beach social", "place": "Plaj", "type": "Sosyal"},
        {"id": "x-2026-11-06-2", "time": "23:00", "end": "04:00", "title": "Rock'n'Roll Night", "place": "Balo Salonu", "type": "Parti"}
      ] },
    { day: "Cumartesi", num: "24", month: "Nisan", date: "24 Nis",
      items: [
        {"id": "w16", "time": "10:00", "end": "10:50", "artist": "Hasrat & Diana", "title": "Bachata Partnerwork & Connection", "place": "Salon A", "type": "Workshop", "level": "Orta–İleri"},
        {"id": "custom-1793467878278-3gc10w", "time": "10:00", "end": "10:50", "artist": "Ceren Yaman", "title": "Bachata Ladies Styling", "place": "Salon B", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w29", "time": "11:00", "end": "11:50", "artist": "Andrés & Ekaterina", "title": "Bachata Partnerwork", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w26", "time": "11:00", "end": "11:50", "artist": "Kristina Žaper", "title": "Active vs Passive Arm Styling", "place": "Salon B", "type": "Workshop", "level": "Açık seviye"},
        {"id": "w32", "time": "12:00", "end": "12:50", "artist": "Anastasiya", "title": "Bachata Ladies Styling", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w17", "time": "12:00", "end": "12:50", "artist": "Onur Alp Sancaktar", "title": "Bachata Sensual", "place": "Salon B", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "x-2026-11-07-0", "time": "13:00", "end": "14:00", "title": "Öğle arası", "place": "Restoran", "type": "Sosyal"},
        {"id": "w19", "time": "14:00", "end": "14:50", "artist": "Andrea & Silvia", "title": "Sensual Bachata", "place": "Salon A", "type": "Workshop", "level": "Orta–İleri"},
        {"id": "w28", "time": "14:00", "end": "14:50", "artist": "Aylin & David", "title": "Bachata Fusion", "place": "Salon B", "type": "Workshop", "level": "Orta"},
        {"id": "w20", "time": "15:00", "end": "15:50", "artist": "Marvin & Gintare", "title": "Bachata Fusion Sensual", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w27", "time": "15:00", "end": "15:50", "artist": "Adrian Oliver", "title": "Bachata Shine Fusion Mood", "place": "Salon B", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w21", "time": "16:00", "end": "16:50", "artist": "Nervif & Mireia", "title": "Bachata Partnerwork", "place": "Salon A", "type": "Workshop", "level": "Orta"},
        {"id": "w30", "time": "16:00", "end": "16:50", "artist": "Azael", "title": "Bachazouk Social Moves — Partnerwork", "place": "Salon B", "type": "Workshop", "level": "Açık seviye"},
        {"id": "w18", "time": "17:00", "end": "17:50", "artist": "Mayra & Michael", "title": "M&M Bachata Style", "place": "Salon A", "type": "Workshop", "level": "İleri"},
        {"id": "custom-1793473907780-cw2yyd", "time": "17:00", "end": "17:50", "artist": "Can & Ira", "title": "Bachatazouk", "place": "Salon B", "type": "Workshop", "level": "İleri"},
        {"id": "w14", "time": "18:00", "end": "18:50", "artist": "Beytu & Daria", "title": "Bachata Partnerwork", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w24", "time": "18:00", "end": "18:50", "artist": "Batu & Sude", "title": "Bachata Musicality", "place": "Salon B", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "x-2026-11-07-1", "time": "19:30", "end": "21:00", "title": "Sunset social", "place": "Panorama Havuz", "type": "Sosyal"},
        {"id": "x-2026-11-07-2", "time": "22:00", "end": "23:00", "title": "Artist show gecesi", "place": "Anfi Tiyatro", "type": "Show"},
        {"id": "x-2026-11-07-3", "time": "23:30", "end": "05:00", "title": "Golden Rush", "place": "Balo Salonu", "type": "Parti"}
      ] },
    { day: "Pazar", num: "25", month: "Nisan", date: "25 Nis",
      items: [
        {"id": "basak-toprak", "time": "10:00", "end": "10:50", "artist": "Başak Toprak", "title": "Ladies / Body Isolation Shine", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "w34", "time": "11:00", "end": "11:50", "artist": "Kristina Žaper", "title": "Bachata Pura: Hips Don’t Lie", "place": "Salon A", "type": "Workshop", "level": "Orta"},
        {"id": "w12", "time": "12:00", "end": "12:50", "artist": "Soreş Yörük", "title": "Partnerwork", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "x-2026-11-08-0", "time": "13:00", "end": "15:00", "title": "Jack & Jill yarışması", "place": "Balo Salonu", "type": "Show"},
        {"id": "w35", "time": "14:00", "end": "14:50", "artist": "Andrea & Silvia", "title": "Acrobatic Class", "place": "Salon A", "type": "Workshop", "level": "Açık seviye"},
        {"id": "x-2026-11-08-1", "time": "15:00", "end": "18:00", "title": "Pool party", "place": "Panorama Havuz", "type": "Parti"},
        {"id": "w36", "time": "15:00", "end": "15:50", "artist": "Adrian Oliver", "title": "Salsa Shine Body Movement", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "custom-1793703363103-203u09", "time": "16:00", "end": "16:50", "artist": "Ecem Akbaba", "title": "Bachata Ladies Styling", "place": "Salon A", "type": "Workshop", "level": "Başlangıç"},
        {"id": "w23", "time": "17:00", "end": "17:50", "artist": "Kerem & Sude", "title": "Bachatazouk Social Combo", "place": "Salon A", "type": "Workshop", "level": "Orta"},
        {"id": "custom-1793788445277-yu4hoj", "time": "18:00", "end": "18:50", "artist": "Sude Kaya", "title": "Bachata Ladies Styling", "place": "Salon A", "type": "Workshop", "level": "Tüm seviyeler"},
        {"id": "x-2026-11-08-2", "time": "23:00", "end": "04:00", "title": "Rio Carnaval Night", "place": "Balo Salonu", "type": "Parti"}
      ] },
    { day: "Pazartesi", num: "26", month: "Nisan", date: "26 Nis",
      items: [
        {"id": "x-mon-0", "time": "09:00", "end": "11:00", "title": "Veda kahvaltısı", "place": "Ana Restoran", "type": "Sosyal"},
        {"id": "x-mon-1", "time": "12:00", "end": "", "title": "Odadan çıkış (check-out)", "place": "Lobi", "type": "Sosyal"},
        {"id": "x-mon-2", "time": "12:30", "end": "", "title": "Dalaman Havalimanı transferleri", "place": "Lobi önü", "type": "Sosyal"}
      ] }
  ],

  // Jack & Jill yarışması
  jackjill: {
    when: "25 Nisan Pazar · 13:00", place: "Balo Salonu", deadline: "Son kayıt: Pazar 12:00",
    app: "Salsa Magazin",
    ios: "https://apps.apple.com/tr/app/salsa-magazin/id6739822437",
    android: "https://play.google.com/store/apps/details?id=com.kayafatih.dev.salsamagazin",
    steps: ["Uygulamayı indir, sağ alttaki profilden e-postanla giriş yap.", "Ana sayfada Amatör ya da Profesyonel alanını seç, “Kayıt Ol”a bas ve formu doldur.", "Sistemin verdiği sırt numaranı lobideki kayıt masasından al."],
  },

  // Gece partileri: tema ve dress code
  parties: [
    { day: "Perşembe", name: ["Bad Taste", "Party"], color: "#C8F03C", dress: "Renk uyumsuzlukları, sıra dışı kombinler, abartılı aksesuarlar.", img: "assets/img/night-badtaste.webp", motto: "Kuralları boz, gecenin sahibi ol." },
    { day: "Cuma", name: ["Rock'n'Roll", "Night"], color: "#FF4B4B", dress: "Siyah, deri, denim ve rock stil detayları.", img: "assets/img/night-rock.webp", motto: "Rock ruhunu pistte göster." },
    { day: "Cumartesi", name: ["Golden", "Rush"], color: "#F5C451", dress: "Altın, siyah ve ışıltılı detaylar.", img: "assets/img/night-golden.webp", motto: "Geceyi altına çevir." },
    { day: "Pazar", name: ["Rio Carnaval", "Night"], color: "#2DE0D0", dress: "Canlı renkler, tropikal esintiler ve karnaval teması.", img: "assets/img/night-rio.webp", motto: "Karnaval ruhunu hisset." },
  ],


  // Paketler: festival bileti + her şey dahil konaklama, KİŞİ BAŞI fiyat
  nights: [3, 4],
  packages: [
    {
      name: "İkili Oda", icon: "sea",
      room: "2 kişilik oda · bahçe manzaralı",
      guests: "Maks. 2 kişi · tek gelene oda arkadaşı",
      min: 1, max: 2, match: true, transfer: true,
      rooms: [{ label: "İkili", room: "2 kişilik oda · bahçe manzaralı", img: "assets/img/rooms/standart-oda-bahce-manzarali.jpg", add: 0 }],
      price: { 3: 449, 4: 559 },
      features: ["Full festival pass", "Her şey dahil konaklama", "Odayı sadece 2 kişi paylaşır", "Havalimanı transferi isteğe bağlı"],
    },
    {
      name: "Üçlü Oda", icon: "group",
      room: "3 kişilik geniş deluxe oda",
      guests: "Maks. 3 kişi · en uygun fiyat",
      min: 1, max: 3, match: true, transfer: true,
      rooms: [{ label: "Üçlü", room: "3 kişilik geniş deluxe oda", img: "assets/img/rooms/deluxe-bahce-manzarali-standart-oda.jpg", add: 0 }],
      price: { 3: 399, 4: 499 },
      featured: true, badge: "En uygun fiyat",
      features: ["Full festival pass", "Her şey dahil konaklama", "Arkadaş grubu için ideal", "Havalimanı transferi isteğe bağlı"],
    },
    {
      name: "Couple", icon: "couple",
      room: "Çiftlere özel oda · çift kişilik yatak",
      guests: "",
      min: 2, max: 2, transfer: true,
      rooms: [
        { label: "Standart", room: "Çiftlere özel · standart oda · çift kişilik yatak", img: "assets/img/rooms/standart-oda-bahce-manzarali.jpg", add: 0 },
        { label: "Sea View", room: "Çiftlere özel · deniz manzaralı deluxe oda", img: "assets/img/rooms/deluxe-deniz-manzarali-standart-oda.jpg", add: 60 },
        { label: "Jakuzili", room: "Çiftlere özel · jakuzili, deniz manzaralı oda", img: "assets/img/rooms/deluxe-deniz-manzarali-jakuzili-oda.jpg", add: 120 },
      ],
      price: { 3: 449, 4: 559 },
      features: ["Full festival pass", "Her şey dahil konaklama", "Odanı seç: standart, sea view, jakuzili", "Havalimanı transferi isteğe bağlı"],
    },
  ],
  // Referans kodları: kodu giren %10 indirim alır, bilette "Referans" olarak dansçının adı görünür.
  // Yeni dansçı eklemek için bir satır ekle: KOD: { name: "Ad", off: 10 },
  refCodes: {
    ZAFER10: { name: "Zafer", off: 10 },
    AYSE10: { name: "Ayşe", off: 10 },
    MERT10: { name: "Mert", off: 10 },
  },
  // Havalimanı transferi (Dalaman, gidiş-dönüş), kişi başı ekstra
  transfer: 40,
  // Paket karşılaştırma tablosu (✓ = var, — = yok)
  compare: {
    rows: ["Full festival pass", "Her şey dahil konaklama", "Odada kaç kişi", "Yatak", "Oda seçimi", "Havalimanı transferi"],
    values: {
      "İkili Oda": ["✓", "✓", "En fazla 2", "İki ayrı yatak", "—", "+€40"],
      "Üçlü Oda": ["✓", "✓", "En fazla 3", "Üç ayrı yatak", "—", "+€40"],
      "Couple": ["✓", "✓", "2 (sadece çift)", "Çift kişilik", "Standart / Sea View / Jakuzili", "+€40"],
    },
  },
  passOnly: { name: "Sadece Festival Pass", price: 189, note: "Konaklama dışarıda olanlar için: tüm workshoplar ve partiler." },

  // Festival haritası (şematik). x / y: haritadaki konum (0–100)
  zones: [
    { n: 1, name: "Kongre Merkezi", use: "Workshoplar", x: 64, y: 22 },
    { n: 2, name: "Balo Salonu", use: "Gece partileri & show", x: 80, y: 40 },
    { n: 3, name: "Panorama Havuz", use: "Sunset social & pool party", x: 46, y: 52 },
    { n: 4, name: "Plaj", use: "Beach social", x: 22, y: 78 },
    { n: 5, name: "Lobi", use: "Kayıt & bileklik", x: 70, y: 62 },
    { n: 6, name: "Oda blokları", use: "Konaklama", x: 36, y: 28 },
  ],

  faq: [
    { q: "Partnerle mi gelmem gerekiyor?", a: "Tek başına veya partnerinle katılabilirsin. Workshoplarda partner değişimi yapılır." },
    { q: "Tek geliyorum, odamı paylaşabilir miyim?", a: "Evet. İkili ya da Üçlü Oda'yı tek kişi olarak seçebilirsin. Boş yataklara aynı odayı seçen başka dansçıları biz eşleştiririz, fiyatın değişmez." },
    { q: "Çocuğumla gelebilir miyim?", a: "Evet. Liberty Lykia'nın çocuk kulübü ve çocuk plajı var; sen dans ederken çocuğun da tatil yapar. Çocuk fiyatları için bize yaz." },
    { q: "Fiyata neler dahil?", a: "Tüm paketlerde festival pass ve her şey dahil konaklama var. Dalaman Havalimanı transferini kayıt sırasında kişi başı €40'a ekleyebilirsin." },
    { q: "İade ve isim değişikliği?", a: "Festivalden 45 gün öncesine kadar iade, sonrasında isim değişikliği yapılabilir. Detaylar mesafeli satış sözleşmesinde." },
  ],
};
