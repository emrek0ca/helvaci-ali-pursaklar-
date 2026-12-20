// Tüm işletme bilgileri burada. Satıştan sonra işletmeyle teyit edip güncelle.
export const site = {
  name: 'Helvacı Ali',
  branch: 'Pursaklar',
  instagram: 'https://www.instagram.com/helvaciali.pursaklar/',
  instagramHandle: '@helvaciali.pursaklar',
  address: {
    street: 'Şehit Ahmet Edem Caddesi',
    // Kaynaklar kapı numarasında ayrışıyor (13/F ve 14). Teyit edince ekle.
    number: '',
    district: 'Saray Cumhuriyet Mahallesi',
    city: 'Pursaklar / Ankara',
  },
  // Kaynaklarda iki farklı numara var. İşletmeden teyit edip yaz.
  // Boş kaldıkça "Ara" ve "WhatsApp" düğmeleri gizlenir.
  phone: '', // örnek: '+905305100000'
  whatsapp: '', // örnek: '905305100000'
  // Saat bilgisi tek kaynaktan (pursaklarburada.com). Teyit et.
  hours: { open: 10, close: 1, label: '10:00 – 01:00' },
  openedOn: '28 Şubat 2025',
  mapsQuery: 'Helvacı Ali Pursaklar, Şehit Ahmet Edem Caddesi, Pursaklar, Ankara',
};

export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed&hl=tr`;
export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapsQuery)}`;

export type Dish = {
  id: string;
  name: string;
  note: string;
  group: 'sicak' | 'tahin' | 'yanina';
  art: string;
  tag?: string;
};

// Ürün adları markanın kendi sayfaları ve basında geçen adlardan. Şube menüsüyle eşleştir.
export const dishes: Dish[] = [
  { id: 'sade', name: 'İrmik Helvası', note: 'Markanın imzası. Tavadan yeni inmiş sıcak helva, altında soğuk dondurma.', group: 'sicak', art: 'sade', tag: 'İmza' },
  { id: 'cennet', name: 'Cennet Çamuru', note: 'Fıstıklı irmik helvası. Adı neden böyle, ilk kaşıkta anlaşılıyor.', group: 'sicak', art: 'cennet', tag: 'Çok sevilen' },
  { id: 'dubai', name: 'Dubai Çikolatalı', note: 'Çikolata, fıstık ve çıtır dokunuşlarla sıcak irmik helvası.', group: 'sicak', art: 'dubai', tag: 'Yeni' },
  { id: 'cikolata', name: 'Çikolatalı', note: 'Sade helvanın çikolatayla buluşmuş hali, sıcak sıcak.', group: 'sicak', art: 'cikolata' },
  { id: 'lotus', name: 'Lotus', note: 'Karamelli bisküvi tadı, irmiğin kavrulmuş kokusuyla.', group: 'sicak', art: 'lotus' },
  { id: 'meyveli', name: 'Meyveli', note: 'Meyveyle hafifleyen, dondurmayla serinleyen bir tabak.', group: 'sicak', art: 'meyveli' },
  { id: 'tahin', name: 'Tahin Helvası', note: 'Sade, kakaolu, fıstıklı. Eve götürmelik, kalıp kalıp.', group: 'tahin', art: 'tahin' },
  { id: 'pekmez', name: 'Tahin & Pekmez', note: 'Kahvaltı sofrasının vazgeçilmez ikilisi, kavanozda.', group: 'tahin', art: 'pekmez' },
  { id: 'yaz', name: 'Yaz Helvası', note: 'Sıcak günlerin hafif, serin helvası.', group: 'tahin', art: 'yaz' },
  { id: 'kahve', name: 'Kahve', note: 'Helvanın yanına bir fincan. Tatlıyı tamamlayan şey.', group: 'yanina', art: 'kahve' },
];

export const story = [
  { year: '1892', title: 'Prizren’den İnegöl’e', text: 'İdris Efendi Prizren’den İnegöl’e göç eder. Ailenin helva yolculuğu burada başlar.' },
  { year: '1900', title: 'İlk dükkân', text: 'İnegöl’de helva, boza ve şıra satan ilk dükkân açılır.' },
  { year: '1930’lar', title: 'Helvacı Ali', text: 'İkinci kuşaktan Ali Bozacılar işin başına geçer. Marka adını ondan alır.' },
  { year: 'Bugün', title: 'Dört kuşak', text: 'Tarif dördüncü kuşakla İnegöl’den dünyaya açılır, yüzlerce şubeye ulaşır.' },
  { year: '2025', title: 'Pursaklar', text: '28 Şubat 2025’te Pursaklar şubesi kapılarını açar. Gece 1’e kadar sıcak helva.' },
];
