import { LocalizedText } from './i18n';

export type StoreStatus = 'open' | 'coming_soon';

export interface DahabStore {
  id: string;
  city: LocalizedText;
  name: LocalizedText;
  address: LocalizedText;
  hours: string;
  phone: string;
  status: StoreStatus;
  mapsUrl: string;
}

const CITY_AR: Record<string, string> = {
  'Al Hoceima': 'الحسيمة',
  'Béni Mellal': 'بني ملال',
  'Berrechid': 'برشيد',
  'Bouskoura': 'بوسكورة',
  'Casablanca': 'الدار البيضاء',
  'Chefchaouen': 'شفشاون',
  'Deroua': 'الدروة',
  'El Jadida': 'الجديدة',
  'Fès': 'فاس',
  'Fnideq': 'الفنيدق',
  'Kénitra': 'القنيطرة',
  'Khouribga': 'خريبكة',
  'Laâyoune': 'العيون',
  'Larache': 'العرائش',
  'Marrakech': 'مراكش',
  'Martil': 'مرتيل',
  "M'diq": 'المضيق',
  'Meknès': 'مكناس',
  'Mohammédia': 'المحمدية',
  'Ouazzane': 'وزان',
  'Rabat': 'الرباط',
  'Safi': 'آسفي',
  'Salé': 'سلا',
  'Settat': 'سطات',
  'Tanger': 'طنجة',
  'Témara': 'تمارة',
  'Tétouan': 'تطوان',
};

type RawStoreTuple = [
  cityFr: string,
  branchName: string,
  addressFr: string,
  status?: StoreStatus,
  phone?: string,
];

/**
 * Liste officielle consolidée des points de vente Dahab Coffee au Maroc
 * Source : dahabcoffee.ma/rapport-points-de-vente/ & dahabcoffee.ma/nos-stores/
 * 140 points de vente répartis dans 27 villes du Royaume.
 */
