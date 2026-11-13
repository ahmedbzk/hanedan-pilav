import type { Dil } from "~/lib/rotalar.ts";
import { useLang } from "./index.ts";
import { KURULUS_YILI, kapasiteEn, kapasiteTr, yilEki } from "./olgular.ts";

const tr = {
  meta: {
    baslik: `Hanedan Pilav · Tavuklu nohutlu pilav, ${yilEki(KURULUS_YILI, "den")} beri`,
    aciklama:
      `Hanedan Pilav ${yilEki(KURULUS_YILI, "den")} beri İstanbul’da tavuklu nohutlu pilav pişiriyor. Gün, mevlüt, cenaze ve kurumsal toplu yemek siparişi, şubeler, şube açma.`,
  },
  acilis: {
    baslikBas: `Tavuklu nohutlu pilavda ${yilEki(KURULUS_YILI, "den")} beri`,
    baslikSon: "değişmeyen lezzet.",
    giris:
      `Şubede tabak tabak, organizasyonda kazan kazan. Günlük ${kapasiteTr()} üretim kapasitesiyle şubelerimize ve kurumsal firmalara hizmet veriyoruz.`,
    teklif: "Toplu Yemek Teklifi",
  },
  kunye: {
    baslik: "Kısaca Hanedan Pilav",
    kurulus: "Kuruluş yılımız",
    kapasite: "Günlük üretim kapasitesi",
    kapasiteDeger: (miktar: number) => `${miktar}\u00a0ton`,
    ag: "Geneline yayılan şube ve lojistik ağı",
    agDeger: "İstanbul",
    merkez: "Merkezimiz",
  },
  hizmetler: {
    baslik: "Esnaf samimiyeti, kurumsal düzen.",
    bayilik: {
      baslik: "Şube açma",
      metin: "Yatırımcılar için sürdürülebilir bir iş modeli: kendi Hanedan Pilav şubenizi açın.",
    },
    catering: {
      baslik: "Toplu yemek ve organizasyon",
      metin: "Gün, mevlüt ve cenaze yemeklerinden kurumsal toplu yemeğe, yüksek üretim kapasitesiyle güvenilir hizmet.",
    },
    bayiler: {
      baslik: "Şubelerimizi bulun",
      metin: "Size en yakın Hanedan Pilav şubesini bulun.",
    },
  },
  topluYemek: {
    etiket: "Toplu yemek",
    baslik: "Kalabalık sofralarınıza kazan kazan pilav.",
    giris:
      "Gün yemeğinden mevlüde, taziyeden firma yemeğine kadar misafirleriniz için pilavı biz pişirelim. Tarihi ve kişi sayısını yazın, size teklifimizi iletelim.",
    alanlar: {
      gun: {
        baslik: "Gün yemekleri",
        metin: "Kadınlar arasında yapılan günler, kabul günleri ve ev davetleri için sıcak, bol porsiyon pilav.",
      },
      mevlut: {
        baslik: "Mevlüt yemekleri",
        metin: "Mevlüt ve dua sonrasında misafirlerinize ikram için, kişi sayınıza göre hazırlanır.",
      },
      cenaze: {
        baslik: "Cenaze ve taziye yemekleri",
        metin: "Acı gününüzde sofra derdini size bırakmayın; taziye yemeğinizi biz hazırlayalım.",
      },
      kurumsal: {
        baslik: "Kurumsal toplu yemek",
        metin: `Firmalara ve kurumlara, günlük ${kapasiteTr()} üretim kapasitemizle toplu yemek hizmeti.`,
      },
      davet: {
        baslik: "Davet ve organizasyonlar",
        metin: "Açılış, hayır yemeği ve aklınıza gelen her türlü kalabalık davet için.",
      },
    },
    eylem: "Toplu Yemek Teklifi Al",
    telefonOnce: "ya da hemen arayın:",
  },
  hikaye: {
    etiket: "Kurumsal",
    baslik: "Geleneksel lezzet, modern üretim.",
    giris: "Hanedan Pilav, kuruluşundan bu yana gıda sektöründe köklü bir güven markası hâline geldi.",
    ilkeler: {
      lezzet: { baslik: "Lezzet", metin: "Geleneksel pişirme anlayışına bağlı mutfak." },
      hijyen: { baslik: "Hijyen", metin: "Titizlikle uygulanan hijyen standartları." },
      sureklilik: { baslik: "Süreklilik", metin: "Operasyonel sürekliliği önceleyen üretim ve lojistik." },
    },
    eylem: "Kurumsal hikâyemiz",
  },
  harita: {
    baslik: "İstanbul geneline yayılan bir ağ.",
    metin: "Şubelerimizin tam listesi ve size en yakın şube, Şubelerimiz sayfasında.",
    eylem: "En Yakın Şubeyi Bul",
    pin: "Merkez",
    karadeniz: "Karadeniz",
    marmara: "Marmara Denizi",
    ariaEtiket: (merkez: string) => `İstanbul haritası, merkez: ${merkez}`,
  },
  galeri: {
    baslik: "Kazandan tabağa.",
    eylem: "Tüm galeri",
    seritAria: "Galeri şeridi",
  },
  plaka: {
    etiket: "Yeni şube",
    baslik: "Kendi Hanedan Pilav şubenizi açın.",
    metin: "Büyümeye devam eden şube ağımıza katılın. Başvuru formunu doldurun ya da bize doğrudan ulaşın.",
    telefon: "Telefon",
    mesaj: "Mesaj",
  },
};

