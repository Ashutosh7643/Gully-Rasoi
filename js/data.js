/* =========================================================
   GULLY RASOI — CONTENT DATA
========================================================= */

// Category → gradient + icon key, used to render a stylised
// illustrated "plate" for every dish instead of stock photography.
const CATEGORY_STYLES = {
  street:   { grad: ['#FF9933', '#7B1E1E'], icon: 'chaat' },
  north:    { grad: ['#D4AF37', '#7B1E1E'], icon: 'curry' },
  south:    { grad: ['#FF9933', '#D4AF37'], icon: 'dosa'  },
  biryani:  { grad: ['#7B1E1E', '#FF9933'], icon: 'biryani' },
  chinese:  { grad: ['#D4AF37', '#FF9933'], icon: 'noodles' },
  dessert:  { grad: ['#7B1E1E', '#D4AF37'], icon: 'dessert' },
  drinks:   { grad: ['#FF9933', '#D4AF37'], icon: 'drink' }
};

function dishIconSVG(icon){
  const icons = {
    chaat: `<circle cx="50" cy="55" r="34" fill="rgba(255,248,231,.12)"/><circle cx="50" cy="55" r="26" fill="none" stroke="#FFF8E7" stroke-width="1.5" opacity=".5"/><circle cx="38" cy="48" r="3" fill="#FFF8E7"/><circle cx="55" cy="42" r="2.4" fill="#FFF8E7"/><circle cx="62" cy="58" r="2.8" fill="#FFF8E7"/><circle cx="44" cy="62" r="2.2" fill="#FFF8E7"/><circle cx="58" cy="66" r="2" fill="#FFF8E7"/>`,
    curry: `<ellipse cx="50" cy="62" rx="36" ry="14" fill="rgba(255,248,231,.1)"/><path d="M22 58 a28 20 0 0 1 56 0z" fill="rgba(255,248,231,.18)"/><circle cx="42" cy="50" r="4" fill="#FFF8E7" opacity=".6"/><circle cx="58" cy="46" r="3" fill="#FFF8E7" opacity=".5"/>`,
    dosa: `<path d="M20 60 Q50 20 80 60 Q65 78 50 62 Q35 78 20 60Z" fill="rgba(255,248,231,.16)"/><circle cx="50" cy="58" r="3" fill="#FFF8E7" opacity=".5"/>`,
    biryani: `<ellipse cx="50" cy="66" rx="32" ry="10" fill="rgba(255,248,231,.1)"/><path d="M26 66 Q30 30 50 30 Q70 30 74 66Z" fill="rgba(255,248,231,.18)"/><path d="M50 22 q4 8 0 14 q-4 -6 0 -14" fill="#FFF8E7" opacity=".5"/>`,
    noodles: `<circle cx="50" cy="55" r="32" fill="rgba(255,248,231,.1)"/><path d="M26 50 q10 -14 24 0 q10 14 24 0" fill="none" stroke="#FFF8E7" stroke-width="2" opacity=".55"/><path d="M26 62 q10 -14 24 0 q10 14 24 0" fill="none" stroke="#FFF8E7" stroke-width="2" opacity=".4"/>`,
    dessert: `<circle cx="50" cy="55" r="22" fill="rgba(255,248,231,.2)"/><path d="M50 33 q14 10 4 26" fill="none" stroke="#FFF8E7" stroke-width="2" opacity=".5"/>`,
    drink: `<path d="M36 30h28l-5 46a4 4 0 01-4 4H45a4 4 0 01-4-4z" fill="rgba(255,248,231,.16)"/><line x1="50" y1="14" x2="50" y2="34" stroke="#FFF8E7" stroke-width="2" opacity=".6"/>`
  };
  return icons[icon] || icons.curry;
}

function renderDishSVG(icon){
  return `<svg viewBox="0 0 100 100">${dishIconSVG(icon)}</svg>`;
}

