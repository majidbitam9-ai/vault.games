const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.game-card');
let searchOverlay = document.getElementById('searchOverlay');
let searchInput = document.getElementById('searchInput');
let modal = document.getElementById('checkoutModal');
let modalTitle = document.getElementById('modalTitle');
let toast = document.getElementById('toast');
let currentLanguage = 'ar';
let selectedGameName = '';

function ensureSharedElements() {
  if (!document.querySelector('footer')) {
    document.body.insertAdjacentHTML('beforeend', `
      <footer id="contact">
        <a class="brand footer-brand" href="index.html" aria-label="VAULT"><img class="brand-mark" src="public/favicon.svg" alt="" aria-hidden="true"><span class="brand-name">VAULT</span></a>
        <p data-i18n="footerText">متجرك الآمن لشحن الألعاب والباقات الرقمية.</p>
        <nav class="footer-links" aria-label="روابط إضافية"><a href="#how" data-i18n="terms">الشروط</a><a href="#support" data-i18n="privacy">الخصوصية</a><a href="#support" data-i18n="contact">تواصل معنا</a></nav>
      </footer>
    `);
  }

  if (!searchOverlay) {
    document.body.insertAdjacentHTML('beforeend', `
      <div class="search-overlay" id="searchOverlay" aria-hidden="true">
        <button class="close-search" id="closeSearch" type="button" aria-label="إغلاق البحث">×</button>
        <input id="searchInput" type="search" data-i18n-placeholder="searchPlaceholder" placeholder="ابحث عن لعبتك..." aria-label="ابحث عن لعبة">
      </div>
    `);
    searchOverlay = document.getElementById('searchOverlay');
    searchInput = document.getElementById('searchInput');
  }

  if (!modal) {
    document.body.insertAdjacentHTML('beforeend', `
      <div class="modal-backdrop" id="checkoutModal" aria-hidden="true">
        <section class="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
          <button class="modal-close" id="modalClose" type="button" aria-label="إغلاق">×</button>
          <div class="modal-head"><span class="section-kicker" data-i18n="safeFast">شحن سريع وآمن</span><h2 id="modalTitle">شحن اللعبة</h2></div>
          <p class="checkout-notice" data-i18n="checkoutNotice">الدفع غير متاح حاليًا، ولم يتم ربط بوابة دفع.</p>
          <label class="field-label" for="playerId" data-i18n="playerId">معرّف اللاعب</label>
          <input class="player-input" id="playerId" type="text" inputmode="numeric" autocomplete="off" data-i18n-placeholder="playerPlaceholder" placeholder="مثال: 123456789">
          <div class="package-grid" role="group" aria-label="اختر الباقة">
            <button class="package" type="button" data-price="10"><strong>60</strong><span>UC · ر.س 10</span></button>
            <button class="package selected" type="button" data-price="25"><strong>325</strong><span>UC · ر.س 25</span></button>
            <button class="package" type="button" data-price="50"><strong>660</strong><span>UC · ر.س 50</span></button>
          </div>
          <button class="checkout-btn" id="checkoutButton" type="button"><span>— ر.س 25</span><span data-i18n="checkout">المتابعة للدفع</span></button>
        </section>
      </div>
      <div class="toast" id="toast" role="status" aria-live="polite">الدفع غير متاح حاليًا، ولم يتم ربط بوابة دفع.</div>
    `);
    modal = document.getElementById('checkoutModal');
    modalTitle = document.getElementById('modalTitle');
    toast = document.getElementById('toast');
  }
}

ensureSharedElements();

