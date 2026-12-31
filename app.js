// عرضك لأصحاب المطاعم: اكتب الأرقام هنا وسيظهر السطر تلقائياً بالعربي والإنجليزي.
// مثال: { priceFrom: 100, days: 7 } — اترك 0 لإخفاء أي منهما.
const offerTerms = { priceFrom: 0, days: 0 };

const translations = {
  ar: {
    brand: 'بيتزا فِرْن',
    presentation: 'نموذج تصميم تجريبي — قابل للتخصيص بالكامل لهوية مطعمك',
    presentation_contact: 'تواصل معي عبر واتساب ←',
    nav_home: 'الرئيسية', nav_menu: 'قائمة الطعام', nav_story: 'قصتنا', nav_reviews: 'آراء العملاء',
    cart: 'السلة', cart_title: 'سلة الطلب', cart_empty: 'السلة فارغة. أضف ما تحب من القائمة.', cart_clear: 'إفراغ السلة', total: 'المجموع', currency: 'د.أ', increase: 'زيادة', decrease: 'إنقاص', order_now: 'اطلب الآن',
    fresh_daily: 'تُخبز طازجة كل يوم',
    hero_title: 'بيتزا بحبّ <span>إيطالي</span> ونكهة عربية',
    hero_copy: 'عجينة مخمرة 48 ساعة، طماطم طبيعية، جبنة فاخرة، ومكونات مختارة بعناية. نخبزها في فرن حجري حتى تصل إليك ساخنة ومقرمشة.',
    explore_menu: 'استكشف القائمة', our_story: 'تعرف على قصتنا ←',
    rating: 'تقييم العملاء (مثال)', prep_time: '25 دقيقة', prep_label: 'وقت التحضير', fresh_ingredients: 'مكونات طازجة',
    from_label: 'البيتزا تبدأ من',
    favorite_choices: 'اختياراتنا المفضلة', menu_title: 'بيتزا تحبها من النظرة الأولى',
    menu_intro: 'وصفات مميزة تجمع بين المذاق الكلاسيكي والإبداع، محضرة بعجينة يومية ومكونات طازجة.',
    margherita_name: 'مارجرِتا الكلاسيكية', margherita_price: '3.20 د.أ',
    margherita_desc: 'صلصة طماطم، موتزاريلا، ريحان طازج وزيت زيتون بكر.',
    chicken_name: 'بيتزا دجاج حارة', chicken_price: '4.80 د.أ',
    chicken_desc: 'دجاج متبل، أناناس، موتزاريلا، بصل أحمر، كزبرة وصلصة حارة.',
    veg_name: 'بيتزا الأجبان', veg_price: '3.50 د.أ',
    veg_desc: 'موتزاريلا وجبنة فيتا مخبوزتان حتى اللون الذهبي، مع صلصة طماطم.',
    vegetarian: 'نباتية', most_ordered: 'الأكثر طلباً', spicy: 'حارة', chicken_rich: 'غنية بالدجاج', light: 'غنية بالجبن',
    add_to_cart: 'أضف إلى السلة',
    from_oven: 'من قلب الفرن', story_title: 'سرّنا بسيط: مكونات جيدة ووقت كافٍ',
    story_copy: 'نترك عجينتنا تتخمر ببطء لمدة 48 ساعة، لأن النكهة لا تُستعجل. كل بيتزا تُحضّر عند طلبك، وتُخبز في فرن حجري بدرجة حرارة عالية.',
    fermented_title: 'عجينة مخمرة 48 ساعة', fermented_copy: 'قوام خفيف وحواف مقرمشة.',
    stone_title: 'فرن حجري', stone_copy: 'خبز سريع يحافظ على النكهة.',
    daily_title: 'مكونات يومية', daily_copy: 'خضار وجبن من موردين موثوقين.',
    recipes_title: 'وصفات أصلية', recipes_copy: 'توازن مدروس بين الطعم والملمس.',
    customer_reviews: 'آراء عملائنا', reviews_title: 'يقولون عنّا',
    review_1: '“عجينة خفيفة ومقرمشة، والجبن يذوب بطريقة جميلة. أصبحت مارجرِتا هي طلبنا الدائم.”',
    reviewer_1: 'سارة أحمد', role_1: 'عميلة مميزة',
    review_2: '“البيتزا حارة ومتوازنة، والوصول كان سريعاً والبيتزا لا تزال ساخنة.”',
    reviewer_2: 'محمد خالد', role_2: 'عميل دائم',
    review_3: '“بيتزا الأجبان لذيذة جداً، والتعامل راقٍ. تجربة تستحق التكرار.”',
    reviewer_3: 'ليان يوسف', role_3: 'عميلة جديدة',
    footer_hours: 'مُخبوزة بحب، تُقدَّم ساخنة — كل يوم من 2 ظهرًا حتى 11 مساءً.',
    quick_links: 'روابط سريعة', map_link: 'موقع المطعم على الخريطة (مثال)', contact_us: 'تواصل معنا', whatsapp: 'واتساب',
    send_order: 'إرسال الطلب عبر واتساب', back_to_site: 'العودة للموقع',
    item_order: 'طلب تجريبي\nمرحباً، أود طلب:',
    offer_kicker: 'لأصحاب المطاعم',
    offer_title: 'هل تريد موقعاً مثل هذا لمطعمك؟',
    offer_intro: 'هذا نموذج أصمم مثله لمطعمك. راسلني لأعطيك السعر ومدة التنفيذ حسب احتياجك.',
    offer_cta: 'راسلني عبر واتساب',
    offer_by: 'تصميم نديم، عمّان',
    offer_intro_priced: 'هذا نموذج أصمم مثله لمطعمك. راسلني وأخبرني بما تحتاجه.',
    offer_1_title: 'طلبات مباشرة على واتساب',
    offer_1_copy: 'الزبون يختار أصنافه، وتصلك رسالة واحدة فيها الكميات والمجموع.',
    offer_2_title: 'عربي وإنجليزي',
    offer_2_copy: 'زر واحد يبدّل لغة الموقع كاملاً.',
    offer_3_title: 'مناسب للموبايل',
    offer_3_copy: 'تصميم واضح وسهل على شاشة الهاتف.',
    offer_4_title: 'بهوية مطعمك',
    offer_4_copy: 'اسمك وألوانك وصورك وقائمة طعامك.',
    offer_5_title: 'وضع فاتح وداكن',
    offer_5_copy: 'الزائر يختار الشكل الأريح لعينيه بضغطة واحدة.',
    more_pizza: 'بيتزا أخرى',
    garden_desc: 'فلفل ملون، زيتون أخضر، بصل أحمر وموتزاريلا.',
    pepperoni_desc: 'بيبروني بقري، موتزاريلا وأوريغانو.',
    mushroom_desc: 'فطر طازج، صلصة كريمة وموتزاريلا.',
    beef_desc: 'لحم بقري مفتت، بصل وموتزاريلا.',
    garden_name: 'حديقة الخضار', garden_price: '3.50 د.أ',
    pepperoni_name: 'بيبروني', pepperoni_price: '4.20 د.أ',
    mushroom_name: 'فطر وكريمة', mushroom_price: '3.90 د.أ',
    beef_name: 'لحمة وبصل', beef_price: '4.50 د.أ',
    pizza_tab: 'بيتزا', starters: 'مقبلات',
    garlic_name: 'خبز بالثوم والجبنة', garlic_price: '1.50 د.أ',
    wedges_name: 'ويدجز بطاطا', wedges_price: '1.75 د.أ',
    wings_name: 'أجنحة دجاج', wings_price: '2.75 د.أ',
    salad_name: 'سلطة إيطالية', salad_price: '1.80 د.أ',
    drinks: 'مشروبات',
    lemonade_name: 'ليمون ونعناع', lemonade_price: '1.50 د.أ',
    orange_name: 'عصير برتقال', orange_price: '1.50 د.أ',
    soda_name: 'مشروب غازي', soda_price: '0.50 د.أ',
    water_name: 'ماء', water_price: '0.35 د.أ',
    sample_note: 'آراء توضيحية ضمن النموذج، تُستبدل بآراء زبائن مطعمك.',
    contact_message: 'مرحباً، أريد التواصل معك حول تصميم موقع لمطعمي',
    menu_open: 'فتح القائمة',
    theme_dark: 'تفعيل الوضع الداكن', theme_light: 'تفعيل الوضع الفاتح',
    menu_close: 'إغلاق القائمة'
  },
  en: {
    brand: 'Pizza Forn',
    presentation: 'Demo design — fully customizable for your restaurant brand',
    presentation_contact: 'Contact me on WhatsApp →',
    nav_home: 'Home', nav_menu: 'Menu', nav_story: 'Our Story', nav_reviews: 'Reviews',
    cart: 'Cart', cart_title: 'Your Cart', cart_empty: 'Your cart is empty. Add something from the menu.', cart_clear: 'Empty cart', total: 'Total', currency: 'JOD', increase: 'Add one', decrease: 'Remove one', order_now: 'Order Now',
    fresh_daily: 'Freshly baked every day',
    hero_title: 'Pizza with <span>Italian</span> love and Arabic flavor',
    hero_copy: '48-hour fermented dough, fresh tomatoes, premium cheese, and carefully selected ingredients. Baked in a stone oven and served hot and crisp.',
    explore_menu: 'Explore Menu', our_story: 'Discover our story →',
    rating: 'Customer rating (sample)', prep_time: '25 minutes', prep_label: 'Preparation time', fresh_ingredients: 'Fresh ingredients',
    from_label: 'Pizza from',
    favorite_choices: 'Our favorites', menu_title: 'Pizza you will love at first sight',
    menu_intro: 'Distinctive recipes blending classic flavor with creativity, made with daily dough and fresh ingredients.',
    margherita_name: 'Classic Margherita', margherita_price: '3.20 JOD',
    margherita_desc: 'Tomato sauce, mozzarella, fresh basil, and extra virgin olive oil.',
    chicken_name: 'Spicy Chicken Pizza', chicken_price: '4.80 JOD',
    chicken_desc: 'Seasoned chicken, pineapple, mozzarella, red onion, coriander, and hot sauce.',
    veg_name: 'Cheese Lovers', veg_price: '3.50 JOD',
    veg_desc: 'Mozzarella and feta baked until golden, with tomato sauce.',
    vegetarian: 'Vegetarian', most_ordered: 'Most ordered', spicy: 'Spicy', chicken_rich: 'Chicken rich', light: 'Extra cheesy',
    add_to_cart: 'Add to Cart',
    from_oven: 'From the oven', story_title: 'Our secret is simple: good ingredients and enough time',
    story_copy: 'We let our dough ferment slowly for 48 hours because flavor cannot be rushed. Every pizza is prepared to order and baked in a hot stone oven.',
    fermented_title: '48-hour fermented dough', fermented_copy: 'Light texture and crisp edges.',
    stone_title: 'Stone oven', stone_copy: 'Fast baking that preserves flavor.',
    daily_title: 'Daily ingredients', daily_copy: 'Vegetables and cheese from trusted suppliers.',
    recipes_title: 'Original recipes', recipes_copy: 'A balanced mix of flavor and texture.',
    customer_reviews: 'Customer reviews', reviews_title: 'What they say',
    review_1: '“Light, crisp dough and beautifully melted cheese. Margherita has become our regular order.”',
    reviewer_1: 'Sarah Ahmed', role_1: 'Featured customer',
    review_2: '“The pizza is spicy and well balanced, and it arrived quickly while still hot.”',
    reviewer_2: 'Mohammad Khalid', role_2: 'Regular customer',
    review_3: '“The cheese pizza is delicious and the service is excellent. Worth repeating.”',
    reviewer_3: 'Layan Youssef', role_3: 'New customer',
    footer_hours: 'Made with love, served hot — every day from 2 PM to 11 PM.',
    quick_links: 'Quick links', map_link: 'Restaurant location (sample)', contact_us: 'Contact us', whatsapp: 'WhatsApp',
    send_order: 'Send Order on WhatsApp', back_to_site: 'Back to site',
    item_order: 'Demo order\nHello, I would like to order:',
    offer_kicker: 'For restaurant owners',
    offer_title: 'Want a site like this for your restaurant?',
    offer_intro: 'This is a sample of what I can design for you. Message me for a price and timeline based on what you need.',
    offer_cta: 'Message me on WhatsApp',
    offer_by: 'Designed by Nadeem, Amman',
    offer_intro_priced: 'This is a sample of what I can design for you. Message me and tell me what you need.',
    offer_1_title: 'Orders straight to WhatsApp',
    offer_1_copy: 'Customers fill a cart and you get one message with quantities and the total.',
    offer_2_title: 'Arabic and English',
    offer_2_copy: 'One button switches the whole site.',
    offer_3_title: 'Made for mobile',
    offer_3_copy: 'Clear and easy to use on a phone screen.',
    offer_4_title: 'Your own brand',
    offer_4_copy: 'Your name, colors, photos and menu.',
    offer_5_title: 'Light and dark mode',
    offer_5_copy: 'Visitors pick what suits their eyes with one tap.',
    more_pizza: 'More pizza',
    garden_desc: 'Peppers, green olives, red onion, and mozzarella.',
    pepperoni_desc: 'Beef pepperoni, mozzarella, and oregano.',
    mushroom_desc: 'Fresh mushrooms, cream sauce, and mozzarella.',
    beef_desc: 'Ground beef, onion, and mozzarella.',
    garden_name: 'Garden Vegetables', garden_price: '3.50 JOD',
    pepperoni_name: 'Pepperoni', pepperoni_price: '4.20 JOD',
    mushroom_name: 'Creamy Mushroom', mushroom_price: '3.90 JOD',
    beef_name: 'Beef and Onion', beef_price: '4.50 JOD',
    pizza_tab: 'Pizza', starters: 'Starters',
    garlic_name: 'Cheesy Garlic Bread', garlic_price: '1.50 JOD',
    wedges_name: 'Potato Wedges', wedges_price: '1.75 JOD',
    wings_name: 'Chicken Wings', wings_price: '2.75 JOD',
    salad_name: 'Italian Salad', salad_price: '1.80 JOD',
    drinks: 'Drinks',
    lemonade_name: 'Lemon Mint', lemonade_price: '1.50 JOD',
    orange_name: 'Orange Juice', orange_price: '1.50 JOD',
    soda_name: 'Soft Drink', soda_price: '0.50 JOD',
    water_name: 'Water', water_price: '0.35 JOD',
    sample_note: 'Sample reviews for this demo, to be replaced with your own customers’ reviews.',
    contact_message: 'Hello, I would like to talk to you about a website for my restaurant',
    menu_open: 'Open menu',
    theme_dark: 'Switch to dark mode', theme_light: 'Switch to light mode',
    menu_close: 'Close menu'
  }
};