// ---------------------------------------------------------
// Dishes
// ---------------------------------------------------------
const SIGNATURE_DISHES = [
  { name:'Butter Chicken', cat:'north', price:'₹495', desc:'Charcoal-smoked chicken in a velvet tomato-butter gravy.', rating:4.9, veg:false, popular:true },
  { name:'Hyderabadi Dum Biryani', cat:'biryani', price:'₹565', desc:'Slow-cooked under a dough seal with saffron and fried onion.', rating:4.9, veg:false, popular:true },
  { name:'Paneer Butter Masala', cat:'north', price:'₹425', desc:'Cottage cheese cubes bathed in a silky cashew-tomato sauce.', rating:4.7, veg:true, popular:true },
  { name:'Masala Dosa', cat:'south', price:'₹255', desc:'Crisp rice crepe folded over a turmeric potato filling.', rating:4.8, veg:true, popular:false },
  { name:'Tandoori Kebab Platter', cat:'north', price:'₹610', desc:'A trio of clay-oven kebabs with mint and pomegranate chutney.', rating:4.8, veg:false, popular:true }
];

const STREET_FOOD = [
  { name:'Pani Puri', cat:'street', price:'₹129', desc:'Crisp puris, tangy tamarind water, spiced potato filling.', rating:4.8, veg:true, popular:true },
  { name:'Bhel Puri', cat:'street', price:'₹139', desc:'Puffed rice tossed with sev, onion and three chutneys.', rating:4.6, veg:true, popular:false },
  { name:'Sev Puri', cat:'street', price:'₹145', desc:'Flat puris layered with potato, chutneys and crunchy sev.', rating:4.6, veg:true, popular:false },
  { name:'Dahi Puri', cat:'street', price:'₹155', desc:'Puris filled with curd, chutney and pomegranate pearls.', rating:4.7, veg:true, popular:false },
  { name:'Pav Bhaji', cat:'street', price:'₹185', desc:'Buttered pav with a mash of slow-cooked vegetables.', rating:4.8, veg:true, popular:true },
  { name:'Vada Pav', cat:'street', price:'₹99', desc:'Mumbai\'s favourite — spiced potato fritter in a soft bun.', rating:4.7, veg:true, popular:true },
  { name:'Samosa Chaat', cat:'street', price:'₹165', desc:'Crushed samosas layered with curd, chutneys and sev.', rating:4.6, veg:true, popular:false }
];

const CHEF_SPECIALS = [
  { name:'Galouti Kebab', cat:'north', price:'₹640', desc:'Melt-in-mouth minced lamb, a Lucknowi Nawabi classic.', rating:5.0, veg:false, popular:true },
  { name:'Chettinad Chicken', cat:'south', price:'₹520', desc:'Fiery Tamil coastal curry with roasted spice and coconut.', rating:4.8, veg:false, popular:false },
  { name:'Truffle Kulcha', cat:'north', price:'₹395', desc:'Stuffed tandoori kulcha finished with black truffle butter.', rating:4.7, veg:true, popular:true },
  { name:'Saffron Rasmalai Cheesecake', cat:'dessert', price:'₹345', desc:'A fine-dining twist on the Bengali classic.', rating:4.9, veg:true, popular:true }
];

