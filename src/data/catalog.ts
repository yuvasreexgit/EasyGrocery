// Grocery catalog for a Tamil household's monthly "maligai" shopping:
// dry groceries, pooja items, personal care and cleaning.
// Emoji are placeholders until we have real product photos.
// NOTE: Tamil names should be reviewed by a native speaker before release.

/** Size code: number + unit, e.g. "500g", "1kg", "1L", "500ml", "1pk", "1pc". */
export type Size = string;

export type CategoryId =
  | 'rice'
  | 'flour'
  | 'dal'
  | 'spices'
  | 'powders'
  | 'oil'
  | 'sweet'
  | 'drinks'
  | 'nuts'
  | 'snacks'
  | 'dairy'
  | 'pooja'
  | 'care'
  | 'cleaning';

export type Category = {
  id: CategoryId;
  en: string;
  ta: string;
  emoji: string;
  color: string;
  tint: string;
};

export const CATEGORIES: Category[] = [
  { id: 'rice', en: 'Rice & Millets', ta: 'அரிசி & சிறுதானியம்', emoji: '🍚', color: '#B45309', tint: '#FEF3C7' },
  { id: 'dal', en: 'Dals & Pulses', ta: 'பருப்பு & பயறு', emoji: '🫘', color: '#C2410C', tint: '#FFEDD5' },
  { id: 'flour', en: 'Flours & Rava', ta: 'மாவு & ரவை', emoji: '🌾', color: '#A16207', tint: '#FEF9C3' },
  { id: 'spices', en: 'Whole Spices', ta: 'மசாலா பொருட்கள்', emoji: '🌶️', color: '#B91C1C', tint: '#FEE2E2' },
  { id: 'powders', en: 'Masala Powders', ta: 'பொடி வகைகள்', emoji: '🥄', color: '#9F1239', tint: '#FFE4E6' },
  { id: 'oil', en: 'Oil & Ghee', ta: 'எண்ணெய் & நெய்', emoji: '🫙', color: '#CA8A04', tint: '#FEF08A' },
  { id: 'sweet', en: 'Sugar, Salt & Jaggery', ta: 'சர்க்கரை, உப்பு & வெல்லம்', emoji: '🧂', color: '#475569', tint: '#E2E8F0' },
  { id: 'drinks', en: 'Tea, Coffee & Drinks', ta: 'டீ, காபி & பானங்கள்', emoji: '☕', color: '#78350F', tint: '#FDE68A' },
  { id: 'nuts', en: 'Dry Fruits & Nuts', ta: 'உலர் பழங்கள் & கொட்டைகள்', emoji: '🥜', color: '#92400E', tint: '#FED7AA' },
  { id: 'snacks', en: 'Snacks & Ready Mix', ta: 'தின்பண்டங்கள் & மிக்ஸ்', emoji: '🍪', color: '#7C2D12', tint: '#FFEDD5' },
  { id: 'dairy', en: 'Milk & Daily Needs', ta: 'பால் & தினசரி', emoji: '🥛', color: '#1D4ED8', tint: '#DBEAFE' },
  { id: 'pooja', en: 'Pooja Items', ta: 'பூஜை பொருட்கள்', emoji: '🪔', color: '#C026D3', tint: '#FAE8FF' },
  { id: 'care', en: 'Personal Care', ta: 'தனிநபர் பராமரிப்பு', emoji: '🧴', color: '#0E7490', tint: '#CFFAFE' },
  { id: 'cleaning', en: 'Cleaning & Laundry', ta: 'சுத்தம் & சலவை', emoji: '🧽', color: '#4338CA', tint: '#E0E7FF' },
];

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<CategoryId, Category>;

export type Item = {
  id: string;
  en: string;
  ta: string;
  /** Tamil in English letters plus other common names, for search ("thuvaram" finds Toor dal). */
  translit: string;
  emoji: string;
  category: CategoryId;
  sizes: Size[];
  defaultSize: Size;
  brands?: string[];
  custom?: boolean;
};

// ---- Common size sets ----
const RICE_BAG = ['1kg', '5kg', '10kg', '25kg'];
const MILLET = ['500g', '1kg', '2kg'];
const FLOUR = ['500g', '1kg', '2kg', '5kg'];
const DAL = ['250g', '500g', '1kg', '2kg'];
const SPICE = ['50g', '100g', '250g', '500g'];
const SMALL_SPICE = ['25g', '50g', '100g'];
const POWDER = ['50g', '100g', '200g', '500g'];
const OIL = ['500ml', '1L', '2L', '5L'];
const NUTS = ['100g', '250g', '500g', '1kg'];
const PACK = ['1pk'];
const PIECE = ['1pc'];
const SOAP = ['1pc', '3pk', '4pk'];
const BOTTLE_S = ['100ml', '200ml', '500ml'];
const BOTTLE_M = ['180ml', '340ml', '650ml'];

