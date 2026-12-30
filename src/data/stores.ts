import { LocalizedText } from './i18n';

export interface DahabStore {
  id: string;
  city: LocalizedText;
  name: LocalizedText;
  address: LocalizedText;
  hours: string;
  phone: string;
}

export const dahabStores: DahabStore[] = [
  {
    id: 'tetouan-wilaya',
    city: { fr: 'Tétouan', ar: 'تطوان' },
    name: { fr: 'Dahab Coffee Wilaya Center', ar: 'دهب كافيه الولاية سنتر' },
    address: { fr: 'Avenue Al Wahda, Wilaya Center, Tétouan', ar: 'شارع الوحدة، الولاية سنتر، تطوان' },
    hours: '07:30 – 23:00',
    phone: '05 39 70 75 75',
  },
  {
    id: 'tanger-moulay-youssef',
    city: { fr: 'Tanger', ar: 'طنجة' },
    name: { fr: 'Dahab Coffee Moulay Youssef', ar: 'دهب كافيه مولاي يوسف' },
    address: { fr: '46 Avenue Moulay Youssef, Résidence Mimousa 1, Tanger', ar: '46 شارع مولاي يوسف، إقامة ميموزا 1، طنجة' },
    hours: '07:30 – 23:30',
    phone: '05 39 70 75 75',
  },
  {
    id: 'tanger-ibn-batouta',
    city: { fr: 'Tanger', ar: 'طنجة' },
    name: { fr: 'Dahab Coffee Ibn Batouta Mall', ar: 'دهب كافيه ابن بطوطة مول' },
    address: { fr: 'Mall Ibn Batouta, Centre-ville, Tanger', ar: 'مول ابن بطوطة، وسط المدينة، طنجة' },
    hours: '08:00 – 23:00',
    phone: '05 39 70 75 75',
  },
  {
    id: 'casa-gauthier',
    city: { fr: 'Casablanca', ar: 'الدار البيضاء' },
    name: { fr: 'Dahab Coffee Gauthier', ar: 'دهب كافيه غوتييه' },
    address: { fr: 'Quartier Gauthier, Casablanca', ar: 'حي غوتييه، الدار البيضاء' },
    hours: '07:30 – 23:00',
    phone: '05 39 70 75 75',
  },
  {
    id: 'casa-bourgogne',
    city: { fr: 'Casablanca', ar: 'الدار البيضاء' },
    name: { fr: 'Dahab Coffee Bourgogne', ar: 'دهب كافيه بورغون' },
    address: { fr: 'Quartier Bourgogne, Casablanca', ar: 'حي بورغون، الدار البيضاء' },
    hours: '07:30 – 23:00',
    phone: '05 39 70 75 75',
  },
  {
    id: 'rabat-hassan',
    city: { fr: 'Rabat', ar: 'الرباط' },
    name: { fr: 'Dahab Coffee Hassan', ar: 'دهب كافيه حسان' },
    address: { fr: 'Quartier Hassan, Rabat', ar: 'حي حسان، الرباط' },
    hours: '07:30 – 23:00',
    phone: '05 39 70 75 75',
  },
  {
    id: 'rabat-g5',
    city: { fr: 'Rabat', ar: 'الرباط' },
    name: { fr: 'Dahab Coffee Yacoub Mansour G5', ar: 'دهب كافيه يعقوب المنصور G5' },
    address: { fr: 'Avenue Al Amal, Yacoub El Mansour, Rabat', ar: 'شارع الأمل، يعقوب المنصور، الرباط' },
    hours: '07:30 – 23:00',
    phone: '05 39 70 75 75',
  },
  {
    id: 'marrakech-koutoubia',
    city: { fr: 'Marrakech', ar: 'مراكش' },
    name: { fr: 'Dahab Coffee Koutoubia', ar: 'دهب كافيه الكتبية' },
    address: { fr: '84 Rue Koutoubia, Marrakech', ar: '84 شارع الكتبية، مراكش' },
    hours: '07:30 – 23:00',
    phone: '05 39 70 75 75',
  },
  {
    id: 'fes-ain-chkef',
    city: { fr: 'Fès', ar: 'فاس' },
    name: { fr: 'Dahab Coffee Aïn Chkef', ar: 'دهب كافيه عين الشقف' },
    address: { fr: 'Route d’Aïn Chkef, Fès', ar: 'طريق عين الشقف، فاس' },
    hours: '07:30 – 23:00',
    phone: '05 39 70 75 75',
  },
  {
    id: 'meknes-rouamzine',
    city: { fr: 'Meknès', ar: 'مكناس' },
    name: { fr: 'Dahab Coffee Rouamzine', ar: 'دهب كافيه روامزين' },
    address: { fr: 'Quartier Rouamzine, Meknès', ar: 'حي روامزين، مكناس' },
    hours: '07:30 – 23:00',
    phone: '05 39 70 75 75',
  },
  {
    id: 'chefchaouen-1',
    city: { fr: 'Chefchaouen', ar: 'شفشاون' },
    name: { fr: 'Dahab Coffee Chefchaouen', ar: 'دهب كافيه شفشاون' },
    address: { fr: 'Avenue Hassan II, Chefchaouen', ar: 'شارع الحسن الثاني، شفشاون' },
    hours: '08:00 – 22:30',
    phone: '05 39 70 75 75',
  },
  {
    id: 'alhoceima-florido',
    city: { fr: 'Al Hoceima', ar: 'الحسيمة' },
    name: { fr: 'Dahab Coffee Florido', ar: 'دهب كافيه فلوريدو' },
    address: { fr: 'Florido, en face de l’Avenue Hassan II, Al Hoceima', ar: 'فلوريدو، قبالة شارع الحسن الثاني، الحسيمة' },
    hours: '07:30 – 23:00',
    phone: '05 39 70 75 75',
  },
];