const translations = {
  ar: {
    navGames:'الألعاب',navGiftCards:'بطاقات الهدايا',navHow:'طريقة الشحن',navSupport:'الدعم',account:'حسابي',
    siteTitle:'VAULT Games | شحن الألعاب وبطاقات الهدايا الرقمية',
    metaDescription:'VAULT Games لخيارات شحن الألعاب وبطاقات رقمية، منها PUBG Mobile UC وFree Fire Diamonds وSteam Gift Cards. الدفع غير متاح حاليًا.',
    eyebrow:'شحن مباشر وسريع',heroTitle:'VAULT Games لشحن الألعاب',heroText:'تصفّح خيارات شحن الألعاب والبطاقات الرقمية، بما فيها UC وDiamonds وبطاقات Steam.',
    start:'ابدأ الشحن',howButton:'كيف يعمل؟',happy:'عميل سعيد',deliveryTime:'2 دقيقة',delivery:'متوسط التسليم',rating:'تقييم العملاء',
    store:'المتجر',chooseGame:'اختر لعبتك',viewAll:'عرض الكل',all:'الكل',mobile:'الجوال',pc:'الحاسوب',console:'الأجهزة',gamesCount:'ألعاب',
    giftCardsKicker:'اختَر هديتك',giftCardsTitle:'بطاقات الهدايا',giftCardsCount:'6 علامات تجارية',giftRegionNote:'تختلف صلاحية البطاقة حسب البلد والمنطقة. تأكد من توافقها مع بلد حسابك قبل الشراء.',giftDigitalCode:'رمز رقمي',
    giftPlayStationAlt:'بطاقة هدايا PlayStation Store الرسمية',giftSteamAlt:'بطاقة Steam الرقمية الرسمية',giftXboxAlt:'صورة منتج بطاقة هدايا Xbox الرسمية من متجر Microsoft',giftGoogleAlt:'صورة بطاقة هدايا Google Play الرسمية',giftAppleAlt:'بطاقات هدايا Apple الرسمية',giftNintendoAlt:'بطاقات Nintendo eShop الرسمية',
    pubgSub:'UC للموبايل',freeFireSub:'دايموند للموبايل',mobileLegendsSub:'ماسات للموبايل',valorantSub:'VP للحاسوب',riotSub:'Riot Points للحاسوب',psSub:'بطاقات رقمية',
    pubgArtwork:'العمل الفني الرسمي لـ PUBG Mobile',freeFireArtwork:'غلاف Free Fire الرسمي من متجر Google Play',mobileLegendsArtwork:'غلاف Mobile Legends: Bang Bang الرسمي من متجر Google Play',valorantArtwork:'غلاف VALORANT الرسمي من متجر Epic Games',lolArtwork:'الشعار الرسمي للعبة League of Legends',psArtwork:'بطاقة PlayStation Store الرقمية الرسمية',
    easyExperience:'تجربة سهلة',receiveWithin:'استلم شحنتك خلال',minutes:'دقيقتين',howText:'عملية شراء سريعة وآمنة، مصممة لتوصلك إلى اللعب بدون تعقيد.',
    step1Title:'اختر اللعبة',step1Text:'حدد اللعبة والباقة المناسبة لك',step2Title:'أدخل رقم اللاعب',step2Text:'لا نطلب كلمة المرور',step3Title:'ادفع واستلم',step3Text:'تسليم مباشر وآني بعد الدفع',
    footerText:'متجرك الآمن لشحن الألعاب والباقات الرقمية.',terms:'الشروط',privacy:'الخصوصية',contact:'تواصل معنا',
    searchPlaceholder:'ابحث عن لعبتك...',safeFast:'شحن سريع وآمن',choosePackage:'اختر الباقة',playerId:'معرّف اللاعب',playerPlaceholder:'مثال: 123456789',checkout:'المتابعة للدفع',
    checkoutNotice:'الدفع غير متاح حاليًا، ولم يتم ربط بوابة دفع.',checkoutUnavailable:'الدفع غير متاح حاليًا، ولم يتم ربط بوابة دفع.',charging:'شحن',
    supportTitle:'كيف يمكننا مساعدتك؟',supportText:'تواصل معنا لمتابعة طلبك أو الاستفسار عن المنتجات والأسعار وإمكانات الشحن.',contactUs:'تواصل معنا',
    newOffer:'عرض جديد',announcementText:'خصم حتى 10% على باقات الألعاب المختارة',shopNow:'تسوّق الآن ←',
    quickRecharge:'شحن سريع',secureCheckout:'دفع آمن',searchProduct:'ابحث عن لعبة أو بطاقة هدية',
    popular:'الأكثر شعبية',mobileGames:'ألعاب الجوال',giftCardsShort:'بطاقات هدايا',
    instantDelivery:'تسليم فوري',instantDeliveryText:'استلم طلبك خلال ثوانٍ',
    securePayment:'دفع آمن',securePaymentText:'حماية كاملة للطلب والدفع',
    supportSmall:'نساعدك في أي وقت',customerRating:'تقييم ممتاز',customerRatingText:'ثقة آلاف العملاء',
    home:'الرئيسية',officialStore:'متجر رسمي',supportShort:'دعم مباشر',chooseCategory:'اختر نوع الشحن',
    enterPlayerId:'أدخل معرف اللاعب',passwordNotice:'لن نطلب كلمة مرور حسابك. تأكد من رقم معرف اللاعب قبل تأكيد الطلب.',
    orderSummary:'ملخص الطلب',subtotal:'المجموع الفرعي',deliveryFee:'رسوم التسليم',free:'مجاني',total:'الإجمالي',continuePayment:'المتابعة للدفع'
  },
  en: {
    navGames:'Games',navGiftCards:'Gift Cards',navHow:'How to Recharge',navSupport:'Support',account:'My Account',
    siteTitle:'VAULT Games | Game Top-Ups & Digital Gift Cards',
    metaDescription:'Explore VAULT Games for game top-up options and digital gift cards, including PUBG Mobile UC, Free Fire Diamonds, and Steam Gift Cards. Checkout is currently unavailable.',
    eyebrow:'Instant & fast recharge',heroTitle:'VAULT Games for Game Top-Ups',heroText:'Explore game top-up options and digital gift cards, including UC, Diamonds, and Steam gift cards.',
    start:'Start Recharge',howButton:'How it works',happy:'Happy Customers',deliveryTime:'2 min',delivery:'Average Delivery',rating:'Customer Rating',
    store:'Store',chooseGame:'Choose a Game',viewAll:'View All',all:'All',mobile:'Mobile',pc:'PC',console:'Console',gamesCount:'games',
    giftCardsKicker:'PICK YOUR GIFT',giftCardsTitle:'Gift Cards',giftCardsCount:'6 brands',giftRegionNote:'Gift card availability varies by country and region. Check compatibility with your account country before purchasing.',giftDigitalCode:'Digital code',
    giftPlayStationAlt:'Official PlayStation Store gift card',giftSteamAlt:'Official Steam digital gift card',giftXboxAlt:'Official Xbox gift card product image from Microsoft Store',giftGoogleAlt:'Official Google Play gift card image',giftAppleAlt:'Official Apple gift cards',giftNintendoAlt:'Official Nintendo eShop gift cards',
    pubgSub:'Mobile UC',freeFireSub:'Mobile Diamonds',mobileLegendsSub:'Mobile Diamonds',valorantSub:'Points for PC',riotSub:'Riot Points for PC',psSub:'Digital Cards',
    pubgArtwork:'Official PUBG Mobile artwork',freeFireArtwork:'Official Free Fire cover from Google Play',mobileLegendsArtwork:'Official Mobile Legends: Bang Bang cover from Google Play',valorantArtwork:'Official VALORANT cover from Epic Games Store',lolArtwork:'Official League of Legends logo',psArtwork:'Official PlayStation Store gift card artwork',
    easyExperience:'Easy Experience',receiveWithin:'Receive your recharge within',minutes:'2 minutes',howText:'A fast, secure purchase experience designed to get you back into the game.',
    step1Title:'Choose a Game',step1Text:'Select the game and the right package',step2Title:'Enter Player ID',step2Text:'We never ask for your password',step3Title:'Pay & Receive',step3Text:'Direct, instant delivery after payment',
    footerText:'Your secure store for game top-ups and digital cards.',terms:'Terms',privacy:'Privacy',contact:'Contact Us',
    searchPlaceholder:'Search for a game...',safeFast:'Fast & secure recharge',choosePackage:'Choose a package',playerId:'Player ID',playerPlaceholder:'Example: 123456789',checkout:'Continue to Payment',
    checkoutNotice:'Payments are unavailable: no payment provider is connected.',checkoutUnavailable:'Checkout unavailable: no payment provider is connected.',charging:'Recharge',
    supportTitle:'How can we help?',supportText:'Contact us to track an order or ask about products, prices, and delivery options.',contactUs:'Contact Us',
    newOffer:'New offer',announcementText:'Save up to 10% on selected game packages',shopNow:'Shop now ←',
    quickRecharge:'Quick recharge',secureCheckout:'Secure checkout',searchProduct:'Search for a game or gift card',
    popular:'Most popular',mobileGames:'Mobile games',giftCardsShort:'Gift cards',
    instantDelivery:'Instant delivery',instantDeliveryText:'Receive your order in seconds',
    securePayment:'Secure payment',securePaymentText:'Complete order and payment protection',
    supportSmall:'We are here when you need us',customerRating:'Excellent rating',customerRatingText:'Trusted by thousands of customers',
    home:'Home',officialStore:'Official store',supportShort:'Live support',chooseCategory:'Choose recharge type',
    enterPlayerId:'Enter player ID',passwordNotice:'We will never ask for your password. Verify your player ID before checkout.',
    orderSummary:'Order summary',subtotal:'Subtotal',deliveryFee:'Delivery fee',free:'Free',total:'Total',continuePayment:'Continue to payment'
  }
};

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  if (document.getElementById('heroTitle')) {
    document.title = translations[language].siteTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = translations[language].metaDescription;
  }
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.placeholder = translations[language][element.dataset.i18nPlaceholder] || '';
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    element.alt = translations[language][element.dataset.i18nAlt] || element.alt;
  });
  const code = document.querySelector('.language-code');
  if (code) code.textContent = language === 'ar' ? 'EN' : 'AR';
  const button = document.getElementById('languageButton');
  if (button) button.setAttribute('aria-label', language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  if (toast) toast.textContent = translations[language].checkoutUnavailable;
  if (modal && modal.classList.contains('open') && modalTitle) {
    modalTitle.textContent = `${translations[language].charging} ${selectedGameName}`;
  }
  localStorage.setItem('vault-language', language);
}