export type AnasayfaSozluk = typeof tr;

const en: AnasayfaSozluk = {
  meta: {
    baslik: `Hanedan Pilav · Chicken and chickpea pilaf since ${KURULUS_YILI}`,
    aciklama:
      `Hanedan Pilav has cooked chicken and chickpea pilaf in Istanbul since ${KURULUS_YILI}. Catering for gatherings, mevlid, funerals and companies; franchising.`,
  },
  acilis: {
    baslikBas: "Chicken and chickpea pilaf, made the same way",
    baslikSon: `since ${KURULUS_YILI}.`,
    giris: `By the plate or by the pot: ${kapasiteEn()} of daily capacity, serving our franchisees and corporate clients.`,
    teklif: "Get a Catering Quote",
  },
  kunye: {
    baslik: "Hanedan Pilav at a glance",
    kurulus: "Founded",
    kapasite: "Daily production capacity (metric ton)",
    kapasiteDeger: (miktar) => `${miktar}\u00a0ton`,
    ag: "Locations and logistics across the city",
    agDeger: "Istanbul",
    merkez: "Headquarters",
  },
  hizmetler: {
    baslik: "Local-shop warmth, corporate standards.",
    bayilik: {
      baslik: "Franchise",
      metin: "A sustainable business model for investors: open your own Hanedan Pilav franchise.",
    },
    catering: {
      baslik: "Catering and events",
      metin: "From home gatherings, mevlid and funeral meals to corporate catering, backed by high production capacity.",
    },
    bayiler: {
      baslik: "Find a location",
      metin: "Find the Hanedan Pilav location nearest you.",
    },
  },
  topluYemek: {
    etiket: "Catering",
    baslik: "Pilaf by the pot for every gathering.",
    giris:
      "From home gatherings to mevlid ceremonies, condolence meals to company lunches, let us cook the pilaf for your guests. Tell us the date and headcount and we will send you a quote.",
    alanlar: {
      gun: {
        baslik: "Home gatherings (gün)",
        metin: "Hot, generous pilaf for women’s gün gatherings, open house days and home invitations.",
      },
      mevlut: {
        baslik: "Mevlid meals",
        metin: "Prepared for your headcount, to serve your guests after a mevlid or prayer gathering.",
      },
      cenaze: {
        baslik: "Funeral and condolence meals",
        metin: "In a time of loss, leave the table to us; we prepare the condolence meal for you.",
      },
      kurumsal: {
        baslik: "Corporate catering",
        metin: `Catering for companies and institutions, backed by ${kapasiteEn()} of daily production capacity.`,
      },
      davet: {
        baslik: "Events and invitations",
        metin: "Openings, charity meals and any other large gathering you have in mind.",
      },
    },
    eylem: "Get a Catering Quote",
    telefonOnce: "or call us now:",
  },
  hikaye: {
    etiket: "About us",
    baslik: "Traditional flavor, modern production.",
    giris: "Since its founding, Hanedan Pilav has grown into a long-trusted name in the food industry.",
    ilkeler: {
      lezzet: { baslik: "Flavor", metin: "A kitchen rooted in traditional cooking." },
      hijyen: { baslik: "Hygiene", metin: "Rigorous hygiene standards." },
      sureklilik: { baslik: "Continuity", metin: "Production and logistics built for operational continuity." },
    },
    eylem: "Read our story",
  },
  harita: {
    baslik: "Locations across Istanbul.",
    metin: "The full list, including the location nearest you, is on our Locations page.",
    eylem: "Find a Location",
    pin: "HQ",
    karadeniz: "Black Sea",
    marmara: "Sea of Marmara",
    ariaEtiket: (merkez) => `Map of Istanbul, headquarters: ${merkez}`,
  },
  galeri: {
    baslik: "From the pot to the plate.",
    eylem: "Full gallery",
    seritAria: "Gallery strip",
  },
  plaka: {
    etiket: "Franchise",
    baslik: "Hang your own Hanedan Pilav sign.",
    metin: "Hanedan Pilav is growing through franchising. Fill out the application form or contact us directly.",
    telefon: "Phone",
    mesaj: "Message",
  },
};

const SOZLUKLER: Readonly<Record<Dil, AnasayfaSozluk>> = { tr, en };

export function anasayfaSozluk(dil: Dil): AnasayfaSozluk {
  return SOZLUKLER[dil];
}

export function useAnasayfa(): AnasayfaSozluk {
  return anasayfaSozluk(useLang());
}
