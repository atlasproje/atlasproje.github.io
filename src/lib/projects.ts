import { useLanguage } from '../context/LanguageContext';

/**
 * Selected work delivered with Téchnéos (Italy).
 * Client names are intentionally left out (confidentiality).
 * Product names (Insight Seer, Metis, AI Finance Assistant) belong to Téchnéos
 * and are public on the Téchnéos website.
 */

interface ProjectText {
  tag: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
  facts: string[];
}

export interface Project extends ProjectText {
  id: string;
  num: string;
  product?: string;
}

const PROJECTS: { id: string; product?: string; tr: ProjectText; en: ProjectText }[] = [
  {
    id: 'demand-planning',
    product: 'Insight Seer',
    tr: {
      tag: 'Talep & Stok Planlama',
      title: 'Tahminden sipariş kararına.',
      problem:
        'Tahminler tek bir sayıydı; planlamacılar ne zaman güvenip ne zaman dikkat etmeleri gerektiğini göremiyordu. Emniyet stoğu hesapları her hafta elle yapılıyordu.',
      solution:
        'Her ürün için güven aralığıyla tahmin üreten, emniyet stoğu ve sipariş noktasını otomatik hesaplayan ve dikkat gerektiren ürünleri öne çıkaran bir planlama platformu.',
      result:
        '300’den fazla ürün için otomatik çalışan planlama. Ekip, her hafta saatler süren hesaplama yerine yalnızca istisnalara odaklanıyor.',
      facts: ['Güven aralıklı tahminler', 'Emniyet stoğu & sipariş noktası', '300+ ürün'],
    },
    en: {
      tag: 'Demand & Inventory Planning',
      title: 'From forecast to reorder decision.',
      problem:
        'Forecasts were a single number, so planners could not see when to trust them and when to look closer. Safety stock was calculated by hand every week.',
      solution:
        'A planning platform that forecasts every item with a confidence range, calculates safety stock and reorder points automatically, and highlights the items that need attention.',
      result:
        'Automated planning for 300+ products. The team now focuses on exceptions instead of spending hours on weekly calculations.',
      facts: ['Forecasts with confidence ranges', 'Safety stock & reorder points', '300+ products'],
    },
  },
  {
    id: 'quality-assistant',
    product: 'Metis',
    tr: {
      tag: 'Kalite & Risk',
      title: '8D ve PFMEA bilgisi, nihayet aranabilir.',
      problem:
        'Kalite mühendisleri, müşteri şikâyetlerinden gelen 8D raporlarının PFMEA risk analizlerinde karşılanıp karşılanmadığını dağınık dosyalar arasında elle kontrol ediyordu.',
      solution:
        'Binlerce kalite kaydını üç dilde aranabilir hale getiren ve her 8D hatasının PFMEA’da karşılanıp karşılanmadığını kaynak göstererek kontrol eden bir asistan. Tamamen firmanın kendi sunucularında çalışır.',
      result:
        'Yaklaşık 2.000 kalite kaydı doğal dille aranabilir durumda. Son karar her zaman kalite uzmanında.',
      facts: ['İtalyanca · İngilizce · Almanca', '8D ↔ PFMEA kontrolü', 'Veri firma dışına çıkmaz'],
    },
    en: {
      tag: 'Quality & Risk',
      title: 'PFMEA and 8D knowledge, finally searchable.',
      problem:
        'Quality engineers checked by hand, across scattered files, whether failures raised in customer 8D reports were covered in the PFMEA risk analyses.',
      solution:
        'An assistant that makes thousands of quality records searchable in three languages and checks, with cited sources, whether each 8D failure is covered in the PFMEA. It runs entirely on the company’s own servers.',
      result: 'Around 2,000 quality records searchable in plain language. The final judgement always stays with the quality expert.',
      facts: ['Italian · English · German', '8D ↔ PFMEA check', 'Data never leaves the company'],
    },
  },
  {
    id: 'invoice-approval',
    product: 'AI Finance Assistant',
    tr: {
      tag: 'Muhasebe & Ödemeler',
      title: 'Faturaları yapay zekâ okur, ödemeye insan karar verir.',
      problem:
        'Her tedarikçi faturası elle okunuyor, tedarikçi ve IBAN bilgileri kayıtlarla karşılaştırılıyor, ödeme dosyası elle hazırlanıyordu.',
      solution:
        'Fatura yığınlarını okuyan, verileri çıkaran, tedarikçi kayıtları ve ödeme kurallarıyla kontrol eden ve yalnızca şüpheli durumları bir kişiye yönlendiren sistem. Hiçbir ödeme onaysız yapılmaz.',
      result: 'Sorunsuz faturalar kendiliğinden ilerliyor; ekip yalnızca istisnalarla ilgileniyor ve her adım kayıt altında.',
      facts: ['Taranmış faturalar dahil', 'IBAN, tutar ve mükerrer ödeme kontrolü', 'İnsan onayı & tam iz kaydı'],
    },
    en: {
      tag: 'Accounts Payable',
      title: 'Invoices read by AI, payments decided by people.',
      problem:
        'Every supplier invoice was read by hand, supplier and IBAN details were matched against records, and the payment file was prepared manually.',
      solution:
        'A system that reads batches of invoices, extracts the data, checks it against supplier records and payment rules, and routes only doubtful cases to a person. Nothing is paid without approval.',
      result: 'Clean invoices flow through on their own; the team handles only exceptions, and every step is traced.',
      facts: ['Scanned invoices included', 'IBAN, amount and double-payment checks', 'Human approval & full audit trail'],
    },
  },
  {
    id: 'experiment-design',
    tr: {
      tag: 'Ar-Ge & Proses',
      title: 'Daha az deneyle doğru sonuca.',
      problem: 'Proses mühendisleri deneyleri deneme-yanılma ile planlıyordu; her deneme maliyetli ve zaman alıcıydı.',
      solution:
        'Yalnızca önemli parametreleri test eden deney planları ve deneme yapılmadan önce sonucu tahmin eden, belirsizliğini de gösteren süreç modelleri.',
      result:
        'Bir damıtma prosesi modeli, daha önce görmediği test çalışmalarında gerçek ölçümlerin %94–97’sini öngördüğü aralık içinde yakaladı.',
      facts: ['Daha az fiziksel deneme', 'Belirsizliği gösteren tahminler', 'Mühendisler için arayüz'],
    },
    en: {
      tag: 'R&D & Process',
      title: 'The right result with fewer trials.',
      problem: 'Process engineers planned experiments by trial and error; every trial was costly and slow.',
      solution:
        'Experiment plans that test only the parameters that matter, and process models that predict the outcome before a trial is run, showing their uncertainty too.',
      result:
        'A distillation process model captured 94–97% of real measurements within its predicted range on test runs it had never seen.',
      facts: ['Fewer physical trials', 'Predictions with uncertainty', 'An interface built for engineers'],
    },
  },
  {
    id: 'ai-governance',
    tr: {
      tag: 'Kurumsal Yapay Zekâ',
      title: 'Yapay zekâyı kontrol elden gitmeden kullanmak.',
      problem:
        'Firmalar yapay zekâyı kullanmak istiyordu; ancak verinin nerede kaldığı, kimin neye eriştiği ve kararların nasıl izleneceği belirsizdi.',
      solution:
        'Kullanıcı yetkilerini, veri erişimini, kullanılan kaynakları ve her yapay zekâ işlemini kayıt altına alan, firmanın kendi ağına kurulabilen bir altyapı.',
      result:
        'Her yapay zekâ işlemi geriye dönük izlenebilir: kim sordu, neye izin verildi, hangi adımlar çalıştı. Yeni projeler güvenlik ve yetkilendirme hazır olarak başlıyor.',
      facts: ['Kendi ağınızda kurulum', 'Rol ve yetki yönetimi', 'Uçtan uca iz kaydı'],
    },
    en: {
      tag: 'Enterprise AI',
      title: 'Using AI without losing control.',
      problem:
        'Companies wanted to use AI, but it was unclear where data went, who could access what, and how decisions could be traced.',
      solution:
        'A foundation that can be installed inside the company network and records user permissions, data access, sources used and every AI action.',
      result:
        'Every AI action can be traced back: who asked, what was allowed, which steps ran. New projects start with security and permissions already in place.',
      facts: ['Installed on your network', 'Roles and permissions', 'End-to-end audit trail'],
    },
  },
  {
    id: 'document-extraction',
    tr: {
      tag: 'Doküman Otomasyonu',
      title: 'Yoğun teknik formlardan temiz veriye.',
      problem: 'Karmaşık teknik formlar (ör. köprü muayene raporları) veritabanına tek tek elle aktarılıyordu.',
      solution:
        'Yüksek doğruluklu metin tanıma ve yapay zekâ ile formlardaki bilgiyi kurallara uygun, yapılandırılmış veriye dönüştüren ve doğruluğunu ölçen bir platform.',
      result: 'Rapor başına 20–30 dakikalık elle aktarım, tahmini olarak 2 dakikanın altına iniyor.',
      facts: ['Taranmış dokümanlar', 'Kurallara göre doğrulama', 'Ölçülen doğruluk'],
    },
    en: {
      tag: 'Document Automation',
      title: 'From dense technical forms to clean data.',
      problem: 'Complex technical forms (e.g. bridge inspection reports) were typed into databases one by one.',
      solution:
        'A platform that uses high-accuracy text recognition and AI to turn form content into structured, rule-checked data, and measures its own accuracy.',
      result: 'Manual entry of 20–30 minutes per report comes down to an estimated under 2 minutes.',
      facts: ['Scanned documents', 'Rule-based validation', 'Measured accuracy'],
    },
  },
];

export function useProjects(): Project[] {
  const { language } = useLanguage();
  return PROJECTS.map((p, idx) => ({
    id: p.id,
    num: String(idx + 1).padStart(2, '0'),
    product: p.product,
    ...(language === 'en' ? p.en : p.tr),
  }));
}