const orderModal = document.querySelector('#order-modal');
const whatsappOrder = document.querySelector('#whatsapp-order');
const langToggle = document.querySelector('[data-lang-toggle]');
const themeToggle = document.querySelector('[data-theme-toggle]');
const navLinks = document.querySelector('#nav-links');
const menuToggle = document.querySelector('[data-menu-toggle]');
const waLink = text => `https://wa.me/962796959724?text=${encodeURIComponent(text)}`;
let currentLang = 'ar';
try {
  if (localStorage.getItem('pizza-lang') === 'en') currentLang = 'en';
} catch (error) {}
const cartSlots = document.querySelectorAll('[data-cart-item]');
const itemIds = [...cartSlots].map(slot => slot.dataset.cartItem);
let cart = {};
try {
  const saved = JSON.parse(sessionStorage.getItem('pizza-cart')) || {};
  itemIds.forEach(id => { if (saved[id] > 0) cart[id] = Math.min(99, Math.floor(saved[id])); });
} catch (error) { cart = {}; }

// الأسعار بالقروش لتجنب أخطاء الكسور
const priceOf = id => Math.round(parseFloat(translations.en[`${id}_price`]) * 100);
const money = amount => `${(amount / 100).toFixed(2)} ${translations[currentLang].currency}`;