document.getElementById('languageButton')?.addEventListener('click', () => {
  const nextLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion && typeof document.startViewTransition === 'function') {
    document.startViewTransition(() => applyLanguage(nextLanguage));
  } else {
    applyLanguage(nextLanguage);
  }
});

const savedLanguage = localStorage.getItem('vault-language');
if (savedLanguage === 'en') applyLanguage('en');

filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    filter.classList.add('active');
    const category = filter.dataset.filter;
    cards.forEach((card) => card.classList.toggle('hidden', category !== 'all' && card.dataset.category !== category));
  });
});

document.getElementById('searchButton')?.addEventListener('click', () => {
  if (!searchOverlay) return;
  searchOverlay.classList.add('open');
  searchOverlay.setAttribute('aria-hidden', 'false');
  setTimeout(() => searchInput?.focus(), 100);
});
document.getElementById('quickSearchButton')?.addEventListener('click', () => {
  document.getElementById('searchButton')?.click();
});

function closeSearch() {
  if (!searchOverlay) return;
  searchOverlay.classList.remove('open');
  searchOverlay.setAttribute('aria-hidden', 'true');
  if (searchInput) searchInput.value = '';
  cards.forEach((card) => card.classList.remove('hidden'));
}
document.getElementById('closeSearch')?.addEventListener('click', closeSearch);
searchOverlay?.addEventListener('click', (event) => { if (event.target === searchOverlay) closeSearch(); });
searchInput?.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  cards.forEach((card) => card.classList.toggle('hidden', !card.dataset.game.toLowerCase().includes(query)));
});