const MENU_CATEGORIES = [
  {
    id:'street', label:'Street Food',
    items:[
      { name:'Pani Puri', price:'₹129', desc:'Crisp puris, tangy tamarind water, spiced potato filling.', rating:4.8, veg:true, popular:true },
      { name:'Bhel Puri', price:'₹139', desc:'Puffed rice tossed with sev, onion and three chutneys.', rating:4.6, veg:true },
      { name:'Sev Puri', price:'₹145', desc:'Flat puris layered with potato, chutneys and crunchy sev.', rating:4.6, veg:true },
      { name:'Dahi Puri', price:'₹155', desc:'Puris filled with curd, chutney and pomegranate pearls.', rating:4.7, veg:true },
      { name:'Pav Bhaji', price:'₹185', desc:'Buttered pav with a mash of slow-cooked vegetables.', rating:4.8, veg:true, popular:true },
      { name:'Vada Pav', price:'₹99', desc:'Spiced potato fritter in a soft bun, Mumbai style.', rating:4.7, veg:true, popular:true },
      { name:'Samosa Chaat', price:'₹165', desc:'Crushed samosas layered with curd, chutneys and sev.', rating:4.6, veg:true }
    ]
  },
  {
    id:'north', label:'North Indian',
    items:[
      { name:'Butter Chicken', price:'₹495', desc:'Charcoal-smoked chicken in a velvet tomato-butter gravy.', rating:4.9, veg:false, popular:true },
      { name:'Chicken Tikka', price:'₹450', desc:'Yogurt-marinated chicken, char-grilled in the tandoor.', rating:4.7, veg:false },
      { name:'Paneer Butter Masala', price:'₹425', desc:'Cottage cheese in a silky cashew-tomato sauce.', rating:4.7, veg:true, popular:true },
      { name:'Dal Makhani', price:'₹365', desc:'Black lentils, slow-simmered overnight with butter and cream.', rating:4.8, veg:true },
      { name:'Kadai Paneer', price:'₹415', desc:'Paneer and peppers tossed in a coarse kadai masala.', rating:4.5, veg:true },
      { name:'Butter Naan', price:'₹85', desc:'Tandoor-baked leavened bread, brushed with butter.', rating:4.6, veg:true },
      { name:'Tandoori Roti', price:'₹55', desc:'Whole-wheat bread from the clay oven.', rating:4.4, veg:true }
    ]
  },
  {
    id:'south', label:'South Indian',
    items:[
      { name:'Masala Dosa', price:'₹255', desc:'Crisp rice crepe folded over a turmeric potato filling.', rating:4.8, veg:true, popular:true },
      { name:'Mysore Dosa', price:'₹275', desc:'Dosa spread with fiery red chutney before the fold.', rating:4.7, veg:true },
      { name:'Idli', price:'₹165', desc:'Steamed rice cakes served with sambar and chutney.', rating:4.6, veg:true },
      { name:'Medu Vada', price:'₹175', desc:'Crisp lentil doughnuts, soft within, sambar on the side.', rating:4.5, veg:true },
      { name:'Uttapam', price:'₹235', desc:'Thick savoury pancake topped with onion and tomato.', rating:4.5, veg:true }
    ]
  },
  {
    id:'biryani', label:'Biryani',
    items:[
      { name:'Chicken Biryani', price:'₹465', desc:'Layered basmati and chicken, dum-cooked with whole spice.', rating:4.8, veg:false, popular:true },
      { name:'Mutton Biryani', price:'₹595', desc:'Tender mutton, slow-cooked beneath a sealed pot of rice.', rating:4.9, veg:false },
      { name:'Veg Biryani', price:'₹385', desc:'Seasonal vegetables and paneer in fragrant saffron rice.', rating:4.5, veg:true },
      { name:'Hyderabadi Dum Biryani', price:'₹565', desc:'The Nizami classic, sealed and slow-cooked to order.', rating:4.9, veg:false, popular:true }
    ]
  },
  {
    id:'chinese', label:'Chinese Fusion',
    items:[
      { name:'Hakka Noodles', price:'₹295', desc:'Wok-tossed noodles with julienned vegetables, Indo-Chinese style.', rating:4.4, veg:true },
      { name:'Fried Rice', price:'₹285', desc:'Wok rice with egg, spring onion and soy.', rating:4.4, veg:true },
      { name:'Chilli Paneer', price:'₹355', desc:'Crisp paneer tossed in a sweet-spicy chilli glaze.', rating:4.6, veg:true, popular:true },
      { name:'Chilli Chicken', price:'₹385', desc:'Wok-fried chicken in a fiery garlic-chilli sauce.', rating:4.6, veg:false },
      { name:'Momos', price:'₹245', desc:'Steamed dumplings, chicken or vegetable, served with chilli oil.', rating:4.7, veg:true, popular:true }
    ]
  },
  {
    id:'dessert', label:'Desserts',
    items:[
      { name:'Gulab Jamun', price:'₹145', desc:'Milk dumplings soaked in rose-cardamom syrup.', rating:4.8, veg:true, popular:true },
      { name:'Rasmalai', price:'₹165', desc:'Soft paneer discs in saffron-scented reduced milk.', rating:4.7, veg:true },
      { name:'Jalebi', price:'₹135', desc:'Crisp saffron spirals, hot from the syrup.', rating:4.6, veg:true },
      { name:'Kulfi', price:'₹155', desc:'Dense, slow-churned pistachio milk ice.', rating:4.7, veg:true },
      { name:'Gajar Halwa', price:'₹175', desc:'Carrot slow-cooked in milk and ghee, finished with nuts.', rating:4.6, veg:true }
    ]
  },
  {
    id:'drinks', label:'Drinks',
    items:[
      { name:'Mango Lassi', price:'₹165', desc:'Churned yogurt with Alphonso mango pulp.', rating:4.8, veg:true, popular:true },
      { name:'Sweet Lassi', price:'₹135', desc:'Classic churned yogurt, lightly sweetened.', rating:4.5, veg:true },
      { name:'Masala Chai', price:'₹95', desc:'Spiced milk tea, simmered the roadside way.', rating:4.7, veg:true },
      { name:'Cold Coffee', price:'₹185', desc:'Whipped cold brew with a scoop of ice cream.', rating:4.5, veg:true },
      { name:'Fresh Lime Soda', price:'₹115', desc:'Sweet, salted, or mixed — always fresh-squeezed.', rating:4.4, veg:true }
    ]
  }
];

