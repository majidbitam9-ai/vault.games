const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.game-card');
const searchOverlay = document.getElementById('searchOverlay');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById('checkoutModal');
const modalTitle = document.getElementById('modalTitle');
const toast = document.getElementById('toast');
let currentLanguage = 'ar';
let selectedGameName = '';

const translations = {
  ar: {
    navGames:'الألعاب',navGiftCards:'بطاقات الهدايا',navHow:'طريقة الشحن',navSupport:'الدعم',account:'حسابي',
    eyebrow:'شحن مباشر وسريع',heroTitle:'جاهز للمستوى التالي؟',heroText:'اشحن رصيدك في ثوانٍ واحصل على أقوى العروض لجميع ألعابك المفضلة.',
    start:'ابدأ الشحن',howButton:'كيف يعمل؟',happy:'عميل سعيد',deliveryTime:'2 دقيقة',delivery:'متوسط التسليم',rating:'تقييم العملاء',
    store:'المتجر',chooseGame:'اختر لعبتك',viewAll:'عرض الكل',all:'الكل',mobile:'الجوال',pc:'الحاسوب',console:'الأجهزة',
    giftCardsKicker:'اختَر هديتك',giftCardsTitle:'بطاقات الهدايا',giftCardsCount:'6 علامات تجارية',giftRegionNote:'تختلف صلاحية البطاقة حسب البلد والمنطقة. تأكد من توافقها مع بلد حسابك قبل الشراء.',giftDigitalCode:'رمز رقمي',
    giftPlayStationAlt:'بطاقة هدايا PlayStation Store الرسمية',giftSteamAlt:'بطاقة Steam الرقمية الرسمية',giftXboxAlt:'صورة منتج بطاقة هدايا Xbox الرسمية من متجر Microsoft',giftGoogleAlt:'صورة بطاقة هدايا Google Play الرسمية',giftAppleAlt:'بطاقات هدايا Apple الرسمية',giftNintendoAlt:'بطاقات Nintendo eShop الرسمية',
    pubgSub:'UC للموبايل',freeFireSub:'دايموند للموبايل',mobileLegendsSub:'ماسات للموبايل',valorantSub:'VP للموبايل والحاسوب',riotSub:'نقاط Riot',psSub:'بطاقات رقمية',
    pubgArtwork:'العمل الفني الرسمي لـ PUBG Mobile',freeFireArtwork:'غلاف Free Fire الرسمي من متجر Google Play',mobileLegendsArtwork:'غلاف Mobile Legends: Bang Bang الرسمي من متجر Google Play',valorantArtwork:'غلاف VALORANT الرسمي من متجر Epic Games',lolArtwork:'الشعار الرسمي للعبة League of Legends',psArtwork:'بطاقة PlayStation Store الرقمية الرسمية',
    easyExperience:'تجربة سهلة',receiveWithin:'استلم شحنتك خلال',minutes:'دقيقتين',howText:'عملية شراء سريعة وآمنة، مصممة لتوصلك إلى اللعب بدون تعقيد.',
    step1Title:'اختر اللعبة',step1Text:'حدد اللعبة والباقة المناسبة لك',step2Title:'أدخل رقم اللاعب',step2Text:'لا نطلب كلمة المرور',step3Title:'ادفع واستلم',step3Text:'تسليم مباشر وآني بعد الدفع',
    footerText:'متجرك الآمن لشحن الألعاب والباقات الرقمية.',terms:'الشروط',privacy:'الخصوصية',contact:'تواصل معنا',
    searchPlaceholder:'ابحث عن لعبتك...',safeFast:'شحن سريع وآمن',choosePackage:'اختر الباقة',playerId:'معرّف اللاعب',playerPlaceholder:'مثال: 123456789',checkout:'المتابعة للدفع',
    checkoutNotice:'الدفع غير متاح حاليًا، ولم يتم ربط بوابة دفع.',checkoutUnavailable:'الدفع غير متاح حاليًا، ولم يتم ربط بوابة دفع.',
    charging:'شحن'
  },
  en: {
    navGames:'Games',navGiftCards:'Gift Cards',navHow:'How to Recharge',navSupport:'Support',account:'My Account',
    eyebrow:'Instant & fast recharge',heroTitle:'Ready for the next level?',heroText:'Recharge your balance in seconds and get the best offers for all your favorite games.',
    start:'Start Recharge',howButton:'How it works',happy:'Happy Customers',deliveryTime:'2 min',delivery:'Average Delivery',rating:'Customer Rating',
    store:'Store',chooseGame:'Choose a Game',viewAll:'View All',all:'All',mobile:'Mobile',pc:'PC',console:'Console',
    giftCardsKicker:'PICK YOUR GIFT',giftCardsTitle:'Gift Cards',giftCardsCount:'6 brands',giftRegionNote:'Gift card availability varies by country and region. Check compatibility with your account country before purchasing.',giftDigitalCode:'Digital code',
    giftPlayStationAlt:'Official PlayStation Store gift card',giftSteamAlt:'Official Steam digital gift card',giftXboxAlt:'Official Xbox gift card product image from Microsoft Store',giftGoogleAlt:'Official Google Play gift card image',giftAppleAlt:'Official Apple gift cards',giftNintendoAlt:'Official Nintendo eShop gift cards',
    pubgSub:'Mobile UC',freeFireSub:'Mobile Diamonds',mobileLegendsSub:'Mobile Diamonds',valorantSub:'Points for Mobile & PC',riotSub:'Riot Points',psSub:'Digital Cards',
    pubgArtwork:'Official PUBG Mobile artwork',freeFireArtwork:'Official Free Fire cover from Google Play',mobileLegendsArtwork:'Official Mobile Legends: Bang Bang cover from Google Play',valorantArtwork:'Official VALORANT cover from Epic Games Store',lolArtwork:'Official League of Legends logo',psArtwork:'Official PlayStation Store gift card artwork',
    easyExperience:'Easy Experience',receiveWithin:'Receive your recharge within',minutes:'2 minutes',howText:'A fast, secure purchase experience designed to get you back into the game.',
    step1Title:'Choose a Game',step1Text:'Select the game and the right package',step2Title:'Enter Player ID',step2Text:'We never ask for your password',step3Title:'Pay & Receive',step3Text:'Direct, instant delivery after payment',
    footerText:'Your secure store for game top-ups and digital cards.',terms:'Terms',privacy:'Privacy',contact:'Contact Us',
    searchPlaceholder:'Search for a game...',safeFast:'Fast & secure recharge',choosePackage:'Choose a package',playerId:'Player ID',playerPlaceholder:'Example: 123456789',checkout:'Continue to Payment',
    checkoutNotice:'Payments are unavailable: no payment provider is connected.',checkoutUnavailable:'Checkout unavailable: no payment provider is connected.',
    charging:'Recharge'
  }
};

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.placeholder = translations[language][element.dataset.i18nPlaceholder];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    element.alt = translations[language][element.dataset.i18nAlt];
  });
  document.querySelector('.language-code').textContent = language === 'ar' ? 'EN' : 'AR';
  document.getElementById('languageButton').setAttribute(
    'aria-label',
    language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'
  );
  toast.textContent = translations[language].checkoutUnavailable;
  if (modal.classList.contains('open')) {
    modalTitle.textContent = `${translations[language].charging} ${selectedGameName}`;
  }
  localStorage.setItem('vault-language', language);
}

