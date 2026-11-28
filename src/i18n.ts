import { CATEGORY_BY_ID, CategoryId, Item, Size } from './data/catalog';

export type Lang = 'ta' | 'en';

const STRINGS = {
  appName: { en: 'Easy Grocery', ta: 'எளிய மளிகை' },
  greeting: { en: 'Vanakkam 🙏', ta: 'வணக்கம் 🙏' },
  tagline: { en: 'What do we need this month?', ta: 'இந்த மாதம் என்ன வாங்கணும்?' },
  tabShop: { en: 'Shop', ta: 'கடை' },
  tabList: { en: 'List', ta: 'பட்டியல்' },
  tabLists: { en: 'My lists', ta: 'பட்டியல்கள்' },
  tabSettings: { en: 'Settings', ta: 'அமைப்பு' },
  search: { en: 'Search dal, rice, Lizol…', ta: 'பருப்பு, அரிசி, லைசால் தேடு…' },
  noResults: { en: 'Nothing found. Add it as your own item?', ta: 'கிடைக்கவில்லை. நீங்களே சேர்க்கவா?' },
  addOwn: { en: 'Add your own item', ta: 'புதிய பொருள் சேர்' },
  quickLists: { en: 'Quick lists', ta: 'தயார் பட்டியல்கள்' },
  quickListsHint: { en: 'One tap adds everything', ta: 'ஒரே தொடுதலில் அனைத்தும் சேரும்' },
  often: { en: 'You buy often', ta: 'அடிக்கடி வாங்குவது' },
  popular: { en: 'Popular', ta: 'பிரபலமானவை' },
  categories: { en: 'Categories', ta: 'வகைகள்' },
  items: { en: 'items', ta: 'பொருட்கள்' },
  addingTo: { en: 'Adding to', ta: 'சேர்க்கும் பட்டியல்' },
  size: { en: 'Size', ta: 'அளவு' },
  brand: { en: 'Brand', ta: 'பிராண்ட்' },
  anyBrand: { en: 'Any', ta: 'எதுவும்' },
  howMany: { en: 'How many?', ta: 'எத்தனை?' },
  note: { en: 'Note (optional)', ta: 'குறிப்பு (விருப்பம்)' },
  notePlaceholder: { en: 'e.g. small packet, red label', ta: 'எ.கா. சின்ன பாக்கெட்' },
  addToList: { en: 'Add to list', ta: 'பட்டியலில் சேர்' },
  update: { en: 'Update', ta: 'மாற்று' },
  remove: { en: 'Remove', ta: 'நீக்கு' },
  added: { en: 'added', ta: 'சேர்க்கப்பட்டது' },
  addedMany: { en: 'items added', ta: 'பொருட்கள் சேர்க்கப்பட்டன' },
  removed: { en: 'removed', ta: 'நீக்கப்பட்டது' },
  undo: { en: 'Undo', ta: 'திரும்ப' },
  readList: { en: 'Read', ta: 'படி' },
  share: { en: 'Share', ta: 'பகிர்' },
  showShop: { en: 'Show shop', ta: 'கடையில் காட்டு' },
  clearBought: { en: 'Clear bought items', ta: 'வாங்கியதை நீக்கு' },
  bought: { en: 'bought', ta: 'வாங்கியது' },
  toBuy: { en: 'to buy', ta: 'வாங்க வேண்டியது' },
  emptyList: { en: 'This list is empty', ta: 'பட்டியல் காலியாக உள்ளது' },
  emptyListHint: { en: 'Start with a ready-made list or pick items from the shop.', ta: 'தயார் பட்டியலைத் தொடங்குங்கள் அல்லது கடையில் இருந்து தேர்வு செய்யுங்கள்.' },
  goShop: { en: 'Pick items', ta: 'பொருட்களைத் தேர்வு செய்' },
  allDone: { en: 'All bought! 🎉', ta: 'அனைத்தும் வாங்கியாச்சு! 🎉' },
  shareAs: { en: 'Share list in', ta: 'எந்த மொழியில் பகிர?' },
  both: { en: 'Tamil + English', ta: 'தமிழ் + ஆங்கிலம்' },
  tamil: { en: 'Tamil', ta: 'தமிழ்' },
  english: { en: 'English', ta: 'ஆங்கிலம்' },
  cancel: { en: 'Cancel', ta: 'ரத்து' },
  close: { en: 'Close', ta: 'மூடு' },
  newList: { en: 'New list', ta: 'புதிய பட்டியல்' },
  listName: { en: 'List name', ta: 'பட்டியல் பெயர்' },
  startWith: { en: 'Start with', ta: 'இதில் தொடங்கு' },
  emptyStart: { en: 'Empty', ta: 'காலி' },
  create: { en: 'Create list', ta: 'உருவாக்கு' },
  active: { en: 'In use', ta: 'பயன்பாட்டில்' },
  use: { en: 'Open', ta: 'திற' },
  copy: { en: 'Copy', ta: 'நகல்' },
  delete: { en: 'Delete', ta: 'அழி' },
  deleteConfirm: { en: 'Delete this list?', ta: 'இந்தப் பட்டியலை அழிக்கவா?' },
  copyOf: { en: 'Copy', ta: 'நகல்' },
  language: { en: 'Language', ta: 'மொழி' },
  textSize: { en: 'Text size', ta: 'எழுத்து அளவு' },
  voice: { en: 'Speak names aloud', ta: 'பெயர்களை சத்தமாகச் சொல்' },
  voiceSpeed: { en: 'Voice speed', ta: 'குரல் வேகம்' },
  slow: { en: 'Slow', ta: 'மெதுவாக' },
  normal: { en: 'Normal', ta: 'சாதாரண' },
  showOther: { en: 'Show the other language under names', ta: 'பெயருக்கு கீழே மற்ற மொழியைக் காட்டு' },
  myItems: { en: 'My own items', ta: 'என் சொந்த பொருட்கள்' },
  resetApp: { en: 'Reset everything', ta: 'அனைத்தையும் அழி' },
  resetConfirm: { en: 'Delete all lists and settings?', ta: 'அனைத்து பட்டியல்களையும் அழிக்கவா?' },
  itemName: { en: 'Item name (any language)', ta: 'பொருளின் பெயர் (எந்த மொழியிலும்)' },
  category: { en: 'Category', ta: 'வகை' },
  picture: { en: 'Picture', ta: 'படம்' },
  save: { en: 'Save', ta: 'சேமி' },
  groceryList: { en: 'Grocery list', ta: 'மளிகைப் பட்டியல்' },
  shoppingMode: { en: 'Shopping mode', ta: 'கடையில் இருக்கும்போது' },
  tapToHear: { en: 'Tap 🔊 to hear', ta: '🔊 தொட்டால் கேட்கும்' },
  inList: { en: 'in list', ta: 'பட்டியலில்' },
  total: { en: 'Total', ta: 'மொத்தம்' },
  switchList: { en: 'Change', ta: 'மாற்று' },
  photo: { en: 'Photo', ta: 'புகைப்படம்' },
  changePhoto: { en: 'Change photo', ta: 'புகைப்படம் மாற்று' },
  takePhoto: { en: 'Take a photo', ta: 'புகைப்படம் எடு' },
  choosePhoto: { en: 'Choose from gallery', ta: 'கேலரியில் இருந்து தேர்வு' },
  removePhoto: { en: 'Use the default photo', ta: 'இயல்பான படத்தை வை' },
  photoSaved: { en: 'Photo saved', ta: 'புகைப்படம் சேமிக்கப்பட்டது' },
  photoCredits: { en: 'Photo credits', ta: 'புகைப்பட நன்றி' },
  photoCreditsHint: {
    en: 'Item photos are free-licence images from Wikimedia Commons. Thank you to these photographers.',
    ta: 'பொருட்களின் படங்கள் Wikimedia Commons இலவச உரிமப் படங்கள். புகைப்படக் கலைஞர்களுக்கு நன்றி.',
  },
} as const;