function stepper(id) {
  const t = translations[currentLang];
  const name = t[`${id}_name`];
  return `<div class="stepper">
    <button type="button" data-step="-1" data-id="${id}" aria-label="${t.decrease}: ${name}">−</button>
    <span aria-live="polite">${cart[id]}</span>
    <button type="button" data-step="1" data-id="${id}" aria-label="${t.increase}: ${name}">+</button>
  </div>`;
}

function renderCart() {
  const t = translations[currentLang];
  const ids = itemIds.filter(id => cart[id]);
  const count = ids.reduce((sum, id) => sum + cart[id], 0);
  const total = ids.reduce((sum, id) => sum + cart[id] * priceOf(id), 0);

  cartSlots.forEach(slot => {
    const id = slot.dataset.cartItem;
    slot.innerHTML = cart[id]
      ? stepper(id)
      : `<button class="btn order-btn" type="button" data-step="1" data-id="${id}" aria-label="${t.add_to_cart}: ${t[`${id}_name`]}">${t.add_to_cart}</button>`;
  });
  document.querySelector('#cart-list').innerHTML = ids.map(id =>
    `<li class="cart-row"><div><strong>${t[`${id}_name`]}</strong><small>${money(cart[id] * priceOf(id))}</small></div>${stepper(id)}</li>`).join('');
  document.querySelector('#cart-total').textContent = money(total);
  document.querySelector('#cart-empty').hidden = count > 0;
  document.querySelector('#cart-content').hidden = count === 0;
  document.querySelector('#browse-menu').hidden = count > 0;
  whatsappOrder.hidden = count === 0;
  document.querySelector('[data-open-order]').textContent = count ? `${t.cart} (${count})` : t.order_now;

  const lines = ids.map(id => `- ${cart[id]} × ${t[`${id}_name`]} (${money(cart[id] * priceOf(id))})`);
  whatsappOrder.href = waLink([t.item_order, ...lines, `${t.total}: ${money(total)}`].join('\n'));
  try { sessionStorage.setItem('pizza-cart', JSON.stringify(cart)); } catch (error) {}
}

