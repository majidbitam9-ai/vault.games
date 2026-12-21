const gameCatalog = {
  'pubg-mobile': {
    name:'PUBG Mobile', cover:'public/assets/pubg-mobile.jpg', artClass:'art-pubg',
    description:'اشحن رصيد UC واختر الباقة المناسبة لحسابك.',
    categories:{
      'UC': [
        { name:'60 UC', amount:'60 UC', price:10 },
        { name:'325 UC', amount:'325 UC', price:25 },
        { name:'660 UC', amount:'660 UC', price:50 },
        { name:'1800 UC', amount:'1800 UC', price:130 }
      ],
      'اشتراكات': [
        { name:'Elite Pass شهري', amount:'اشتراك Elite Pass', price:35 },
        { name:'Elite Pass Plus', amount:'Elite Pass Plus', price:75 }
      ],
      'تصريح ترقية': [
        { name:'Royal Pass', amount:'تصريح ترقية الموسم', price:60 }
      ]
    }
  },
  'free-fire': {
    name:'Free Fire', cover:'public/assets/free-fire-play-store.png', artClass:'art-freefire',
    description:'اشحن Diamonds واستفد من العضويات وباقات المستوى.',
    categories:{
      'Diamonds': [
        { name:'100 Diamonds', amount:'100 Diamonds', price:8 },
        { name:'310 Diamonds', amount:'310 Diamonds', price:25 },
        { name:'520 Diamonds', amount:'520 Diamonds', price:40 },
        { name:'1060 Diamonds', amount:'1060 Diamonds', price:80 }
      ],
      'عضوية': [
        { name:'عضوية أسبوعية', amount:'7 أيام', price:18 },
        { name:'عضوية شهرية', amount:'30 يومًا', price:70 }
      ],
      'تصريح ترقية': [
        { name:'BOOYAH Pass', amount:'تصريح ترقية المستوى', price:55 }
      ]
    }
  },
  'mobile-legends': {
    name:'Mobile Legends', cover:'public/assets/mobile-legends-play-store.png', artClass:'art-mobile-legends',
    description:'اشحن Diamonds مع Weekly Pass وباقات الترقية.',
    categories:{
      'Diamonds': [
        { name:'86 Diamonds', amount:'86 Diamonds', price:8 },
        { name:'172 Diamonds', amount:'172 Diamonds', price:15 },
        { name:'257 Diamonds', amount:'257 Diamonds', price:22 },
        { name:'706 Diamonds', amount:'706 Diamonds', price:60 }
      ],
      'اشتراكات': [
        { name:'Weekly Diamond Pass', amount:'اشتراك أسبوعي', price:12 },
        { name:'Twilight Pass', amount:'عضوية شهرية', price:65 }
      ],
      'تصريح ترقية': [
        { name:'Starlight Membership', amount:'ترقية Starlight', price:90 }
      ]
    }
  },
  'valorant': {
    name:'VALORANT', cover:'public/assets/valorant-epic-store-cover.jpg', artClass:'art-valorant',
    description:'اشحن VALORANT Points للاستخدام في المتجر وممرات المعركة.',
    categories:{
      'VP': [
        { name:'475 VP', amount:'475 VP', price:25, usd:5.99 },
        { name:'1000 VP', amount:'1000 VP', price:45, usd:9.99, bonus:'شاملة 475 VP مجانية' },
        { name:'2050 VP', amount:'2050 VP', price:90, usd:19.99, bonus:'شاملة 150 VP إضافية' },
        { name:'3650 VP', amount:'3650 VP', price:150, usd:34.99, bonus:'شاملة 650 VP إضافية' },
        { name:'5350 VP', amount:'5350 VP', price:210, usd:49.99, bonus:'شاملة 1150 VP إضافية' },
        { name:'11000 VP', amount:'11000 VP', price:410, usd:99.99, bonus:'شاملة 3000 VP إضافية' }
      ],
      'ممر المعركة': [
        { name:'Battle Pass', amount:'ممر المعركة الموسمي', price:45, usd:9.99, image:'public/assets/valorant-epic-store-cover.jpg', pass:true }
      ]
    }
  },
  'league-of-legends': {
    name:'League of Legends', cover:'public/assets/league-official-logo.png', artClass:'art-lol',
    description:'اشحن Riot Points لمحتوى البطل والمظهر وممر المعركة.',
    categories:{
      'Riot Points': [
        { name:'575 RP', amount:'575 RP', price:25, usd:5.99 },
        { name:'1380 RP', amount:'1380 RP', price:55, usd:9.99 },
        { name:'2800 RP', amount:'2800 RP', price:110, usd:19.99 },
        { name:'5000 RP', amount:'5000 RP', price:190, usd:34.99 },
        { name:'7200 RP', amount:'7200 RP', price:260, usd:49.99 },
        { name:'15000 RP', amount:'15000 RP', price:520, usd:99.99 }
      ],
      'ممر المعركة': [
        { name:'Battle Pass', amount:'ممر المعركة الموسمي', price:45, usd:9.99, image:'public/assets/league-official-logo.png', pass:true }
      ]
    }
  },
  'fortnite': {
    name:'Fortnite', cover:'public/assets/fortnite-promo-cover.png', artClass:'art-fortnite',
    description:'اشحن V-Bucks واختر اشتراكات Battle Pass والترقيات.',
    categories:{
      'V-Bucks': [
        { name:'1000 V-Bucks', amount:'1000 V-Bucks', price:35, usd:8.99 },
        { name:'2800 V-Bucks', amount:'2800 V-Bucks', price:95, usd:22.99 },
        { name:'5000 V-Bucks', amount:'5000 V-Bucks', price:155, usd:36.99 },
        { name:'13500 V-Bucks', amount:'13500 V-Bucks', price:380, usd:89.99 }
      ],
      'اشتراكات': [
        { name:'Fortnite Crew', amount:'اشتراك Fortnite Crew شهري', price:60, usd:11.99 }
      ],
      'تصريح ترقية': [
        { name:'Battle Pass', amount:'تصريح Battle Pass الموسمي', price:45, usd:8.99 },
        { name:'OG Pass', amount:'تصريح ترقية OG Pass', price:45, usd:8.99 }
      ]
    }
  },
  'fc-27': {
    name:'EA SPORTS FC 27', cover:'public/assets/fc27-official-cover.jpg', artClass:'art-fc27',
    description:'تصميم تجريبي لباقات FC Points. القيم والأسعار المعروضة غير نهائية.',
    categories:{
      'FC Points': [
        { name:'500 FC Points', amount:'500 FC Points', price:8, usd:1.99 },
        { name:'1050 FC Points', amount:'1050 FC Points', price:18, usd:4.99 },
        { name:'2800 FC Points', amount:'2800 FC Points', price:38, usd:9.99 },
        { name:'5900 FC Points', amount:'5900 FC Points', price:75, usd:19.99 }
      ]
    }
  },
  'gift-playstation': {
    name:'بطاقات PlayStation', cover:'public/assets/playstation-store-gift-card.png', artClass:'art-playstation', isGift:true,
    description:'اختر قيمة البطاقة الرقمية وقم بتسليمها إلى بريدك الإلكتروني.',
    categories:{
      'بطاقات المتجر': [
        { name:'بطاقة 50 ر.س', amount:'رصيد PlayStation 50 ر.س', price:50, usd:15 },
        { name:'بطاقة 100 ر.س', amount:'رصيد PlayStation 100 ر.س', price:100, usd:30 },
        { name:'بطاقة 250 ر.س', amount:'رصيد PlayStation 250 ر.س', price:250, usd:75 }
      ],
      'حسب المنطقة': [
        { name:'البطاقة الإقليمية', amount:'يجب مطابقة بلد الحساب', price:125, usd:35 }
      ]
    }
  },
  'gift-steam': {
    name:'بطاقات Steam', cover:'public/assets/steam-gift-card.png', artClass:'art-steam', isGift:true,
    description:'بطاقات Steam الرقمية بعملات وقيم مختلفة حسب المنطقة.',
    categories:{
      'بطاقات Steam': [
        { name:'بطاقة 50 ر.س', amount:'رصيد Steam 50 ر.س', price:50, usd:15 },
        { name:'بطاقة 100 ر.س', amount:'رصيد Steam 100 ر.س', price:100, usd:30 },
        { name:'بطاقة 200 ر.س', amount:'رصيد Steam 200 ر.س', price:200, usd:60 }
      ],
      'حسب المنطقة': [
        { name:'بطاقة إقليمية', amount:'قيمة حسب بلد المحفظة', price:150, usd:45 }
      ]
    }
  },
  'gift-xbox': {
    name:'بطاقات Xbox', cover:'public/assets/xbox-gift-card.jpg', artClass:'art-xbox', isGift:true,
    description:'بطاقات Xbox وMicrosoft Store الرقمية جاهزة للتسليم.',
    categories:{
      'بطاقات Xbox': [
        { name:'بطاقة 50 ر.س', amount:'رصيد Xbox 50 ر.س', price:50, usd:15 },
        { name:'بطاقة 100 ر.س', amount:'رصيد Xbox 100 ر.س', price:100, usd:30 },
        { name:'بطاقة 250 ر.س', amount:'رصيد Xbox 250 ر.س', price:250, usd:75 }
      ],
      'اشتراكات': [
        { name:'Game Pass شهر', amount:'عضوية شهرية', price:45 },
        { name:'Game Pass 3 أشهر', amount:'عضوية 3 أشهر', price:110 }
      ]
    }
  },
  'gift-google-play': {
    name:'بطاقات Google Play', cover:'public/assets/google-play-gift-card-product.jpg', artClass:'art-google', isGift:true,
    description:'اشترِ Google Play Gift Card رقميًا واحصل على الرمز عبر البريد.',
    categories:{
      'بطاقات Google Play': [
        { name:'بطاقة 50 ر.س', amount:'رصيد Google Play 50 ر.س', price:50, usd:15 },
        { name:'بطاقة 100 ر.س', amount:'رصيد Google Play 100 ر.س', price:100, usd:30 },
        { name:'بطاقة 200 ر.س', amount:'رصيد Google Play 200 ر.س', price:200, usd:60 }
      ],
      'حسب المنطقة': [
        { name:'بطاقة إقليمية', amount:'تتوافق مع حساب Google', price:150, usd:45 }
      ]
    }
  },
  'gift-apple': {
    name:'بطاقات Apple', cover:'public/assets/apple-gift-card.jpg', artClass:'art-apple', isGift:true,
    description:'بطاقات Apple Store وApp Store الرقمية بقيم متعددة.',
    categories:{
      'بطاقات Apple': [
        { name:'بطاقة 50 ر.س', amount:'رصيد Apple 50 ر.س', price:50, usd:15 },
        { name:'بطاقة 100 ر.س', amount:'رصيد Apple 100 ر.س', price:100, usd:30 },
        { name:'بطاقة 250 ر.س', amount:'رصيد Apple 250 ر.س', price:250, usd:75 }
      ],
      'اشتراكات': [
        { name:'Apple TV شهري', amount:'عضوية شهرية', price:25 },
        { name:'iCloud+ شهري', amount:'تخزين سحابي شهري', price:12 }
      ]
    }
  },
  'gift-nintendo': {
    name:'بطاقات Nintendo', cover:'public/assets/nintendo-eshop-gift-cards.jpg', artClass:'art-nintendo', isGift:true,
    description:'بطاقات Nintendo eShop الرقمية حسب المنطقة والعملات.',
    categories:{
      'بطاقات Nintendo': [
        { name:'بطاقة 50 ر.س', amount:'رصيد Nintendo 50 ر.س', price:50, usd:15 },
        { name:'بطاقة 100 ر.س', amount:'رصيد Nintendo 100 ر.س', price:100, usd:30 },
        { name:'بطاقة 250 ر.س', amount:'رصيد Nintendo 250 ر.س', price:250, usd:75 }
      ],
      'حسب المنطقة': [
        { name:'بطاقة إقليمية', amount:'توافق منطقة حساب eShop', price:150, usd:45 }
      ]
    }
  }
};