// ---------------------------------------------------------
// Gallery
// ---------------------------------------------------------
const GALLERY_ITEMS = [
  { label:'The Tandoor Corner', h:260, cat:'kitchen', icon:'curry' },
  { label:'Butter Chicken, Table-Side', h:320, cat:'dish', icon:'curry' },
  { label:'Chef Aarav at the Pass', h:230, cat:'chef', icon:'biryani' },
  { label:'Diwali Night, 2025', h:300, cat:'festival', icon:'dessert' },
  { label:'Dosa on the Live Griddle', h:270, cat:'kitchen', icon:'dosa' },
  { label:'The Main Dining Room', h:240, cat:'ambience', icon:'drink' },
  { label:'Hyderabadi Biryani Seal', h:310, cat:'dish', icon:'biryani' },
  { label:'Chaat Counter, Peak Hour', h:250, cat:'kitchen', icon:'chaat' },
  { label:'Holi Celebrations', h:290, cat:'festival', icon:'dessert' }
];

// ---------------------------------------------------------
// Events
// ---------------------------------------------------------
const EVENTS = [
  { name:'Punjabi Food Festival', day:'20', mon:'Jul', time:'7:00 PM – 11:00 PM', desc:'A week of Amritsari classics, live tandoor and bhangra beats.', icon:'🎪' },
  { name:'Live Bollywood Music Night', day:'25', mon:'Jul', time:'8:30 PM Onward', desc:'Retro Bollywood covers with your Friday night dinner.', icon:'🎶' },
  { name:'South Indian Food Week', day:'03', mon:'Aug', time:'12:00 PM – 11:00 PM', desc:'Udupi classics from dosa to filter coffee, all week long.', icon:'🥥' },
  { name:'Independence Day Thali', day:'15', mon:'Aug', time:'1:00 PM – 4:00 PM', desc:'A tri-colour thali celebrating regional India.', icon:'🇮🇳' },
  { name:'Family Buffet Sunday', day:'Every', mon:'Sun', time:'1:00 PM – 4:00 PM', desc:'Unlimited regional favourites for the whole table.', icon:'🍽️' },
  { name:'Diwali Special Dinner', day:'08', mon:'Nov', time:'6:00 PM – 11:30 PM', desc:'A festival tasting menu with sweets, diyas and fireworks view.', icon:'🪔' }
];

// ---------------------------------------------------------
// Testimonials
// ---------------------------------------------------------
const TESTIMONIALS = [
  { name:'Rhea Kapoor', role:'Mumbai', rating:5, quote:'The butter chicken tastes like my grandmother\'s kitchen — but the room feels like Bandra\'s finest.' },
  { name:'Arjun Mehta', role:'Pune', rating:5, quote:'Gully Rasoi is the rare place that makes chaat feel like haute cuisine, without losing the chaos we love.' },
  { name:'Sanya Iyer', role:'Bengaluru', rating:4.5, quote:'Their dosa counter alone is worth the drive. The filter coffee closed the meal perfectly.' },
  { name:'Karan Bhatt', role:'Delhi', rating:5, quote:'Booked for an anniversary — the tandoori kebab platter and the service made it unforgettable.' },
  { name:'Meera Nair', role:'Kochi', rating:4.5, quote:'Every regional cuisine on one menu, and every single one tastes like it has its own dedicated kitchen.' },
  { name:'Ashutosh Sharma', role:'Mumbai', rating:5, quote:'The paneer butter masala and truffle kulchas are out of this world! Gully Rasoi has captured the true heart of Indian street food and served it with unparalleled elegance.' }
];

