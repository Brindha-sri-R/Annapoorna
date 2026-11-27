/* ===========================
   DISH DETAIL PAGE JAVASCRIPT
   =========================== */

const DISHES = {
  'masala-dosa': {
    name: 'Masala Dosa',
    category: 'Tiffin',
    price: 140,
    desc: 'Our signature Masala Dosa is crafted from a 12-hour fermented batter of rice and urad dal, giving it an impossibly thin, golden crisp exterior. Inside, a rich filling of spiced mashed potato, tempered with mustard, curry leaves, and fresh green chilli, nestles warmly. Served with coconut chutney churned from fresh coconut and tomato-tamarind chutney.',
    img: 'assests/images/Masal Dosa.webp',
    ingredients: ['Fermented rice batter','Urad dal','Mashed potato','Green chilli','Curry leaves','Mustard seeds','Fresh coconut','Tomato','Tamarind'],
    pairings: ['Filter Coffee','Idli Sambar','Spiced Buttermilk'],
    related: ['ghee-podi-dosa','idli-sambar','medu-vada','ven-pongal']
  },
  'ghee-podi-dosa': {
    name: 'Ghee Podi Dosa',
    category: 'Tiffin',
    price: 160,
    desc: 'Our Ghee Podi Dosa is a celebration of simplicity elevated. A perfectly thin dosa, slathered generously with house-made gunpowder (podi) — a blend of roasted lentils, dry chillies, asafoetida, and sesame — then flooded with clarified butter. Served with kara chutney.',
    img: 'assests/images/Ghee Podi Dosa.webp',
    ingredients: ['Fermented rice batter','Urad dal','House-made gunpowder','Clarified butter (ghee)','Roasted lentils','Dry chillies','Sesame seeds','Asafoetida'],
    pairings: ['Filter Coffee','Masala Chai','Spiced Buttermilk'],
    related: ['masala-dosa','idli-sambar','ven-pongal','medu-vada']
  },
  'idli-sambar': {
    name: 'Idli Sambar',
    category: 'Tiffin',
    price: 90,
    desc: 'Cloud-soft steamed rice cakes, fermented overnight, paired with our five-lentil sambar that simmers for three full hours with tamarind, tomato, and a blend of 12 spices. A morning ritual, a comfort for the soul.',
    img: 'assests/images/Idli Sambar.webp',
    ingredients: ['Parboiled rice','Urad dal','Toor dal','Chana dal','Moong dal','Masoor dal','Tamarind','Tomato','Shallots','Drumstick','Mixed spices'],
    pairings: ['Filter Coffee','Medu Vada','Spiced Buttermilk'],
    related: ['masala-dosa','medu-vada','ven-pongal','ghee-podi-dosa']
  },
  'medu-vada': {
    name: 'Medu Vada',
    category: 'Tiffin',
    price: 100,
    desc: 'Crisp on the outside, soft on the inside — these golden ring-shaped doughnuts are made from urad dal soaked overnight and ground to a fluffy batter. Fried to perfection and served with fresh-ground coconut chutney and a small bowl of piping hot sambar.',
    img: 'assests/images/Medu Vada.webp',
    ingredients: ['Urad dal','Green chilli','Curry leaves','Ginger','Black pepper','Cumin seeds','Fresh coconut chutney','Sambar'],
    pairings: ['Idli Sambar','Filter Coffee','Sambar'],
    related: ['idli-sambar','masala-dosa','ven-pongal','ghee-podi-dosa']
  },
  'ven-pongal': {
    name: 'Ven Pongal',
    category: 'Tiffin',
    price: 120,
    desc: 'A divine blend of raw rice and moong dal cooked to a silky consistency with generous amounts of ghee, cracked black pepper, cumin, and cashews. A sacred offering turned beloved breakfast. Served warm with coconut chutney and sambar.',
    img: 'assests/images/Ven Pongal.webp',
    ingredients: ['Raw rice','Moong dal','Clarified butter','Black pepper','Cumin','Cashew nuts','Curry leaves','Ginger','Coconut chutney'],
    pairings: ['Filter Coffee','Medu Vada','Coconut Chutney'],
    related: ['idli-sambar','masala-dosa','medu-vada','filter-coffee']
  },
  'banana-leaf-meals': {
    name: 'Banana Leaf Meals',
    category: 'Meals',
    price: 240,
    desc: 'The complete Tamil meal experience, served on a freshly washed banana leaf. Includes white rice, two types of sambar, rasam, three vegetable curries (kootu, poriyal, avial), crispy appalam, pickle, curd, and a sweet. Refills available.',
    img: 'assests/images/Banana Leaf Meals.webp',
    ingredients: ['Steamed rice','Sambar','Rasam','Kootu','Poriyal','Avial','Appalam','Pickle','Curd','Sweet of the day'],
    pairings: ['Filter Coffee','Spiced Buttermilk','Semiya Payasam'],
    related: ['chettinad-thali','curd-rice','kara-kuzhambu','semiya-payasam']
  },
  'chettinad-thali': {
    name: 'Chettinad Thali',
    category: 'Chettinad',
    price: 320,
    desc: 'The crown of Tamil cuisine — a full Chettinad feast. Fiery kara kuzhambu made with sun-dried vegetables, kadalai (chickpea) curry, spiced brown rice, pickled raw mango, crispy pappadum, and a shot of warm rasam. Bold, complex, unforgettable.',
    img: 'assests/images/chettinadu thali.webp',
    ingredients: ['Brown rice','Kara kuzhambu','Kadalai curry','Rasam','Pickled mango','Pappadum','Curd','Sun-dried vegetables','Chettinad masala'],
    pairings: ['Spiced Buttermilk','Urundai Kuzhambu'],
    related: ['kara-kuzhambu','urundai-kuzhambu','banana-leaf-meals','curd-rice']
  },
  'curd-rice': {
    name: 'Curd Rice',
    category: 'Meals',
    price: 130,
    desc: 'The South Indian comfort food par excellence. Freshly cooked rice folded with thick curd, then tempered with mustard seeds, dried red chilli, curry leaves, and fried cashews. Garnished with pomegranate pearls for a sweet counterpoint. The meal that always comes last, and stays longest.',
    img: 'assests/images/Curd Rice.webp',
    ingredients: ['Boiled rice','Thick curd','Mustard seeds','Dried red chilli','Curry leaves','Cashews','Pomegranate','Coriander'],
    pairings: ['Kara Kuzhambu','Pickle','Papad'],
    related: ['banana-leaf-meals','chettinad-thali','kara-kuzhambu','semiya-payasam']
  },
  'kara-kuzhambu': {
    name: 'Kara Kuzhambu',
    category: 'Chettinad',
    price: 180,
    desc: 'The flagship Chettinad gravy — a deep, tamarind-forward stew with sun-dried vegetables (vathal), shallots, and a housemade masala that is dry-roasted and ground every morning. Pairs perfectly with rice or as a side.',
    img: 'assests/images/Karakulambu.webp',
    ingredients: ['Tamarind','Shallots','Sun-dried vathal','Tomato','Curry leaves','Chettinad masala','Sesame oil','Mustard seeds'],
    pairings: ['Steamed Rice','Curd Rice','Pappadum'],
    related: ['urundai-kuzhambu','chettinad-thali','banana-leaf-meals','curd-rice']
  },
  'urundai-kuzhambu': {
    name: 'Paruppu Urundai Kuzhambu',
    category: 'Chettinad',
    price: 200,
    desc: 'Lentil dumplings (urundai) — made from soaked and ground chana dal with green chilli and cumin — are steamed and then simmered in a smoked tamarind broth until they absorb all the tangy, smoky flavors. A labour of love, unique to traditional Chettinad kitchens.',
    img: 'assests/images/Urundai kulambu.webp',
    ingredients: ['Chana dal','Green chilli','Cumin','Tamarind','Shallots','Tomato','Curry leaves','Coconut','Chettinad spices'],
    pairings: ['Steamed Rice','Curd Rice','Pappadum'],
    related: ['kara-kuzhambu','chettinad-thali','banana-leaf-meals','curd-rice']
  },
  'semiya-payasam': {
    name: 'Semiya Payasam',
    category: 'Sweets',
    price: 90,
    desc: 'Golden vermicelli slow-cooked in whole milk, sweetened with sugar and fragrant with cardamom, then enriched with roasted cashews and raisins. A drizzle of saffron gives it a floral warmth. Served warm, festival or not.',
    img: 'assests/images/Semiya Payasam.webp',
    ingredients: ['Vermicelli','Full-fat milk','Sugar','Cardamom','Saffron','Cashews','Raisins','Clarified butter'],
    pairings: ['Banana Leaf Meals','Mysore Pak','Filter Coffee'],
    related: ['mysore-pak','banana-leaf-meals','curd-rice','filter-coffee']
  },
  'mysore-pak': {
    name: 'Mysore Pak',
    category: 'Sweets',
    price: 70,
    desc: 'The legendary Mysore sweet — gram flour (besan) stirred patiently into a river of clarified butter and sugar syrup, cooked until it crystallises into a melt-in-mouth, porous fudge. Made in small batches daily, it never lasts beyond evening.',
    img: 'assests/images/Mysore Pak.webp',
    ingredients: ['Gram flour (besan)','Clarified butter (ghee)','Sugar','Cardamom'],
    pairings: ['Filter Coffee','Masala Chai','Semiya Payasam'],
    related: ['semiya-payasam','filter-coffee','masala-chai','banana-leaf-meals']
  },
  'filter-coffee': {
    name: 'Filter Coffee',
    category: 'Beverages',
    price: 60,
    desc: 'The soul of a South Indian morning. Our chicory-coffee blend is slow-dripped through a traditional brass filter, then aerated by pouring between two tumblers (dabarah and tumbler) until perfectly frothy. Served piping hot. No machine. No rush.',
    img: 'assests/images/Filter Coffee.webp',
    ingredients: ['Premium coffee blend','Chicory','Full-fat milk','Sugar (optional)'],
    pairings: ['Masala Dosa','Idli Sambar','Mysore Pak'],
    related: ['masala-chai','spiced-buttermilk','idli-sambar','masala-dosa']
  },
  'masala-chai': {
    name: 'Masala Chai',
    category: 'Beverages',
    price: 50,
    desc: 'A warming blend of Assam tea leaves, green cardamom, fresh ginger, whole cloves, and black pepper — simmered together with full-cream milk and sweetened to taste. Each cup is made to order.',
    img: 'assests/images/masala chai.webp',
    ingredients: ['Assam tea leaves','Green cardamom','Fresh ginger','Cloves','Black pepper','Full-cream milk','Sugar'],
    pairings: ['Medu Vada','Ghee Podi Dosa','Mysore Pak'],
    related: ['filter-coffee','spiced-buttermilk','masala-dosa','ghee-podi-dosa']
  },
  'spiced-buttermilk': {
    name: 'Spiced Buttermilk',
    category: 'Beverages',
    price: 40,
    desc: 'Chilled yogurt, thinned with water and seasoned with a tempering of mustard, curry leaves, green chilli, and asafoetida. A cooling, probiotic-rich digestif to end a heavy meal. The natural answer to the Chettinad spice.',
    img: 'assests/images/Spiced Buttermilk.webp',
    ingredients: ['Fresh yogurt','Curry leaves','Green chilli','Mustard seeds','Asafoetida','Ginger','Coriander','Salt'],
    pairings: ['Banana Leaf Meals','Chettinad Thali','Kara Kuzhambu'],
    related: ['filter-coffee','masala-chai','banana-leaf-meals','chettinad-thali']
  },

  // --- Extra Menu Items (extended) ---
  'navratna-kurma': {
    name: 'Navratna Kurma',
    category: 'Meals',
    price: 210,
    desc: 'A royal vegetable kurma made with nine vegetables and fruits — paneer, peas, carrots, beans, cauliflower, grapes, pineapple, cashew, and raisins — in a creamy coconut-cashew gravy spiced with garam masala and saffron. Rich, fragrant, and fit for a celebration.',
    img: 'assests/images/Banana Leaf Meals.webp',
    ingredients: ['Paneer','Peas','Carrots','Beans','Cauliflower','Pineapple','Cashews','Raisins','Coconut milk','Saffron','Garam masala'],
    pairings: ['Chapathi','Vegetable Pulao','Papad'],
    related: ['veg-kofta','dal-makhani','paneer-manchurian','vegetable-pulao']
  },
  'veg-kofta': {
    name: 'Veg Kofta',
    category: 'Meals',
    price: 190,
    desc: 'Soft vegetable and cottage cheese dumplings simmered in a rich, tangy tomato-onion gravy. Each kofta is made fresh, fried lightly, and then bathed in the sauce until they soak up every drop of flavour.',
    img: 'assests/images/Banana Leaf Meals.webp',
    ingredients: ['Paneer','Mixed vegetables','Besan','Onion','Tomato','Cream','Cashew paste','Garam masala'],
    pairings: ['Chapathi','Vegetable Pulao','Dal Fry'],
    related: ['navratna-kurma','dal-makhani','dal-fry','paneer-manchurian']
  },
  'dal-fry': {
    name: 'Dal Fry',
    category: 'Meals',
    price: 140,
    desc: 'Toor dal tempered with ghee, cumin, dried red chilli, garlic, and onion — simple, nourishing, and impossibly comforting. A daily staple at Annapoorna, prepared fresh each session.',
    img: 'assests/images/Banana Leaf Meals.webp',
    ingredients: ['Toor dal','Onion','Tomato','Ghee','Cumin','Dried red chilli','Coriander'],
    pairings: ['Steamed Rice','Chapathi','Papad'],
    related: ['dal-makhani','dal-tadka','veg-kofta','navratna-kurma']
  },
  'dal-makhani': {
    name: 'Dal Makhani',
    category: 'Meals',
    price: 170,
    desc: 'Black lentils and red kidney beans slow-cooked overnight and finished with a generous amount of butter and cream. A North Indian classic given a vegetarian South Indian home.',
    img: 'assests/images/Banana Leaf Meals.webp',
    ingredients: ['Black urad dal','Rajma','Butter','Cream','Tomato','Onion','Ginger-garlic','Garam masala'],
    pairings: ['Vegetable Pulao','Chapathi','Papad'],
    related: ['dal-fry','dal-tadka','navratna-kurma','veg-kofta']
  },
  'paneer-manchurian': {
    name: 'Paneer Manchurian',
    category: 'Chettinad',
    price: 220,
    desc: 'Crispy fried paneer cubes tossed in an Indo-Chinese sauce of soy, chilli, ginger, garlic, and spring onion. An irresistible fusion crowd-pleaser, served dry or in gravy.',
    img: 'assests/images/chettinadu thali.webp',
    ingredients: ['Paneer','Corn flour','Soy sauce','Green chilli','Ginger','Garlic','Spring onion','Capsicum'],
    pairings: ['Hakka Noodles','Vegetable Pulao','Finger Chips'],
    related: ['gobi-manchurian','chilli-mushroom','vegetable-pulao','hakka-noodles']
  },
  'gobi-manchurian': {
    name: 'Gobi Manchurian',
    category: 'Chettinad',
    price: 180,
    desc: 'Cauliflower florets coated in a spiced batter, deep-fried until golden crisp, then tossed in a fiery Manchurian sauce. Served as a starter or as a main with fried rice.',
    img: 'assests/images/chettinadu thali.webp',
    ingredients: ['Cauliflower','Corn flour','Maida','Soy sauce','Chilli sauce','Capsicum','Spring onion','Ginger-garlic'],
    pairings: ['Hakka Noodles','Vegetable Pulao','Finger Chips'],
    related: ['paneer-manchurian','chilli-mushroom','vegetable-pulao','hakka-noodles']
  },
  'chilli-mushroom': {
    name: 'Chilli Mushroom',
    category: 'Chettinad',
    price: 200,
    desc: 'Button mushrooms sautéed on high heat with capsicum, spring onion, soy, and house chilli sauce. A spicy, umami-rich dish with a satisfying smoky char.',
    img: 'assests/images/chettinadu thali.webp',
    ingredients: ['Button mushrooms','Capsicum','Spring onion','Soy sauce','Chilli sauce','Ginger-garlic','Corn flour'],
    pairings: ['Hakka Noodles','Vegetable Pulao','Steamed Rice'],
    related: ['gobi-manchurian','paneer-manchurian','hakka-noodles','vegetable-pulao']
  },
  'vegetable-pulao': {
    name: 'Vegetable Pulao',
    category: 'Meals',
    price: 160,
    desc: 'Basmati rice cooked with whole spices, fresh vegetables, and a pinch of saffron. Fragrant, light, and satisfying. Served with raita and papad.',
    img: 'assests/images/Banana Leaf Meals.webp',
    ingredients: ['Basmati rice','Mixed vegetables','Whole spices','Saffron','Ghee','Cashews','Mint'],
    pairings: ['Raita','Papad','Dal Makhani'],
    related: ['navratna-kurma','dal-makhani','veg-kofta','paneer-manchurian']
  },
  'hakka-noodles': {
    name: 'Hakka Noodles',
    category: 'Chettinad',
    price: 150,
    desc: 'Stir-fried noodles with crisp vegetables, soy sauce, and a dash of chilli vinegar. Quick, comforting, and addictive. Available with or without egg.',
    img: 'assests/images/chettinadu thali.webp',
    ingredients: ['Noodles','Cabbage','Carrot','Spring onion','Capsicum','Soy sauce','Chilli vinegar','Sesame oil'],
    pairings: ['Gobi Manchurian','Chilli Mushroom','Paneer Manchurian'],
    related: ['gobi-manchurian','chilli-mushroom','paneer-manchurian','vegetable-pulao']
  }
};

function getDishIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get('dish');
}

function renderDishDetail(dishId) {
  const dish = DISHES[dishId];
  if (!dish) {
    document.getElementById('dishName').textContent = 'Dish not found';
    return;
  }

  document.title = `${dish.name} | Annapoorna`;
  document.getElementById('dishHeroImg').src = dish.img;
  document.getElementById('dishHeroImg').alt = dish.name;
  const showcaseImg = document.getElementById('dishShowcaseImg');
  if (showcaseImg) {
    showcaseImg.src = dish.img;
    showcaseImg.alt = dish.name;
  }
  document.getElementById('dishCategory').textContent = dish.category;
  document.getElementById('dishName').textContent = dish.name;
  document.getElementById('dishPrice').textContent = `₹${dish.price}`;
  document.getElementById('dishDesc').textContent = dish.desc;

  const updateNavCartCount = () => {
    const countEl = document.getElementById('dishNavCartCount');
    if (!countEl) return;
    try {
      const current = JSON.parse(localStorage.getItem('annapoorna_cart') || '[]');
      const total = current.reduce((s, i) => s + Number(i.quantity || 1), 0);
      countEl.textContent = String(total);
    } catch {
      countEl.textContent = '0';
    }
  };
  updateNavCartCount();

  // Ingredients
  const ingredientsEl = document.getElementById('dishIngredients');
  ingredientsEl.innerHTML = `
    <h3>Key Ingredients</h3>
    <div class="ingredients-grid">
      ${dish.ingredients.map(i => `<span class="ingredient-tag">${i}</span>`).join('')}
    </div>
  `;

  // Pairings
  const pairingsEl = document.getElementById('dishPairings');
  pairingsEl.innerHTML = dish.pairings.map(p => `<span class="pairing-tag">${p}</span>`).join('');

  // Related Dishes (up to 4 cards)
  const relatedEl = document.getElementById('dishRelated');
  const relatedIds = dish.related.slice();
  // Ensure 4 cards on desktop if a dish lists fewer than 4 related IDs
  Object.keys(DISHES).forEach(k => {
    if (relatedIds.length < 4 && k !== dishId && !relatedIds.includes(k)) {
      relatedIds.push(k);
    }
  });
  relatedEl.innerHTML = relatedIds.slice(0, 4).map(id => {
    const d = DISHES[id];
    if (!d) return '';
    return `
      <a href="dish-detail.html?dish=${id}" class="related-card">
        <div class="related-card__img-wrap">
          <img src="${d.img}" alt="${d.name}" class="related-card__img" loading="lazy">
        </div>
        <div class="related-card__body">
          <span class="related-card__cat">${d.category}</span>
          <h3>${d.name}</h3>
          <div class="related-card__price">₹${d.price}</div>
        </div>
      </a>
    `;
  }).join('');

  // Add to Leaf button
  const addBtn = document.getElementById('addToLeafBtn');
  addBtn.addEventListener('click', () => {
    try {
      const current = JSON.parse(localStorage.getItem('annapoorna_cart') || '[]');
      const existing = current.find(i => i.id === dishId);
      if (existing) {
        existing.quantity += 1;
      } else {
        current.push({ id: dishId, name: dish.name, price: dish.price, imgSrc: dishId, quantity: 1 });
      }
      localStorage.setItem('annapoorna_cart', JSON.stringify(current));
    } catch {
      // Ignore storage errors
    }
    updateNavCartCount();
    addBtn.classList.add('is-added');
    setTimeout(() => addBtn.classList.remove('is-added'), 320);
    showToast(`${dish.name} added to your leaf! ✓`);
  });
}

function showToast(message) {
  const toast = document.getElementById('toastNotification');
  toast.textContent = message;
  toast.classList.add('is-visible');
  setTimeout(() => toast.classList.remove('is-visible'), 3000);
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  initPageTransitions();
  const dishId = getDishIdFromURL();
  renderDishDetail(dishId);
});

function initPageTransitions() {
  // Smoothly fade in the body
  document.body.classList.add('page-loaded');

  const links = document.querySelectorAll('a');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;

    // Skip hash links on the same page
    if (href.startsWith('#')) return;

    // Skip mailto, tel, external, or wa.me links
    if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:') || href.startsWith('http') || link.target === '_blank') {
      return;
    }

    // Intercept internal page navigations
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.body.classList.remove('page-loaded');
      document.body.classList.add('page-exit');
      setTimeout(() => {
        window.location.href = href;
      }, 400);
    });
  });
}