const params = new URLSearchParams(window.location.search);
const slug = params.get('game') || 'pubg-mobile';
const game = gameCatalog[slug] || gameCatalog['pubg-mobile'];
let selectedPackage = null;

function getGameCurrencyVisual(amount, gameSlug, item) {
  const normalized = String(amount);
  if (item && item.pass && item.image) {
    return { image:item.image, className:'currency-official battle-pass-currency', amount:normalized };
  }
  if (gameSlug === 'pubg-mobile') return { image:'public/assets/currencies/pubg-uc.png', className:'currency-official', amount:normalized };
  if (gameSlug === 'free-fire') return { image:'public/assets/currencies/free-fire-diamond.png', className:'currency-official', amount:normalized };
  if (gameSlug === 'mobile-legends') return { image:'public/assets/currencies/mobile-legends-diamond.png', className:'currency-official', amount:normalized };
  if (gameSlug === 'valorant') return { image:'public/assets/currencies/valorant-vp.png', className:'currency-official valorant-currency', amount:normalized };
  if (gameSlug === 'league-of-legends') return { image:'public/assets/currencies/league-rp.jpg', className:'currency-official league-currency', amount:normalized };
  if (gameSlug === 'fortnite') {
    const packageImages = {
      '1000 V-Bucks': 'public/assets/fortnite-800-vbucks.png',
      '2800 V-Bucks': 'public/assets/fortnite-2400-vbucks.png',
      '5000 V-Bucks': 'public/assets/fortnite-4500-vbucks.png',
      '13500 V-Bucks': 'public/assets/fortnite-12500-vbucks.png'
    };
    return { image:packageImages[normalized] || 'public/assets/currencies/fortnite-vbucks.svg', className:packageImages[normalized] ? 'fortnite-package-art' : 'currency-official', amount:normalized };
  }
  if (gameSlug === 'fc-27') {
    return { image:'public/assets/fc-points-official.png', className:'fc27-package-art', amount:normalized };
  }
  return { image:null, className:'currency-default', amount:normalized };
}