function changeItem(button) {
  const id = button.dataset.id;
  const step = Number(button.dataset.step);
  const inModal = orderModal.contains(button);
  const scope = inModal ? '#cart-list' : `[data-cart-item="${id}"]`;
  cart[id] = Math.min(99, (cart[id] || 0) + step);
  if (cart[id] <= 0) delete cart[id];
  renderCart();
  const next = document.querySelector(`${scope} [data-id="${id}"][data-step="${step}"]`)
    || document.querySelector(`${scope} [data-id="${id}"]`)
    || orderModal.querySelector('.modal-close');
  next.focus({ preventScroll: true });
}

function updateOffer() {
  const t = translations[currentLang];
  const { priceFrom, days } = offerTerms;
  const ar = currentLang === 'ar';
  const daysText = ar
    ? (days === 1 ? 'يوم واحد' : days === 2 ? 'يومين' : `${days} ${days <= 10 ? 'أيام' : 'يوماً'}`)
    : `${days} ${days === 1 ? 'day' : 'days'}`;
  const parts = [];
  if (priceFrom) parts.push(ar ? `السعر يبدأ من ${priceFrom} د.أ` : `From ${priceFrom} JOD`);
  if (days) parts.push(ar ? `التنفيذ خلال ${daysText}` : `Ready in ${daysText}`);
  const terms = document.querySelector('#offer-terms');
  terms.textContent = parts.join(' · ');
  terms.hidden = !parts.length;
  if (priceFrom && days) document.querySelector('.offer-intro').textContent = t.offer_intro_priced;
  document.querySelectorAll('[data-contact]').forEach(link => { link.href = waLink(t.contact_message); });
}