// ---------------------------------------------------------
// Image Asset Mappings
// ---------------------------------------------------------
const DISH_IMAGES = {
  // Signature
  'Butter Chicken': 'images/butter_chicken.png',
  'Hyderabadi Dum Biryani': 'images/hyderabadi_biryani.png',
  'Paneer Butter Masala': 'images/paneer_butter_masala.png',
  'Masala Dosa': 'images/masala_dosa.png',
  'Tandoori Kebab Platter': 'images/kebab_platter.png',

  // Street
  'Pani Puri': 'images/pani_puri.png',
  'Bhel Puri': 'images/bhel_puri.png',
  'Sev Puri': 'images/sev_puri.png',
  'Dahi Puri': 'images/dahi_puri.png',
  'Pav Bhaji': 'images/pav_bhaji.png',
  'Vada Pav': 'images/vada_pav.png',
  'Samosa Chaat': 'images/samosa_chaat.png',

  // Chef Specials
  'Galouti Kebab': 'images/kebab_platter.png',
  'Chettinad Chicken': 'images/chettinad_chicken.png',
  'Truffle Kulcha': 'images/truffle_kulcha.png',
  'Saffron Rasmalai Cheesecake': 'images/rasmalai_cheesecake.png',

  // North Indian
  'Chicken Tikka': 'images/chicken_tikka.png',
  'Dal Makhani': 'images/dal_makhani.png',
  'Kadai Paneer': 'images/kadai_paneer.png',
  'Butter Naan': 'images/butter_naan.png',
  'Tandoori Roti': 'images/tandoori_roti.png',

  // South Indian
  'Mysore Dosa': 'images/mysore_dosa.png',
  'Idli': 'images/idli.png',
  'Medu Vada': 'images/medu_vada.png',
  'Uttapam': 'images/uttapam.png',

  // Biryani
  'Chicken Biryani': 'images/chicken_biryani.png',
  'Mutton Biryani': 'images/mutton_biryani.png',
  'Veg Biryani': 'images/veg_biryani.png',

  // Chinese
  'Hakka Noodles': 'images/hakka_noodles.png',
  'Fried Rice': 'images/fried_rice.png',
  'Chilli Paneer': 'images/chilli_paneer.png',
  'Chilli Chicken': 'images/chilli_chicken.png',
  'Momos': 'images/momos.png',

  // Desserts
  'Gulab Jamun': 'images/gulab_jamun.png',
  'Rasmalai': 'images/rasmalai.png',
  'Jalebi': 'images/jalebi.png',
  'Kulfi': 'images/kulfi.png',
  'Gajar Halwa': 'images/gajar_halwa.png',

  // Drinks
  'Mango Lassi': 'images/mango_lassi.png',
  'Sweet Lassi': 'images/mango_lassi.png',
  'Masala Chai': 'images/masala_chai.png',
  'Cold Coffee': 'images/cold_coffee.png',
  'Fresh Lime Soda': 'images/fresh_lime_soda.png'
};

const GALLERY_IMAGES = {
  'The Tandoor Corner': 'images/gallery_tandoor.png',
  'Butter Chicken, Table-Side': 'images/butter_chicken.png',
  'Chef Aarav at the Pass': 'images/gallery_chef.png',
  'Diwali Night, 2025': 'images/gallery_diwali.png',
  'Dosa on the Live Griddle': 'images/gallery_dosa.png',
  'The Main Dining Room': 'images/gallery_ambience.png',
  'Hyderabadi Biryani Seal': 'images/hyderabadi_biryani.png',
  'Chaat Counter, Peak Hour': 'images/gallery_chaat.png',
  'Holi Celebrations': 'images/gallery_holi.png'
};

// Post-process data to attach image paths
SIGNATURE_DISHES.forEach(d => d.image = DISH_IMAGES[d.name]);
STREET_FOOD.forEach(d => d.image = DISH_IMAGES[d.name]);
CHEF_SPECIALS.forEach(d => d.image = DISH_IMAGES[d.name]);
MENU_CATEGORIES.forEach(cat => {
  cat.items.forEach(d => d.image = DISH_IMAGES[d.name]);
});
GALLERY_ITEMS.forEach(item => item.image = GALLERY_IMAGES[item.label]);