const title = document.getElementById('productTitle');
const cover = document.getElementById('productCover');
const summaryCover = document.getElementById('summaryCover');
const description = document.getElementById('productDescription');
const breadcrumb = document.getElementById('breadcrumbGame');
const summaryGame = document.getElementById('summaryGame');
const tabs = document.getElementById('categoryTabs');
const packages = document.getElementById('productPackages');
if (slug === 'fortnite') packages.classList.add('fortnite-packages');
if (slug === 'fc-27') packages.classList.add('fc27-packages');

title.textContent = game.name;
breadcrumb.textContent = game.name;
summaryGame.textContent = game.name;
description.textContent = `${game.description} — الدفع والتسليم غير متاحين حاليًا (Coming Soon).`;
cover.src = game.cover;
summaryCover.src = game.cover;
cover.alt = game.name;
summaryCover.alt = game.name;
const searchTerms = {
  'pubg-mobile':'PUBG Mobile UC',
  'free-fire':'Free Fire Diamonds',
  'valorant':'VALORANT Points',
  'league-of-legends':'League of Legends Riot Points',
  'gift-steam':'Steam Gift Cards'
};
const pageTerm = searchTerms[slug] || game.name;
const pageDescription = document.querySelector('meta[name="description"]');
const isEnglish = document.documentElement.lang === 'en';
document.title = isEnglish ? `VAULT Games | ${pageTerm}` : `VAULT Games | شحن ${pageTerm}`;
if (pageDescription) {
  pageDescription.content = isEnglish
    ? `Explore ${pageTerm} options on VAULT Games. Payments are currently unavailable.`
    : `استعرض خيارات ${pageTerm} على VAULT Games. الدفع غير متاح حاليًا.`;
}