const isDark = () => document.documentElement.dataset.theme === 'dark';

function updateThemeUi() {
  const t = translations[currentLang];
  themeToggle.setAttribute('aria-label', isDark() ? t.theme_light : t.theme_dark);
  document.querySelector('meta[name="theme-color"]').content = isDark() ? '#121214' : '#ffffff';
}

function toggleTheme() {
  if (isDark()) delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = 'dark';
  try { localStorage.setItem('pizza-theme', isDark() ? 'dark' : 'light'); } catch (error) {}
  updateThemeUi();
}

function setMenu(open) {
  const t = translations[currentLang];
  navLinks.classList.toggle('open', open);
  menuToggle.textContent = open ? '✕' : '☰';
  menuToggle.setAttribute('aria-expanded', open);
  menuToggle.setAttribute('aria-label', open ? t.menu_close : t.menu_open);
}

function applyLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = lang === 'ar' ? 'بيتزا فرن | طعم لا يُنسى' : 'Pizza Forn | Unforgettable Taste';
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    if (!t[key]) return;
    if (key === 'hero_title') element.innerHTML = t[key];
    else element.textContent = t[key];
  });
  document.querySelectorAll('[data-alt]').forEach(img => { img.alt = t[img.dataset.alt]; });
  langToggle.textContent = lang === 'ar' ? 'EN' : 'ع';
  langToggle.setAttribute('aria-label', lang === 'ar' ? 'التبديل إلى الإنجليزية' : 'Switch to Arabic');
  document.querySelector('.nav-links').setAttribute('aria-label', lang === 'ar' ? 'التنقل الرئيسي' : 'Main navigation');
  try { localStorage.setItem('pizza-lang', lang); } catch (error) {}
  renderCart();
  updateOffer();
  updateThemeUi();
  setMenu(false);
}