export type StringKey = keyof typeof STRINGS;

export const t = (key: StringKey, lang: Lang) => STRINGS[key][lang];
export const otherLang = (lang: Lang): Lang => (lang === 'ta' ? 'en' : 'ta');

export const itemName = (item: Item, lang: Lang) => (lang === 'ta' ? item.ta : item.en);

export const categoryName = (id: CategoryId, lang: Lang) => {
  const c = CATEGORY_BY_ID[id];
  return c ? (lang === 'ta' ? c.ta : c.en) : id;
};

const UNIT_NAMES: Record<string, { en: string; ta: string }> = {
  g: { en: 'g', ta: 'கிராம்' },
  kg: { en: 'kg', ta: 'கிலோ' },
  ml: { en: 'ml', ta: 'மி.லி' },
  L: { en: 'L', ta: 'லிட்டர்' },
  pk: { en: 'pack', ta: 'பாக்கெட்' },
  pc: { en: 'pc', ta: 'எண்' },
};

export function parseSize(size: Size): { amount: number; unit: string } {
  const m = /^([\d.]+)\s*([a-zA-Z]+)$/.exec(size);
  if (!m) return { amount: 1, unit: 'pc' };
  return { amount: Number(m[1]), unit: m[2] };
}

/** "500g" → "500 கிராம்" / "500 g". */
export function formatSize(size: Size, lang: Lang): string {
  const { amount, unit } = parseSize(size);
  const name = UNIT_NAMES[unit]?.[lang] ?? unit;
  if (unit === 'pk' && lang === 'en' && amount > 1) return `${amount} packs`;
  return lang === 'en' && (unit === 'g' || unit === 'kg' || unit === 'ml' || unit === 'L') ? `${amount}${name}` : `${amount} ${name}`;
}

/** Size + count in one phrase: "1 கிலோ × 2". Single "1pc" items show just the count. */
export function formatQty(size: Size, count: number, lang: Lang): string {
  if (size === '1pc') return lang === 'ta' ? `${count} எண்` : `${count} pc`;
  const s = formatSize(size, lang);
  return count > 1 ? `${s} × ${count}` : s;
}

/** For speech: "1 கிலோ, 2" reads oddly, so say "2 times". */
export function spokenQty(size: Size, count: number, lang: Lang): string {
  if (size === '1pc') return String(count);
  const s = formatSize(size, lang);
  if (count <= 1) return s;
  return lang === 'ta' ? `${s}, ${count} முறை` : `${s}, ${count} times`;
}