let canonical = document.querySelector('link[rel="canonical"]');
if (!canonical) {
  canonical = document.createElement('link');
  canonical.rel = 'canonical';
  document.head.appendChild(canonical);
}
canonical.href = `https://majidbitam9-ai.github.io/vault.games/game.html?game=${encodeURIComponent(slug)}`;

const cardPreview = document.getElementById('cardPreview');
const cardPreviewImage = document.getElementById('cardPreviewImage');
const cardPreviewAmount = document.getElementById('cardPreviewAmount');
cardPreviewImage.src = game.cover;
cardPreviewImage.alt = game.name;
cardPreviewAmount.textContent = 'Coming Soon';

const accountInput = document.getElementById('productPlayerId');
const accountLabel = document.querySelector('.player-field span');
const securityNote = document.querySelector('.security-note');
const trademarkNotice = document.createElement('p');
trademarkNotice.className = 'trademark-notice';

if (slug === 'valorant') {
  trademarkNotice.textContent = 'VALORANT وعلامتا VALORANT وVP علامتان تجاريتان لـ Riot Games. الصور مستخدمة للتعريف بالمنتج فقط.';
} else if (slug === 'league-of-legends') {
  trademarkNotice.textContent = 'League of Legends وعلامتا Riot Points وRP ملك لـ Riot Games. الصور مستخدمة للتعريف بالمنتج فقط.';
}
if (trademarkNotice.textContent) {
  document.querySelector('.product-summary').appendChild(trademarkNotice);
}

if (game.isGift) {
  accountLabel.textContent = 'البريد الإلكتروني (عرض فقط)';
  accountInput.type = 'email';
  accountInput.placeholder = 'example@email.com';
  accountInput.inputMode = 'email';
  securityNote.textContent = 'البيانات للعرض فقط ولا يتم إرسال أي رمز أو بريد حاليًا.';
} else {
  accountInput.type = 'text';
  if (slug === 'valorant') {
    accountLabel.textContent = isEnglish ? 'Riot ID' : 'معرّف Riot';
    accountInput.placeholder = 'مثال: PlayerName#TAG';
    accountInput.inputMode = 'text';
  } else if (slug === 'league-of-legends') {
    accountLabel.textContent = isEnglish ? 'Riot ID' : 'معرّف Riot';
    accountInput.placeholder = 'مثال: PlayerName#TAG';
    accountInput.inputMode = 'text';
  } else {
    accountInput.placeholder = 'مثال: 123456789';
    accountInput.inputMode = 'numeric';
  }
}