function openOrderModal() {
  orderModal.classList.add('open');
  document.documentElement.classList.add('locked');
  orderModal.querySelector('.modal-close').focus();
}

function closeOrderModal() {
  orderModal.classList.remove('open');
  document.documentElement.classList.remove('locked');
}

themeToggle.addEventListener('click', toggleTheme);
langToggle.addEventListener('click', () => applyLanguage(currentLang === 'ar' ? 'en' : 'ar'));
menuToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('click', event => {
  if (!event.target.closest('.nav')) setMenu(false);
});
document.querySelectorAll('[data-open-order]').forEach(button => button.addEventListener('click', openOrderModal));
document.addEventListener('click', event => {
  const button = event.target.closest('[data-step]');
  if (button) changeItem(button);
});
document.querySelector('[data-cart-clear]').addEventListener('click', () => {
  cart = {};
  renderCart();
  orderModal.querySelector('.modal-close').focus();
});
document.querySelector('#browse-menu').addEventListener('click', closeOrderModal);
document.querySelector('[data-close-order]').addEventListener('click', closeOrderModal);
orderModal.addEventListener('click', event => {
  if (event.target === orderModal) closeOrderModal();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeOrderModal();
    setMenu(false);
  }
});

applyLanguage(currentLang);

// ظهور هادئ للعناصر التي تقع أسفل الشاشة
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
    entry.target.classList.add('shown');
    observer.unobserve(entry.target);
    entry.target.addEventListener('transitionend', () => entry.target.classList.remove('reveal', 'shown'), { once: true });
  }), { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.section-head, .card, .story-item, .review-card, .offer-item').forEach(element => {
    if (element.getBoundingClientRect().top < innerHeight) return;
    element.classList.add('reveal');
    observer.observe(element);
  });
}