function openModal(gameName) {
  if (!modal) return;
  selectedGameName = gameName;
  const giftNames = ['PlayStation', 'Steam', 'Xbox', 'Google Play', 'Apple', 'Nintendo'];
  if (modalTitle) {
    modalTitle.textContent = giftNames.includes(gameName)
      ? `${gameName} — ${translations[currentLanguage].giftDigitalCode}`
      : `${translations[currentLanguage].charging} ${gameName}`;
  }
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

cards.forEach((card) => {
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      card.querySelector('a')?.click();
    }
  });
});
document.querySelectorAll('.gift-card').forEach((card) => {
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      card.querySelector('a')?.click();
    }
  });
});
document.getElementById('modalClose')?.addEventListener('click', closeModal);
modal?.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });

document.querySelectorAll('.package').forEach((item) => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.package').forEach((pkg) => pkg.classList.remove('selected'));
    item.classList.add('selected');
    const price = document.querySelector('#checkoutButton span');
    if (price) price.textContent = `— ر.س ${item.dataset.price}`;
  });
});
document.getElementById('checkoutButton')?.addEventListener('click', () => {
  const playerId = document.getElementById('playerId');
  if (!playerId?.value.trim()) {
    playerId?.focus();
    if (playerId) playerId.style.borderColor = '#ff6371';
    return;
  }
  if (toast) {
    toast.textContent = translations[currentLanguage].checkoutUnavailable;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
  }
});

const howButton = document.getElementById('howButton');
howButton?.addEventListener('click', () => {
  const howSection = document.getElementById('how');
  if (howSection) howSection.scrollIntoView({ behavior:'smooth' });
  else window.location.hash = '#how';
});
document.getElementById('menuButton')?.addEventListener('click', () => document.querySelector('.nav-links')?.classList.toggle('mobile-open'));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { closeModal(); closeSearch(); } });

const sectionLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
const navigableSections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if (navigableSections.length) {
  const navigationObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    sectionLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`);
    });
  }, { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] });
  navigableSections.forEach((section) => navigationObserver.observe(section));

  sectionLinks.forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelector('.nav-links')?.classList.remove('mobile-open');
    });
  });
}