const categories = Object.keys(game.categories);
categories.forEach((category, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `category-tab${index === 0 ? ' active' : ''}`;
  button.setAttribute('role', 'tab');
  button.textContent = category;
  button.addEventListener('click', () => {
    tabs.querySelectorAll('.category-tab').forEach((tab) => tab.classList.remove('active'));
    button.classList.add('active');
    renderPackages(category);
  });
  tabs.appendChild(button);
});

function renderPackages(category) {
  packages.innerHTML = '';
  selectedPackage = null;
  document.getElementById('summaryPackage').textContent = 'اختر باقة للمتابعة';
  document.getElementById('subtotal').textContent = 'Coming Soon';
  document.getElementById('orderTotal').textContent = 'Coming Soon';
  document.getElementById('orderButton').disabled = true;
  cardPreview.hidden = true;
  cardPreview.classList.remove('visible');

  game.categories[category].forEach((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    if (game.isGift) {
      button.className = 'product-package gift-package';
      button.innerHTML = `
        <span class="package-check">✓</span>
        <span class="gift-package-card"><img src="${game.cover}" alt="${game.name}"><b>Coming Soon</b></span>
        <strong>${item.name}</strong>
        <small>${item.amount}</small>`;
    } else {
      const currencyVisual = getGameCurrencyVisual(item.amount, slug, item);
      button.className = 'product-package currency-package';
      const currencyArtwork = currencyVisual.image
        ? `<span class="currency-coin ${currencyVisual.className}" aria-hidden="true">
            <img src="${currencyVisual.image}" alt="">
            ${slug === 'fc-27' ? `<span class="fc27-package-brand">EA SPORTS FC 27</span><strong class="fc27-package-amount">${item.amount}</strong>` : ''}
          </span>`
        : '<span class="currency-coin currency-default" aria-hidden="true">◆</span>';
      button.innerHTML = `
        <span class="package-check">✓</span>
        ${currencyArtwork}
        <strong>${slug === 'fc-27' ? 'FC Points' : currencyVisual.amount || item.amount}</strong>
        <small>${slug === 'fc-27' ? 'EA SPORTS FC 27' : item.name}</small>
        ${item.bonus ? `<em class="currency-bonus">${item.bonus}</em>` : ''}
        <b>Coming Soon</b>`;
    }
    button.addEventListener('click', () => {
      packages.querySelectorAll('.product-package').forEach((pkg) => pkg.classList.remove('selected'));
      button.classList.add('selected');
      selectedPackage = item;
      document.getElementById('summaryPackage').textContent = item.name;
      document.getElementById('subtotal').textContent = 'Coming Soon';
      document.getElementById('orderTotal').textContent = 'Coming Soon';
      if (game.isGift) {
        cardPreview.hidden = false;
        cardPreview.classList.add('visible');
        cardPreviewImage.src = game.cover;
        cardPreviewAmount.textContent = 'Coming Soon';
      } else if (item.pass && item.image) {
        cardPreview.hidden = false;
        cardPreview.classList.add('visible');
        cardPreviewImage.src = item.image;
        cardPreviewImage.alt = `${game.name} - ${item.name}`;
        cardPreviewAmount.textContent = item.name;
      }
      document.getElementById('orderButton').disabled = true;
      document.getElementById('orderButton').setAttribute('aria-disabled', 'true');
    });
    packages.appendChild(button);
  });
}

renderPackages(categories[0]);

document.getElementById('orderButton').addEventListener('click', () => {
  const playerId = document.getElementById('productPlayerId');
  if (!playerId.value.trim()) {
    playerId.focus();
    playerId.classList.add('invalid');
    return;
  }
  if (game.isGift && !playerId.checkValidity()) {
    playerId.focus();
    playerId.classList.add('invalid');
    return;
  }
  playerId.classList.remove('invalid');
  const toast = document.getElementById('toast');
  toast.textContent = document.documentElement.lang === 'en'
    ? 'Checkout unavailable — Coming Soon.'
    : 'الدفع والتسليم غير متاحين حاليًا — Coming Soon.';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
});