const RAW_STORES: RawStoreTuple[] = [
  // Tétouan (21)
  ['Tétouan', 'Wilaya Center', 'Wilaya Center, Tétouan'],
  ['Tétouan', 'Wilaya 1', 'Quartier Wilaya, Tétouan'],
  ['Tétouan', 'Wilaya 2', 'Quartier Wilaya, Tétouan'],
  ['Tétouan', 'Av. Al Wahda', 'Avenue Al Wahda, Tétouan'],
  ['Tétouan', 'Av. Casablanca', 'Avenue Casablanca, Tétouan'],
  ['Tétouan', 'Barid', 'Quartier Barid, Tétouan'],
  ['Tétouan', 'Boujarah', 'Quartier Boujarah, Tétouan'],
  ['Tétouan', 'Dior Hjar', 'Quartier Dior Hjar, Tétouan'],
  ['Tétouan', 'F.A.R', 'Avenue des F.A.R, Tétouan'],
  ['Tétouan', 'Hmama', 'Quartier Hmama, Tétouan'],
  ['Tétouan', 'Jamaa Mezouak', 'Jamaa Mezouak, Tétouan'],
  ['Tétouan', 'Kassaba', 'Quartier Kassaba, Tétouan'],
  ['Tétouan', 'Kouilma', 'Quartier Kouilma, Tétouan'],
  ['Tétouan', 'Mahatta', 'Quartier Mahatta, Tétouan'],
  ['Tétouan', 'Moqawama', 'Avenue de la Résistance (Moqawama), Tétouan'],
  ['Tétouan', 'Retaha', 'Quartier Retaha, Tétouan'],
  ['Tétouan', 'Sedraouia', 'Quartier Sedraouia, Tétouan'],
  ['Tétouan', 'Sidi Talha', 'Quartier Sidi Talha, Tétouan'],
  ['Tétouan', 'Soukna O Taamir', 'Soukna O Taamir, Tétouan'],
  ['Tétouan', 'Taboula', 'Quartier Taboula, Tétouan'],
  ['Tétouan', 'Trankat', 'Rue Laâyoune, Trankat, Tétouan'],

  // Tanger (28)
  ['Tanger', 'Moulay Youssef', '46 Avenue Moulay Youssef, Tanger'],
  ['Tanger', 'Mall Ibn Batouta', 'Mall Ibn Batouta, Centre-ville, Tanger'],
  ['Tanger', 'Marina Tanger', 'Marina Bay, Tanger'],
  ['Tanger', 'Boulevard Allal Ben Abdellah', 'Boulevard Rue Allal Ben Abdellah, Tanger'],
  ['Tanger', 'Rue Hollande', 'Rue de Hollande, Tanger'],
  ['Tanger', 'Souk Barra', 'Grand Socco / Souk Barra, Tanger'],
  ['Tanger', 'Av. Anfa', 'Avenue Anfa, Tanger'],
  ['Tanger', 'Valfleuri', 'Avenue Moulay Rachid, Valfleuri, Tanger'],
  ['Tanger', 'Boukhalef', 'Avenue Moulay Rachid, Boukhalef, Tanger'],
  ['Tanger', 'Branes', 'Rue Hammadi Ameziane, Branes, Tanger'],
  ['Tanger', 'Drissia Tarik Ibn Ziyad', 'Drissia, Avenue Tarik Ibn Ziyad, Tanger'],
  ['Tanger', 'Route de Rabat', 'Route de Rabat, Tanger'],
  ['Tanger', 'Ahlan', 'Quartier Ahlan, Tanger'],
  ['Tanger', 'Aouama', 'Quartier Aouama, Tanger'],
  ['Tanger', 'Bendibane', 'Quartier Bendibane, Tanger'],
  ['Tanger', 'Bir Chifa', 'Quartier Bir Chifa, Tanger'],
  ['Tanger', 'Bni Ouriaghel', 'Quartier Bni Ouriaghel, Tanger'],
  ['Tanger', 'Brahim Al Khalil', 'Brahim Al Khalil, Tanger 90060'],
  ['Tanger', 'Dradeb', 'Quartier Dradeb, Tanger'],
  ['Tanger', 'El Ouarda', 'Quartier El Ouarda, Tanger'],
  ['Tanger', 'Harrarine', 'Harrarine, Route Sidi Driss, Tanger'],
  ['Tanger', 'Hay Hassani', 'Hay Hassani, à côté Résidence Marjane 1, Tanger'],
  ['Tanger', 'Kawacim', 'Quartier Kawacim, Tanger'],
  ['Tanger', 'Mesnana', 'Quartier Mesnana, Tanger'],
  ['Tanger', 'Al Moustakbal', 'Route de Rabat, Tanger 90040', 'coming_soon', '+212 661 88 66 66'],
  ['Tanger', 'Bassatine', 'Avenue Layt Bnou Saad, Tanger', 'coming_soon'],
  ['Tanger', 'Route Rahrah', 'Route Rahrah, Tanger', 'coming_soon'],
  ['Tanger', 'Rue de Fès (Tanger Mall)', 'Rue de Fès, Tanger Mall, Tanger', 'coming_soon'],

  // Casablanca (28)
  ['Casablanca', 'Gauthier', 'Quartier Gauthier, Casablanca'],
  ['Casablanca', 'Bourgogne', 'Quartier Bourgogne, Casablanca'],
  ['Casablanca', 'Maârif', 'Quartier Maârif, Casablanca'],
  ['Casablanca', '2 Mars', 'Boulevard 2 Mars, Casablanca'],
  ['Casablanca', 'Abdelmoumen', 'Rue Soumaya, Quartier Abdelmoumen, Casablanca'],
  ['Casablanca', 'Aïn Sebaâ', 'Boulevard Chefchaouni, Aïn Sebaâ, Casablanca'],
  ['Casablanca', 'Anassi', 'Quartier Anassi, Casablanca'],
  ['Casablanca', 'Bir Anzarane', 'Boulevard Bir Anzarane, Casablanca'],
  ['Casablanca', 'Derb Sultan', 'Quartier Derb Sultan, Casablanca'],
  ['Casablanca', 'Bd. Yafa', 'Boulevard Yafa, Casablanca'],
  ['Casablanca', 'Ibnou Nafiss', 'Quartier Ibnou Nafiss, Casablanca'],
  ['Casablanca', 'Makdad El Hrizi', 'Quartier Makdad El Hrizi, Casablanca'],
  ['Casablanca', 'Mers Sultan', 'Quartier Mers Sultan, Casablanca'],
  ['Casablanca', 'Moad Bnu Jabal', 'Quartier Moad Bnu Jabal, Casablanca'],
  ['Casablanca', 'Moulay Thami Oulfa', 'Moulay Thami, Oulfa, Casablanca'],
  ['Casablanca', 'Oulfa', 'Quartier Oulfa, Casablanca'],
  ['Casablanca', 'Al Qods', 'Quartier Al Qods, Casablanca'],
  ['Casablanca', 'Riad Oulfa', 'Rue Al Wattaseen, en face Mosquée Riad El Oulfa, Casablanca'],
  ['Casablanca', 'Souk Kriaa', 'Quartier Souk Kriaa, Casablanca'],
  ['Casablanca', 'Stades', 'Avenue Omar Al Khayyam, Casablanca'],
  ['Casablanca', 'Yakoub Al Mansour', 'Quartier Yakoub Al Mansour, Casablanca'],
  ['Casablanca', 'Almaz Mall', 'Almaz Shopping Center, Casablanca', 'coming_soon'],
  ['Casablanca', 'Anfa', 'Quartier Anfa, Casablanca', 'coming_soon'],
  ['Casablanca', 'Ghandi', 'Boulevard Ghandi, Casablanca', 'coming_soon'],
  ['Casablanca', 'Lycée Lyautey', 'Boulevard Ziraoui, Casablanca', 'coming_soon'],
  ['Casablanca', 'Oued Oum Rabia', 'Boulevard Oued Oum Rabia, Casablanca', 'coming_soon'],
  ['Casablanca', 'Sidi Maârouf Mostakbal', 'Rés. Medina, Magasin 8, Route 1029, Sidi Maârouf', 'coming_soon'],
  ['Casablanca', 'Val Fleuri', 'Rue Montaigne, Val Fleuri, Casablanca', 'coming_soon'],

  // Bouskoura (2)
  ['Bouskoura', 'Bouskoura 01', 'Centre Bouskoura'],
  ['Bouskoura', 'Bouskoura 02', 'Bouskoura', 'coming_soon'],

  // Rabat (4)
  ['Rabat', 'Hassan', 'Quartier Hassan, Rabat'],
  ['Rabat', 'Bab El Had', 'Avenue Congo, Bab El Had, Rabat'],
  ['Rabat', 'Yacoub El Mansour G5', 'Avenue Al Amal, Yacoub El Mansour, Rabat'],
  ['Rabat', 'Youssoufia', 'Avenue Tadla, Youssoufia, Rabat', 'coming_soon'],

  // Salé & Témara (2)
  ['Salé', 'Salé', 'Centre-ville, Salé'],
  ['Témara', 'Témara 01', 'Avenue Moulay Idriss I, Témara'],

  // Marrakech (3)
  ['Marrakech', 'Koutoubia', 'Hay Zefriti, 84 Rue Koutoubia, Marrakech'],
  ['Marrakech', 'Kasbah', 'Rue de la Kasbah, Marrakech'],
  ['Marrakech', 'Allal Al Fassi', 'Boulevard Allal Al Fassi, Marrakech', 'coming_soon'],

  // Fès (6)
  ['Fès', 'Aïn Chkef', 'Route d’Aïn Chkef, Fès'],
  ['Fès', 'Atlas', 'Quartier Atlas, Fès'],
  ['Fès', 'Benssouda', 'Quartier Benssouda, Fès'],
  ['Fès', 'Florence', 'Quartier Florence, Fès'],
  ['Fès', 'Saada', 'Quartier Saada, Fès'],
  ['Fès', 'Mohamed El Kaghat', 'Avenue Mohamed El Kaghat, Fès'],

  // Meknès (6)
  ['Meknès', 'Rouamzine', 'Quartier Rouamzine, Meknès'],
  ['Meknès', 'Manssour', 'Quartier Manssour, Meknès'],
  ['Meknès', 'Omarou Bnou El As', 'Avenue Omarou Bnou El As, Meknès'],
  ['Meknès', 'Ouisslan', 'Ouisslan, Meknès'],
  ['Meknès', 'Zerhounia', 'Quartier Zerhounia, Meknès'],
  ['Meknès', 'Zitoun', 'Quartier Zitoun, Meknès'],

  // Martil (5)
  ['Martil', 'Miramar', 'Quartier Miramar, Martil'],
  ['Martil', 'Catalan', 'Quartier Catalan, Martil'],
  ['Martil', 'Comessaria', 'Quartier Comessaria, Martil'],
  ['Martil', 'Av. Hassan II', 'Pompa Avenue Hassan II, Martil'],
  ['Martil', 'Cabo Negro', 'Route de Cabo Negro, Martil'],

  // M'diq (3)
  ["M'diq", "M'diq 1", "Centre-ville, M'diq"],
  ["M'diq", "M'diq 2", "Avenue Abdelkrim Al-Khattabi, M'diq"],
  ["M'diq", "M'diq 3", "Avenue Imam Boukhari, M'diq"],

  // Fnideq (2)
  ['Fnideq', 'Fnideq 1', 'Centre-ville, Fnideq'],
  ['Fnideq', 'Fnideq 2', 'Fnideq'],

  // Larache (4)
  ['Larache', 'Av. Caire', 'Avenue du Caire, Larache'],
  ['Larache', 'Av. Chaâbane', 'Avenue Chaâbane, Larache'],
  ['Larache', 'Av. F.A.R', 'Avenue des F.A.R, Larache'],
  ['Larache', 'Jnan Bacha', 'Avenue Okba Ibnou Nafii, Jnan Bacha, Larache'],

  // Chefchaouen (3)
  ['Chefchaouen', 'Chefchaouen 1', 'Centre-ville, Chefchaouen'],
  ['Chefchaouen', 'Chefchaouen 2', 'Chefchaouen'],
  ['Chefchaouen', 'Beni Ahmed', 'En face Lycée Al Haj Mohamed Ben Hssain, Route R419', 'coming_soon'],

  // Al Hoceima (2)
  ['Al Hoceima', 'Av. Salam', 'Avenue Salam, Al Hoceima'],
  ['Al Hoceima', 'Al Hoceima 2 (Florido)', 'Florido, en face Avenue Hassan II, Al Hoceima'],

  // Kénitra (4)
  ['Kénitra', 'La Ville Haute', 'La Ville Haute, Kénitra'],
  ['Kénitra', 'Levalon Al Omrane', 'Levalon Al Omrane, Kénitra'],
  ['Kénitra', 'Tariq Ibn Ziad', 'Avenue Tariq Ibn Ziad, Kénitra'],
  ['Kénitra', 'Kénitra 3', 'Rue Miaar, Kénitra', 'coming_soon'],

  // El Jadida (3)
  ['El Jadida', 'Ariha', 'Avenue Bir Anzarane, Ariha, El Jadida'],
  ['El Jadida', 'El Jadida 02', 'Avenue Hassan II, El Jadida'],
  ['El Jadida', 'Route de Oualidia', 'Route de Oualidia, El Jadida'],

  // Laâyoune (4)
  ['Laâyoune', 'Habouha', 'Quartier Habouha, Laâyoune'],
  ['Laâyoune', 'Oued El-Ouaar', 'Oued El-Ouaar, Laâyoune'],
  ['Laâyoune', 'Triq Tarfaya', 'Route de Tarfaya, Laâyoune'],
  ['Laâyoune', 'Al Wifaq', 'Quartier Al Wifaq, Laâyoune'],

  // Mohammédia (2)
  ['Mohammédia', 'Mohammédia 01', 'Boulevard des Zenatas, Mohammédia', 'open', '+212 661 44 30 82'],
  ['Mohammédia', 'Mohammédia 02', 'Rue de Louizia, Mohammédia', 'coming_soon'],

  // Khouribga (2)
  ['Khouribga', 'Khouribga 01', 'Boulevard Mohammed VI, Khouribga'],
  ['Khouribga', 'Khouribga 02', 'Boulevard Mohammed VI, Khouribga'],

  // Autres villes du Royaume (7)
  ['Béni Mellal', 'Béni Mellal 01', 'Avenue Tamgnounte, Béni Mellal'],
  ['Berrechid', 'Berrechid', 'Boulevard Mohammed V, Berrechid'],
  ['Deroua', 'Deroua', 'Centre Deroua'],
  ['Ouazzane', 'Ouazzane', 'Avenue Al Massira Al Khadraa, Ouazzane'],
  ['Safi', 'Safi', 'Centre-ville, Safi'],
  ['Settat', 'Settat', 'Avenue Mohammed V, Quartier Hanssali, Imm. 2, Settat'],
];

function slugify(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const dahabStores: DahabStore[] = RAW_STORES.map(
  ([cityFr, branch, addressFr, status = 'open', phone = '05 39 70 75 75'], idx) => {
    const cityAr = CITY_AR[cityFr] || cityFr;
    const query = encodeURIComponent(`Dahab Coffee ${branch} ${cityFr} Maroc`);
    return {
      id: `${slugify(cityFr)}-${slugify(branch)}-${idx + 1}`,
      city: { fr: cityFr, ar: cityAr },
      name: {
        fr: `Dahab Coffee ${branch}`,
        ar: `دهب كافيه ${branch}`,
      },
      address: {
        fr: addressFr,
        ar: `${addressFr} · ${cityAr}`,
      },
      hours: '07:00 – 23:00',
      phone,
      status,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${query}`,
    };
  }
);

export const openDahabStores: DahabStore[] = dahabStores.filter(
  (s) => s.status === 'open'
);

export const totalStoreCount = dahabStores.length;
export const totalCityCount = new Set(dahabStores.map((s) => s.city.fr)).size;