const MASALA_BRANDS = ['Aachi', 'Sakthi', 'MTR', 'Everest', 'Eastern'];

type Row = [id: string, en: string, ta: string, translit: string, emoji: string, sizes: Size[], def: Size, brands?: string[]];

function group(category: CategoryId, rows: Row[]): Item[] {
  return rows.map(([id, en, ta, translit, emoji, sizes, defaultSize, brands]) => ({
    id,
    en,
    ta,
    translit,
    emoji,
    category,
    sizes,
    defaultSize,
    brands,
  }));
}

export const ITEMS: Item[] = [
  ...group('rice', [
    ['ponni-rice', 'Ponni rice', 'பொன்னி அரிசி', 'ponni arisi', '🍚', RICE_BAG, '10kg'],
    ['idli-rice', 'Idli rice', 'இட்லி அரிசி', 'idli arisi', '🍙', RICE_BAG, '5kg'],
    ['raw-rice', 'Raw rice', 'பச்சரிசி', 'pacharisi raw rice', '🍚', RICE_BAG, '5kg'],
    ['boiled-rice', 'Boiled rice', 'புழுங்கல் அரிசி', 'puzhungal arisi', '🍚', RICE_BAG, '10kg'],
    ['seeraga-samba', 'Seeraga samba rice', 'சீரகச் சம்பா அரிசி', 'seeraga samba biryani', '🍛', ['1kg', '2kg', '5kg'], '2kg'],
    ['basmati', 'Basmati rice', 'பாஸ்மதி அரிசி', 'basmati', '🍛', ['1kg', '2kg', '5kg'], '1kg', ['India Gate', 'Daawat', 'Fortune']],
    ['ragi', 'Ragi', 'கேழ்வரகு', 'ragi kezhvaragu kelvaragu', '🟤', MILLET, '1kg'],
    ['kambu', 'Pearl millet', 'கம்பு', 'kambu bajra', '🌾', MILLET, '1kg'],
    ['thinai', 'Foxtail millet', 'தினை', 'thinai', '🌾', MILLET, '500g'],
    ['samai', 'Little millet', 'சாமை', 'samai', '🌾', MILLET, '500g'],
    ['varagu', 'Kodo millet', 'வரகு', 'varagu', '🌾', MILLET, '500g'],
    ['kuthiraivali', 'Barnyard millet', 'குதிரைவாலி', 'kuthiraivali', '🌾', MILLET, '500g'],
    ['wheat', 'Whole wheat', 'கோதுமை', 'gothumai godhumai', '🌾', FLOUR, '1kg'],
  ]),
  ...group('dal', [
    ['toor-dal', 'Toor dal', 'துவரம் பருப்பு', 'thuvaram paruppu thuvarai', '🟡', DAL, '1kg'],
    ['urad-dal', 'Urad dal', 'உளுத்தம் பருப்பு', 'ulutham paruppu ulundhu', '⚪', DAL, '1kg'],
    ['moong-dal', 'Moong dal', 'பாசிப் பருப்பு', 'paasi paruppu pasi', '🟨', DAL, '500g'],
    ['chana-dal', 'Chana dal', 'கடலைப் பருப்பு', 'kadalai paruppu', '🟠', DAL, '500g'],
    ['pottukadalai', 'Roasted gram', 'பொட்டுக்கடலை', 'pottukadalai pottu kadalai', '🟡', DAL, '250g'],
    ['masoor-dal', 'Masoor dal', 'மசூர் பருப்பு', 'masoor paruppu', '🔴', DAL, '500g'],
    ['green-gram', 'Green gram', 'பச்சைப் பயறு', 'pachai payaru', '🟢', DAL, '500g'],
    ['black-chana', 'Black chana', 'கருப்பு கொண்டைக்கடலை', 'karuppu kondaikadalai sundal', '🟤', DAL, '500g'],
    ['white-chana', 'Kabuli chana', 'வெள்ளை கொண்டைக்கடலை', 'vellai kondaikadalai channa', '⚪', DAL, '500g'],
    ['rajma', 'Rajma', 'ராஜ்மா', 'rajma kidney beans', '🫘', DAL, '500g'],
    ['karamani', 'Black-eyed beans', 'காராமணி', 'karamani thattai payaru', '🫘', DAL, '500g'],
    ['kollu', 'Horse gram', 'கொள்ளு', 'kollu', '🟤', DAL, '500g'],
    ['groundnut', 'Groundnut', 'வேர்க்கடலை', 'verkadalai kadalai peanut', '🥜', DAL, '500g'],
    ['dried-peas', 'Dried peas', 'பட்டாணி', 'pattani peas', '🟢', DAL, '500g'],
    ['mochai', 'Field beans', 'மொச்சை', 'mochai', '🫘', DAL, '250g'],
  ]),
  ...group('flour', [
    ['atta', 'Wheat flour (Atta)', 'கோதுமை மாவு', 'gothumai maavu atta chapathi', '🌾', FLOUR, '5kg', ['Aashirvaad', 'Pillsbury', 'Annapoorna']],
    ['maida', 'Maida', 'மைதா', 'maida', '🥣', ['500g', '1kg'], '1kg'],
    ['rava', 'Rava (Sooji)', 'ரவை', 'ravai rava sooji upma', '🥣', ['500g', '1kg'], '1kg'],
    ['samba-rava', 'Wheat rava', 'சம்பா ரவை', 'samba ravai godhumai rava', '🥣', ['500g', '1kg'], '500g'],
    ['rice-flour', 'Rice flour', 'அரிசி மாவு', 'arisi maavu', '🥣', ['500g', '1kg'], '1kg'],
    ['besan', 'Gram flour (Besan)', 'கடலை மாவு', 'kadalai maavu besan bajji', '🟡', ['500g', '1kg'], '500g'],
    ['ragi-flour', 'Ragi flour', 'ராகி மாவு', 'ragi maavu kezhvaragu', '🟤', ['500g', '1kg'], '500g'],
    ['corn-flour', 'Corn flour', 'சோள மாவு', 'sola maavu corn flour', '🌽', ['100g', '500g'], '100g'],
    ['idiyappam-flour', 'Idiyappam flour', 'இடியாப்ப மாவு', 'idiyappam maavu', '🍜', ['500g', '1kg'], '1kg', ['Anil', 'Aachi', 'Double Horse']],
    ['semiya', 'Vermicelli', 'சேமியா', 'semiya vermicelli payasam', '🍜', ['200g', '500g', '1kg'], '500g', ['Anil', 'Bambino', 'MTR']],
    ['aval', 'Poha (Aval)', 'அவல்', 'aval poha', '🍚', ['250g', '500g', '1kg'], '500g'],
    ['javvarisi', 'Sago', 'ஜவ்வரிசி', 'javvarisi sago sabudana', '⚪', ['250g', '500g'], '250g'],
  ]),
  ...group('spices', [
    ['mustard', 'Mustard seeds', 'கடுகு', 'kadugu', '⚫', SPICE, '100g'],
    ['cumin', 'Cumin', 'சீரகம்', 'seeragam jeera', '🟫', SPICE, '100g'],
    ['fenugreek', 'Fenugreek', 'வெந்தயம்', 'vendhayam venthayam methi', '🟨', SPICE, '100g'],
    ['pepper', 'Black pepper', 'மிளகு', 'milagu pepper', '⚫', SPICE, '100g'],
    ['dry-chilli', 'Dry red chilli', 'காய்ந்த மிளகாய்', 'kaindha milagai vathal', '🌶️', ['100g', '250g', '500g', '1kg'], '250g'],
    ['coriander-seeds', 'Coriander seeds', 'தனியா', 'dhaniya malli vidhai', '🟤', SPICE, '250g'],
    ['fennel', 'Fennel seeds', 'சோம்பு', 'sombu saunf', '🟢', SPICE, '100g'],
    ['cinnamon', 'Cinnamon', 'பட்டை', 'pattai lavangapattai', '🪵', SMALL_SPICE, '50g'],
    ['clove', 'Cloves', 'கிராம்பு', 'kirambu lavangam', '🟤', SMALL_SPICE, '25g'],
    ['cardamom', 'Cardamom', 'ஏலக்காய்', 'elakkai elaichi', '🟢', SMALL_SPICE, '25g'],
    ['bay-leaf', 'Bay leaf', 'பிரியாணி இலை', 'biriyani ilai bay leaf', '🍃', SMALL_SPICE, '25g'],
    ['star-anise', 'Star anise', 'அன்னாசிப் பூ', 'annasi poo', '⭐', SMALL_SPICE, '25g'],
    ['kalpasi', 'Stone flower', 'கல்பாசி', 'kalpasi', '🍂', SMALL_SPICE, '25g'],
    ['asafoetida', 'Asafoetida', 'பெருங்காயம்', 'perungayam hing', '🟨', ['50g', '100g'], '50g', ['LG', 'Ramdev', 'MDH']],
    ['tamarind', 'Tamarind', 'புளி', 'puli', '🟤', ['250g', '500g', '1kg'], '500g'],
    ['sesame', 'Sesame seeds', 'எள்ளு', 'ellu til', '⚪', SPICE, '100g'],
    ['poppy', 'Poppy seeds', 'கசகசா', 'kasakasa', '⚪', SMALL_SPICE, '50g'],
    ['garlic', 'Garlic', 'பூண்டு', 'poondu', '🧄', ['100g', '250g', '500g', '1kg'], '250g'],
  ]),
  ...group('powders', [
    ['turmeric', 'Turmeric powder', 'மஞ்சள் தூள்', 'manjal thool', '🟡', POWDER, '100g', MASALA_BRANDS],
    ['chilli-powder', 'Chilli powder', 'மிளகாய் தூள்', 'milagai thool', '🔴', POWDER, '200g', MASALA_BRANDS],
    ['coriander-powder', 'Coriander powder', 'மல்லித் தூள்', 'malli thool dhaniya', '🟤', POWDER, '200g', MASALA_BRANDS],
    ['sambar-powder', 'Sambar powder', 'சாம்பார் பொடி', 'sambar podi', '🍲', POWDER, '200g', MASALA_BRANDS],
    ['rasam-powder', 'Rasam powder', 'ரசப் பொடி', 'rasam podi', '🍲', POWDER, '100g', MASALA_BRANDS],
    ['kuzhambu-powder', 'Kuzhambu chilli powder', 'குழம்பு மிளகாய் தூள்', 'kuzhambu kulambu milagai thool', '🌶️', POWDER, '200g', MASALA_BRANDS],
    ['garam-masala', 'Garam masala', 'கரம் மசாலா', 'garam masala', '🟫', POWDER, '50g', MASALA_BRANDS],
    ['chicken-masala', 'Chicken masala', 'சிக்கன் மசாலா', 'chicken masala kozhi', '🍗', POWDER, '100g', MASALA_BRANDS],
    ['mutton-masala', 'Mutton masala', 'மட்டன் மசாலா', 'mutton masala', '🍖', POWDER, '100g', MASALA_BRANDS],
    ['fish-masala', 'Fish curry masala', 'மீன் குழம்பு மசாலா', 'meen kuzhambu masala fish', '🐟', POWDER, '100g', MASALA_BRANDS],
    ['biryani-masala', 'Biryani masala', 'பிரியாணி மசாலா', 'biriyani masala', '🍛', POWDER, '50g', MASALA_BRANDS],
    ['pepper-powder', 'Pepper powder', 'மிளகுத் தூள்', 'milagu thool', '⚫', POWDER, '50g', MASALA_BRANDS],
    ['idli-podi', 'Idli podi', 'இட்லி பொடி', 'idli podi milagai podi gun powder', '🌶️', POWDER, '200g', MASALA_BRANDS],
  ]),
  ...group('oil', [
    ['gingelly-oil', 'Gingelly oil', 'நல்லெண்ணெய்', 'nallennai sesame oil', '🫙', OIL, '1L', ['Idhayam', 'VVS', 'Anjali']],
    ['groundnut-oil', 'Groundnut oil', 'கடலை எண்ணெய்', 'kadalai ennai', '🫙', OIL, '1L', ['Idhayam', 'Gold Winner', 'Fortune']],
    ['sunflower-oil', 'Sunflower oil', 'சூரியகாந்தி எண்ணெய்', 'sooriyakanthi ennai refined', '🌻', OIL, '1L', ['Gold Winner', 'Fortune', 'Sunpure']],
    ['coconut-oil', 'Coconut oil (cooking)', 'தேங்காய் எண்ணெய்', 'thengai ennai', '🥥', OIL, '1L', ['Parachute', 'VVD', 'KPL']],
    ['ghee', 'Ghee', 'நெய்', 'nei ghee', '🧈', ['200ml', '500ml', '1L'], '500ml', ['Aavin', 'GRB', 'Aachi']],
    ['castor-oil', 'Castor oil', 'விளக்கெண்ணெய்', 'vilakkennai castor', '🫙', BOTTLE_S, '200ml'],
  ]),
  ...group('sweet', [
    ['sugar', 'Sugar', 'சர்க்கரை', 'sarkkarai seeni sugar', '🍬', ['500g', '1kg', '2kg', '5kg'], '2kg'],
    ['jaggery', 'Jaggery', 'வெல்லம்', 'vellam', '🟫', ['500g', '1kg'], '500g'],
    ['karupatti', 'Palm jaggery', 'கருப்பட்டி', 'karupatti panai vellam', '🟫', ['250g', '500g', '1kg'], '500g'],
    ['nattu-sakkarai', 'Country sugar', 'நாட்டுச் சர்க்கரை', 'nattu sakkarai', '🟤', ['500g', '1kg'], '500g'],
    ['kalkandu', 'Rock sugar', 'கற்கண்டு', 'kalkandu', '💎', ['100g', '250g', '500g'], '250g'],
    ['crystal-salt', 'Crystal salt', 'கல் உப்பு', 'kal uppu', '🧂', ['1kg'], '1kg'],
    ['salt', 'Salt (powder)', 'தூள் உப்பு', 'thool uppu salt', '🧂', ['1kg'], '1kg', ['Tata Salt', 'Annapurna', 'Aashirvaad']],
    ['honey', 'Honey', 'தேன்', 'then honey', '🍯', ['250g', '500g', '1kg'], '500g', ['Dabur', 'Patanjali']],
    ['cooking-soda', 'Cooking soda', 'சமையல் சோடா', 'samayal soda baking', '⚪', ['100g', '200g'], '100g'],
  ]),
  ...group('drinks', [
    ['tea', 'Tea powder', 'டீ தூள்', 'tea thool chai', '🍵', ['100g', '250g', '500g', '1kg'], '250g', ['3 Roses', 'Red Label', 'Taj Mahal', 'Tata Tea', 'Chakra Gold']],
    ['filter-coffee', 'Filter coffee powder', 'ஃபில்டர் காபி தூள்', 'filter kaapi coffee thool', '☕', ['100g', '250g', '500g'], '250g', ["Narasu's", 'Cothas', 'Leo', 'Bru Green Label']],
    ['instant-coffee', 'Instant coffee', 'இன்ஸ்டன்ட் காபி', 'instant coffee bru', '☕', ['50g', '100g', '200g'], '100g', ['Bru', 'Nescafe', 'Sunrise']],
    ['health-drink', 'Health drink', 'ஹெல்த் டிரிங்க்', 'horlicks boost bournvita', '🥤', ['500g', '1kg'], '500g', ['Horlicks', 'Boost', 'Bournvita', 'Complan']],
    ['sathu-maavu', 'Health mix', 'சத்து மாவு', 'sathu maavu health mix', '🥣', ['250g', '500g', '1kg'], '500g'],
    ['badam-mix', 'Badam drink mix', 'பாதாம் மிக்ஸ்', 'badam mix', '🥛', ['200g', '500g'], '200g', ['MTR', 'Sakthi']],
  ]),
  ...group('nuts', [
    ['cashew', 'Cashew', 'முந்திரி', 'munthiri cashew', '🥜', NUTS, '100g'],
    ['raisins', 'Raisins', 'உலர் திராட்சை', 'ular thiratchai kismis', '🍇', NUTS, '100g'],
    ['almonds', 'Almonds', 'பாதாம்', 'badam almond', '🌰', NUTS, '250g'],
    ['dates', 'Dates', 'பேரீச்சம்பழம்', 'peritchampazham dates', '🟤', ['250g', '500g', '1kg'], '500g'],
    ['pista', 'Pistachio', 'பிஸ்தா', 'pista', '🟢', NUTS, '100g'],
    ['walnut', 'Walnut', 'வால்நட்', 'walnut akrot', '🌰', NUTS, '100g'],
    ['copra', 'Dry coconut', 'கொப்பரைத் தேங்காய்', 'kopparai copra', '🥥', ['250g', '500g'], '250g'],
  ]),
  ...group('snacks', [
    ['appalam', 'Appalam', 'அப்பளம்', 'appalam papad', '🫓', ['1pk', '2pk', '5pk'], '2pk'],
    ['vadagam', 'Vadagam', 'வடகம்', 'vadagam vathal', '🍘', ['1pk', '2pk'], '1pk'],
    ['pickle', 'Pickle', 'ஊறுகாய்', 'oorugai pickle mango lemon', '🫙', ['200g', '300g', '500g', '1kg'], '300g', ['Aachi', "Mother's", 'Priya']],
    ['biscuits', 'Biscuits', 'பிஸ்கட்', 'biscuit', '🍪', ['1pk', '2pk', '5pk'], '2pk', ['Marie Gold', 'Good Day', 'Parle-G', 'Bourbon', 'Milk Bikis']],
    ['rusk', 'Rusk', 'ரஸ்க்', 'rusk', '🍞', ['1pk', '2pk'], '1pk'],
    ['noodles', 'Noodles', 'நூடுல்ஸ்', 'noodles maggi', '🍜', ['1pk', '4pk', '8pk'], '4pk', ['Maggi', 'Yippee', 'Top Ramen']],
    ['oats', 'Oats', 'ஓட்ஸ்', 'oats', '🥣', ['500g', '1kg'], '1kg', ['Quaker', 'Saffola']],
    ['cornflakes', 'Cornflakes', 'கார்ன் ஃப்ளேக்ஸ்', 'cornflakes kellogg', '🥣', ['250g', '500g'], '500g'],
    ['murukku', 'Murukku', 'முறுக்கு', 'murukku', '🥨', ['200g', '500g'], '200g'],
    ['mixture', 'Mixture', 'மிக்சர்', 'mixture kaaram', '🥗', ['200g', '500g'], '200g'],
    ['ketchup', 'Tomato ketchup', 'டொமேட்டோ சாஸ்', 'sauce ketchup', '🍅', ['200g', '500g', '1kg'], '500g', ['Kissan', 'Maggi']],
    ['jam', 'Jam', 'ஜாம்', 'jam', '🍓', ['200g', '500g'], '500g', ['Kissan']],
    ['jamun-mix', 'Gulab jamun mix', 'குலாப் ஜாமூன் மிக்ஸ்', 'gulab jamun mix', '🍮', ['1pk', '2pk'], '1pk', ['GRB', 'MTR', 'Aachi']],
  ]),
  ...group('dairy', [
    ['milk', 'Milk', 'பால்', 'paal milk', '🥛', ['500ml', '1L'], '500ml', ['Aavin', 'Arokya', 'Heritage']],
    ['curd', 'Curd', 'தயிர்', 'thayir curd', '🥣', ['200g', '500g', '1kg'], '500g'],
    ['butter', 'Butter', 'வெண்ணெய்', 'vennai butter', '🧈', ['100g', '500g'], '100g', ['Amul', 'Aavin']],
    ['paneer', 'Paneer', 'பனீர்', 'paneer', '🧀', ['200g'], '200g'],
    ['bread', 'Bread', 'பிரெட்', 'rotti bread', '🍞', PACK, '1pk'],
    ['eggs', 'Eggs', 'முட்டை', 'muttai egg', '🥚', ['6pc', '12pc', '30pc'], '12pc'],
  ]),
  ...group('pooja', [
    ['camphor', 'Camphor', 'கற்பூரம்', 'karpooram camphor', '⚪', ['1pk', '2pk'], '1pk'],
    ['agarbatti', 'Incense sticks', 'ஊதுபத்தி', 'oodhubathi agarbatti', '🪔', ['1pk', '2pk'], '1pk', ['Cycle', 'Zed Black', 'Mangaldeep']],
    ['sambrani', 'Sambrani', 'சாம்பிராணி', 'sambrani dhoop', '💨', ['1pk', '2pk'], '1pk'],
    ['kumkum', 'Kumkum', 'குங்குமம்', 'kungumam kumkum', '🔴', ['1pk'], '1pk'],
    ['vibhuti', 'Vibhuti', 'விபூதி', 'vibhuti thiruneer', '⚪', ['1pk'], '1pk'],
    ['sandal', 'Sandal powder', 'சந்தனம்', 'sandhanam sandal', '🟫', ['1pk'], '1pk'],
    ['virali-manjal', 'Turmeric (whole)', 'விரலி மஞ்சள்', 'virali manjal', '🟡', ['100g', '250g'], '100g'],
    ['wicks', 'Lamp wicks', 'திரி', 'thiri vilakku', '🕯️', ['1pk', '2pk'], '1pk'],
    ['deepam-oil', 'Lamp oil', 'தீப எண்ணெய்', 'deepa ennai vilakku', '🪔', ['500ml', '1L'], '1L'],
    ['matchbox', 'Matchbox', 'தீப்பெட்டி', 'theepetti matchbox', '🔥', ['1pk', '10pc'], '1pk'],
  ]),
  ...group('care', [
    ['bath-soap', 'Bath soap', 'குளியல் சோப்பு', 'kuliyal soap', '🧼', SOAP, '4pk', ['Hamam', 'Medimix', 'Lifebuoy', 'Santoor', 'Mysore Sandal', 'Dove', 'Pears']],
    ['shampoo', 'Shampoo', 'ஷாம்பு', 'shampoo', '🧴', BOTTLE_M, '340ml', ['Clinic Plus', 'Sunsilk', 'Head & Shoulders', 'Dove', 'Chik', 'Pantene']],
    ['conditioner', 'Conditioner', 'கண்டிஷனர்', 'conditioner hair', '🧴', ['80ml', '180ml', '340ml'], '180ml', ['Dove', 'Sunsilk', 'Pantene', 'TRESemmé']],
    ['hair-oil', 'Hair oil', 'தலை எண்ணெய்', 'thalai ennai hair oil', '🫙', BOTTLE_S, '200ml', ['Parachute', 'VVD', 'Dabur Amla', 'Indulekha']],
    ['toothpaste', 'Toothpaste', 'பற்பசை', 'parpasai toothpaste colgate', '🪥', ['100g', '150g', '200g'], '150g', ['Colgate', 'Close-Up', 'Pepsodent', 'Dabur Red', 'Sensodyne']],
    ['toothbrush', 'Toothbrush', 'பல் துலக்கி', 'pal thulakki brush', '🪥', PIECE, '1pc', ['Colgate', 'Oral-B']],
    ['face-wash', 'Face wash', 'ஃபேஸ் வாஷ்', 'face wash', '🧴', ['50ml', '100ml', '150ml'], '100ml', ['Himalaya', "Pond's", 'Garnier']],
    ['body-lotion', 'Body lotion', 'பாடி லோஷன்', 'body lotion cream', '🧴', ['100ml', '200ml', '400ml'], '200ml', ['Vaseline', 'Nivea']],
    ['talc', 'Talcum powder', 'பவுடர்', 'powder talc', '🫧', ['100g', '200g', '400g'], '200g', ["Pond's", 'Cuticura', 'Santoor']],
    ['shaving-cream', 'Shaving cream', 'ஷேவிங் கிரீம்', 'shaving cream foam', '🪒', ['1pc'], '1pc', ['Gillette', 'Old Spice']],
    ['razor', 'Razor', 'ரேசர்', 'razor blade', '🪒', ['1pc', '3pk'], '1pc', ['Gillette']],
    ['deodorant', 'Deodorant', 'டியோடரன்ட்', 'deo deodorant spray', '🧴', PIECE, '1pc', ['Fogg', 'Axe', 'Nivea']],
    ['sanitary-pads', 'Sanitary pads', 'நாப்கின்', 'napkin pads whisper', '🩷', ['1pk', '2pk'], '1pk', ['Whisper', 'Stayfree', 'Sofy']],
    ['hand-wash', 'Hand wash', 'ஹேண்ட் வாஷ்', 'hand wash', '🧼', ['200ml', '750ml'], '200ml', ['Dettol', 'Lifebuoy', 'Savlon']],
    ['diapers', 'Diapers', 'டயப்பர்', 'diaper pampers', '👶', ['1pk'], '1pk', ['Pampers', 'Huggies', 'MamyPoko']],
  ]),
  ...group('cleaning', [
    ['lizol', 'Lizol (floor cleaner)', 'லைசால் (தரை சுத்தம்)', 'lizol floor cleaner tharai', '🧴', ['500ml', '975ml', '2L'], '975ml', ['Lizol', 'Domex', 'Dettol']],
    ['harpic', 'Harpic (toilet cleaner)', 'ஹார்பிக் (டாய்லெட் கிளீனர்)', 'harpic toilet cleaner', '🚽', ['500ml', '1L'], '500ml', ['Harpic', 'Domex', 'Sanifresh']],
    ['colin', 'Colin (glass cleaner)', 'கோலின் (கண்ணாடி சுத்தம்)', 'colin glass cleaner', '🪟', ['250ml', '500ml'], '500ml', ['Colin']],
    ['vim-bar', 'Vim bar (dish wash)', 'விம் பார் (பாத்திரம்)', 'vim bar paathiram dish', '🧽', ['1pc', '3pk'], '3pk', ['Vim', 'Exo', 'Pril']],
    ['dish-liquid', 'Dish wash liquid', 'பாத்திரம் கழுவும் திரவம்', 'vim liquid dish wash gel', '🧴', ['250ml', '500ml', '1L'], '500ml', ['Vim', 'Pril', 'Exo']],
    ['washing-powder', 'Washing powder', 'சலவைத் தூள்', 'surf excel washing powder salavai', '🫧', ['500g', '1kg', '2kg', '4kg'], '1kg', ['Surf Excel', 'Ariel', 'Tide', 'Rin', 'Wheel', 'Henko']],
    ['washing-liquid', 'Washing liquid', 'சலவை திரவம்', 'washing liquid matic', '🧴', ['500ml', '1L', '2L'], '1L', ['Surf Excel Matic', 'Ariel Matic', 'Comfort']],
    ['washing-bar', 'Washing bar', 'சலவை சோப்பு', 'rin bar 501 washing soap', '🧼', ['1pc', '4pk'], '4pk', ['Rin', '501', 'Surf Excel']],
    ['comfort', 'Comfort (fabric conditioner)', 'கம்ஃபர்ட் (துணி மென்மை)', 'comfort fabric conditioner softener', '🌸', ['220ml', '430ml', '860ml'], '860ml', ['Comfort', 'Downy']],
    ['ujala', 'Ujala (whitener)', 'உஜாலா (நீலம்)', 'ujala neelam blue whitener', '💧', ['75ml', '250ml'], '250ml', ['Ujala', 'Robin Blue']],
    ['dettol', 'Dettol (antiseptic)', 'டெட்டால்', 'dettol antiseptic', '🩹', ['125ml', '250ml', '550ml'], '250ml', ['Dettol', 'Savlon']],
    ['phenyl', 'Phenyl', 'பினாயில்', 'phenyl phenoil', '🧪', ['1L', '5L'], '1L'],
    ['naphthalene', 'Naphthalene balls', 'ரசக் கற்பூரம்', 'rasa karpooram naphthalene', '⚪', ['1pk'], '1pk', ['Odonil']],
    ['scrubber', 'Scrub pad', 'ஸ்க்ரப்பர் (பாத்திரம் தேய்க்க)', 'scrubber scotch brite steel', '🧽', ['1pc', '3pk'], '3pk', ['Scotch-Brite']],
    ['mosquito-refill', 'Mosquito refill', 'கொசு விரட்டி', 'kosu virati good knight all out', '🦟', ['1pc', '2pk'], '1pc', ['Good Knight', 'All Out', 'Mortein']],
    ['mosquito-coil', 'Mosquito coil', 'கொசுவர்த்திச் சுருள்', 'kosuvarthi coil', '🌀', ['1pk'], '1pk', ['Good Knight', 'Mortein']],
    ['garbage-bags', 'Garbage bags', 'குப்பைப் பை', 'kuppai pai garbage bag', '🗑️', ['1pk', '2pk'], '1pk'],
    ['room-freshener', 'Room freshener', 'அறை நறுமணம்', 'room freshener odonil', '🌼', PIECE, '1pc', ['Odonil', 'Godrej aer', 'Air Wick']],
    ['tissue', 'Tissue paper', 'டிஷ்யூ பேப்பர்', 'tissue paper napkin', '🧻', ['1pk', '2pk'], '1pk'],
    ['broom', 'Broom', 'துடைப்பம்', 'thudaippam vilakkumaru broom', '🧹', PIECE, '1pc'],
    ['mop', 'Mop', 'மாப்', 'mop floor', '🧹', PIECE, '1pc'],
  ]),
];