document.getElementById('languageButton').addEventListener('click', () => {
  const nextLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && typeof document.startViewTransition === 'function') {
    document.startViewTransition(() => applyLanguage(nextLanguage));
    return;
  }

  applyLanguage(nextLanguage);
  if (prefersReducedMotion) return;

  document.querySelectorAll('main > section, footer').forEach((section, index) => {
    section.animate(
      [
        { opacity: 0.5, filter: 'blur(5px)', transform: 'translateY(10px) scale(0.99)' },
        { opacity: 1, filter: 'blur(0)', transform: 'translateY(0) scale(1)' }
      ],
      {
        duration: 420,
        delay: index * 45,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    );
  });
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

document.getElementById('searchButton').addEventListener('click', () => {
  searchOverlay.classList.add('open');
  searchOverlay.setAttribute('aria-hidden', 'false');
  setTimeout(() => searchInput.focus(), 100);
});
function closeSearch() {
  searchOverlay.classList.remove('open');
  searchOverlay.setAttribute('aria-hidden', 'true');
  searchInput.value = '';
  cards.forEach((card) => card.classList.remove('hidden'));
}
document.getElementById('closeSearch').addEventListener('click', closeSearch);
searchOverlay.addEventListener('click', (event) => { if (event.target === searchOverlay) closeSearch(); });
searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  cards.forEach((card) => card.classList.toggle('hidden', !card.dataset.game.toLowerCase().includes(query)));
});

cards.forEach((card) => card.addEventListener('click', () => openModal(card.dataset.game)));
function openModal(gameName) {
  selectedGameName = gameName;
  modalTitle.textContent = `${translations[currentLanguage].charging} ${gameName}`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });

document.querySelectorAll('.package').forEach((item) => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.package').forEach((pkg) => pkg.classList.remove('selected'));
    item.classList.add('selected');
    document.querySelector('#checkoutButton span').textContent = `— ر.س ${item.dataset.price}`;
  });
});
document.getElementById('checkoutButton').addEventListener('click', () => {
  const playerId = document.getElementById('playerId').value.trim();
  if (!playerId) {
    document.getElementById('playerId').focus();
    document.getElementById('playerId').style.borderColor = '#ff6371';
    return;
  }
  toast.textContent = translations[currentLanguage].checkoutUnavailable;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
});
document.getElementById('howButton').addEventListener('click', () => document.getElementById('how').scrollIntoView({ behavior:'smooth' }));
document.getElementById('menuButton').addEventListener('click', () => document.querySelector('.nav-links').classList.toggle('mobile-open'));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { closeModal(); closeSearch(); } });