export const BASE_ITEMS_BY_ID: Record<string, Item> = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

/** Default sizes for user-created items, per category. */
export const CATEGORY_DEFAULT_SIZES: Record<CategoryId, Size[]> = {
  rice: RICE_BAG,
  dal: DAL,
  flour: FLOUR,
  spices: SPICE,
  powders: POWDER,
  oil: OIL,
  sweet: ['500g', '1kg', '2kg'],
  drinks: ['100g', '250g', '500g'],
  nuts: NUTS,
  snacks: ['1pk', '2pk'],
  dairy: ['1pk'],
  pooja: ['1pk'],
  care: ['1pc', '1pk'],
  cleaning: ['1pc', '1pk'],
};

// ---- Ready-made lists ----

export type Template = {
  id: string;
  en: string;
  ta: string;
  emoji: string;
  color: string;
  items: [itemId: string, size?: Size][];
};

export const TEMPLATES: Template[] = [
  {
    id: 'monthly',
    en: 'Monthly groceries',
    ta: 'மாத மளிகை',
    emoji: '🛒',
    color: '#0B6E4F',
    items: [
      ['ponni-rice', '25kg'], ['idli-rice', '5kg'], ['toor-dal', '1kg'], ['urad-dal', '1kg'], ['moong-dal', '500g'],
      ['chana-dal', '500g'], ['pottukadalai', '250g'], ['rava', '1kg'], ['atta', '5kg'], ['mustard', '100g'],
      ['cumin', '100g'], ['fenugreek', '100g'], ['pepper', '100g'], ['dry-chilli', '250g'], ['tamarind', '500g'],
      ['turmeric', '100g'], ['chilli-powder', '200g'], ['coriander-powder', '200g'], ['sambar-powder', '200g'],
      ['rasam-powder', '100g'], ['asafoetida', '50g'], ['gingelly-oil', '1L'], ['sunflower-oil', '2L'],
      ['sugar', '2kg'], ['salt', '1kg'], ['tea', '250g'], ['filter-coffee', '250g'],
    ],
  },
  {
    id: 'cleaning',
    en: 'Cleaning',
    ta: 'சுத்தம் செய்ய',
    emoji: '🧽',
    color: '#4338CA',
    items: [
      ['lizol'], ['harpic'], ['vim-bar'], ['dish-liquid'], ['washing-powder'], ['washing-bar'], ['comfort'],
      ['garbage-bags'], ['mosquito-refill'], ['scrubber'],
    ],
  },
  {
    id: 'toiletries',
    en: 'Toiletries',
    ta: 'குளியல் பொருட்கள்',
    emoji: '🧴',
    color: '#0E7490',
    items: [['bath-soap'], ['shampoo'], ['conditioner'], ['toothpaste'], ['hair-oil'], ['talc'], ['hand-wash']],
  },
  {
    id: 'pooja',
    en: 'Pooja',
    ta: 'பூஜை',
    emoji: '🪔',
    color: '#C026D3',
    items: [['camphor'], ['agarbatti'], ['sambrani'], ['kumkum'], ['vibhuti'], ['wicks'], ['deepam-oil'], ['matchbox']],
  },
  {
    id: 'festival',
    en: 'Festival sweets',
    ta: 'பண்டிகை இனிப்பு',
    emoji: '🎉',
    color: '#DB2777',
    items: [
      ['raw-rice', '5kg'], ['jaggery', '1kg'], ['ghee', '500ml'], ['cashew', '250g'], ['raisins', '100g'],
      ['cardamom', '25g'], ['moong-dal', '500g'], ['besan', '1kg'], ['sugar', '2kg'], ['semiya', '500g'],
    ],
  },
];

/** Items shown under "Popular" before the user has any history. */
export const POPULAR = [
  'toor-dal', 'ponni-rice', 'urad-dal', 'gingelly-oil', 'sambar-powder', 'tea', 'filter-coffee', 'sugar',
  'lizol', 'washing-powder', 'bath-soap', 'toothpaste',
];
