(() => {
  'use strict';

  // Full verified menu from Przystań na Łyska (ul. Łyskowskiego 37, Grudziądz)
  const MENU_DATA = [
    // II DANIE (1-15)
    { id: 'd1', num: '01', cat: 'obiady', name: 'Kotlet schabowy firmowy', desc: 'Frytki lub ziemniaki, zestaw surówek', price: 28, hit: true },
    { id: 'd2', num: '02', cat: 'obiady', name: 'Kotlet schabowy z pieczarkami i serem', desc: 'Frytki lub ziemniaki, zestaw surówek', price: 32 },
    { id: 'd3', num: '03', cat: 'obiady', name: 'Kotlet mielony w sosie własnym', desc: 'Frytki lub ziemniaki, zestaw surówek', price: 27 },
    { id: 'd4', num: '04', cat: 'obiady', name: 'Karkówka w sosie własnym', desc: 'Frytki lub ziemniaki, zestaw surówek', price: 32 },
    { id: 'd5', num: '05', cat: 'obiady', name: 'Zraz wieprzowy w sosie własnym', desc: 'Frytki lub ziemniaki, zestaw surówek', price: 32 },
    { id: 'd6', num: '06', cat: 'obiady', name: 'De volaille', desc: 'Frytki lub ziemniaki, zestaw surówek', price: 28 },
    { id: 'd7', num: '07', cat: 'obiady', name: 'Filet z kurczaka panierowany', desc: 'Frytki lub ziemniaki, zestaw surówek', price: 26 },
    { id: 'd8', num: '08', cat: 'obiady', name: 'Kluski ziemniaczane okraszane boczkiem + kapusta kiszona', desc: 'Tradycyjne kluski z okrasą', price: 23, season: 'Wrzesień – Maj' },
    { id: 'd9', num: '09', cat: 'obiady', name: 'Placki ziemniaczane z kwaśną śmietaną i cukrem', desc: '4 sztuki', price: 15 },
    { id: 'd10', num: '10', cat: 'obiady', name: 'Gyros drobiowy z frytkami', desc: 'Zestaw surówek + sos', price: 23 },
    { id: 'd11', num: '11', cat: 'obiady', name: 'Placek po cygańsku z zestawem surówek', desc: 'Chrupiący placek ziemniaczany z gulaszem i surówkami', price: 28, hit: true },
    { id: 'd12', num: '12', cat: 'obiady', name: 'Spaghetti Carbonara z boczkiem', desc: 'Makaron w kremowym sosie z boczkiem', price: 20 },
    { id: 'd13', num: '13', cat: 'obiady', name: 'Spaghetti Bolognese', desc: 'Klasyczny sos mięsno-pomidorowy', price: 22 },
    { id: 'd14', num: '14', cat: 'obiady', name: 'Pierogi z kaczką i sosem kurkowym', desc: '6 sztuk', price: 30 },
    { id: 'd15', num: '15', cat: 'obiady', name: 'Pierogi z twarogiem i kwaśną śmietaną', desc: '6 sztuk', price: 22 },

    // ŚNIADANIA (7:00 - 11:00)
    { id: 's1', num: '01', cat: 'sniadania', name: 'Kanapka „weź na drogę”', desc: '1 sztuka — bułka z wędliną lub jajkiem + dodatki', price: 8 },
    { id: 's2', num: '02', cat: 'sniadania', name: 'Jajecznica na boczku', desc: 'Z 3 jaj + ser, szynka, pomidor, ogórek świeży, bułka, masło', price: 20 },
    { id: 's3', num: '03', cat: 'sniadania', name: 'Jajo sadzone na plastrze boczku', desc: '2 sztuki + ser, szynka, pomidor, ogórek świeży, bułka, masło', price: 20 },
    { id: 's4', num: '04', cat: 'sniadania', name: 'Sandwich', desc: '2 sztuki + ser, pomidor, ogórek świeży, mix sałat', price: 20 },
    { id: 's5', num: '05', cat: 'sniadania', name: 'Parówki na ciepło', desc: '2 parówki + ser, pomidor, ogórek świeży, bułka, masło, ketchup, musztarda', price: 20 },
    { id: 's6', num: '06', cat: 'sniadania', name: 'Naleśniki z twarogiem', desc: '2 sztuki', price: 20 },
    { id: 's7', num: '07', cat: 'sniadania', name: 'Naleśniki z nutellą i bananem', desc: '2 sztuki', price: 22 },
    { id: 's8', num: '08', cat: 'sniadania', name: 'Kiełbasa z wody', desc: 'Ser, pomidor, ogórek świeży, bułka, masło, ketchup, musztarda', price: 20 },
    { id: 's9', num: '09', cat: 'sniadania', name: 'Kiełbasa z patelni, z cebulą', desc: 'Ser, pomidor, ogórek świeży, bułka, masło, ketchup, musztarda', price: 20 },

    // ZUPY (16-21)
    { id: 'z16', num: '16', cat: 'zupy', name: 'Rosół z makaronem', desc: 'Domowy wywar z makaronem', price: 12 },
    { id: 'z17', num: '17', cat: 'zupy', name: 'Pomidorowa z makaronem', desc: 'Klasyczna domowa pomidorowa', price: 16 },
    { id: 'z18', num: '18', cat: 'zupy', name: 'Żurek z jajkiem i białą kiełbasą', desc: 'Aromatyczny żurek na zakwasie', price: 18 },
    { id: 'z19', num: '19', cat: 'zupy', name: 'Flaki + pieczywo', desc: 'Tradycyjne flaki podane ze świeżym pieczywem', price: 20 },
    { id: 'z20', num: '20', cat: 'zupy', name: 'Gulaszowa', desc: 'Treściwa, rozgrzewająca zupa gulaszowa', price: 20 },
    { id: 'z21', num: '21', cat: 'zupy', name: 'Krem z brokuła', desc: 'Aksamitna zupa krem', price: 18 },

    // DODATKI
    { id: 'a1', num: '•', cat: 'dodatki', name: 'Chickenburger', desc: 'Chrupiący kurczak w bułce z dodatkami', price: 18 },
    { id: 'a2', num: '•', cat: 'dodatki', name: 'Frytki', desc: 'Porcja złocistych frytek', price: 10 },
    { id: 'a3', num: '•', cat: 'dodatki', name: 'Zapiekanka', desc: 'Ciepła zapiekanka z pieca', price: 10 },
    { id: 'a4', num: '•', cat: 'dodatki', name: 'Zapiekanka firmowa z surówką', desc: 'Firmowa zapiekanka podana ze świeżą surówką', price: 12 },
    { id: 'a5', num: '•', cat: 'dodatki', name: 'Nuggetsy z frytkami', desc: 'Chrupiące kawałki kurczaka z frytkami', price: 18 }
  ];

  const CATEGORY_META = {
    obiady: {
      label: 'II Danie',
      hint: 'Pozycje 01–07 podajemy z frytkami lub ziemniakami oraz zestawem świeżych surówek.'
    },
    sniadania: {
      label: 'Śniadania (7:00–11:00)',
      hint: 'Śniadania serwujemy codziennie od poniedziałku do piątku w godzinach 7:00–11:00 — na miejscu i na wynos.'
    },
    zupy: {
      label: 'Zupy',
      hint: 'Gorące zupy gotowane codziennie na miejscu. Zapytaj także o Obiadowy Zestaw Dnia (Zupa + II Danie).'
    },
    dodatki: {
      label: 'Dodatki i przekąski',
      hint: 'Szybkie przekąski na ciepło i dodatki do zamówień na miejscu oraz z dowozem.'
    },
    all: {
      label: 'Cała karta',
      hint: 'Wszystkie 35 pozycji z aktualnego menu Przystani na Łyska. Zamówienia i dowóz: tel. 885 845 885.'
    }
  };

  let activeCategory = 'obiady';
  let searchQuery = '';
  const selectedDishes = new Map();

  const menuList = document.getElementById('menuList');
  const menuHint = document.getElementById('menuCategoryHint');
  const menuSearch = document.getElementById('menuSearch');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const orderTray = document.getElementById('orderTray');
  const orderTotal = document.getElementById('orderTotal');
  const orderSummaryText = document.getElementById('orderSummaryText');
  const clearOrderBtn = document.getElementById('clearOrderBtn');

  function normalizeText(str) {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function renderDishCard(item) {
    const qty = selectedDishes.get(item.id) || 0;
    const hitBadge = item.hit ? '<span class="tag-hit">HIT</span>' : '';
    const seasonBadge = item.season ? `<span class="tag-season">${item.season}</span>` : '';
    const btnLabel = qty > 0 ? String(qty) : '+';
    const btnClass = qty > 0 ? 'add-dish-btn has-qty' : 'add-dish-btn';

    return `
      <article class="menu-item${item.hit ? ' is-hit' : ''}">
        <div class="menu-item-main">
          <div class="menu-item-top">
            <span class="menu-num">${item.num}</span>
            <span class="menu-title">${item.name}</span>
            ${hitBadge}
            ${seasonBadge}
          </div>
          <p class="menu-desc">${item.desc}</p>
        </div>
        <div class="menu-item-right">
          <span class="menu-price">${item.price} zł</span>
          <button type="button" class="${btnClass}" data-dish-id="${item.id}" aria-label="Dodaj ${item.name} do listy zamówienia" title="Dodaj do listy przed telefonem">${btnLabel}</button>
        </div>
      </article>
    `;
  }

  function renderMenu() {
    const q = normalizeText(searchQuery.trim());
    let filtered = MENU_DATA.filter((item) => {
      const catMatch = q ? true : (activeCategory === 'all' || item.cat === activeCategory);
      if (!catMatch) return false;
      if (!q) return true;
      return normalizeText(item.name + ' ' + item.desc).includes(q);
    });

    if (q) {
      menuHint.textContent = `Wyniki wyszukiwania dla „${searchQuery.trim()}”: ${filtered.length} pozycji.`;
    } else {
      menuHint.textContent = CATEGORY_META[activeCategory].hint;
    }

    if (filtered.length === 0) {
      menuList.innerHTML = `<div class="menu-empty">Nie znaleziono dania pasującego do „${searchQuery.trim()}”. Wyczyść wyszukiwanie lub zadzwoń pod <strong>885 845 885</strong> i zapytaj o Zestaw Dnia.</div>`;
      return;
    }

    if (activeCategory === 'all' && !q) {
      const order = ['obiady', 'sniadania', 'zupy', 'dodatki'];
      let html = '';
      order.forEach((catKey) => {
        const groupItems = filtered.filter((i) => i.cat === catKey);
        if (groupItems.length) {
          html += `<h3 class="menu-group-heading">${CATEGORY_META[catKey].label}</h3>`;
          html += groupItems.map(renderDishCard).join('');
        }
      });
      menuList.innerHTML = html;
    } else {
      menuList.innerHTML = filtered.map(renderDishCard).join('');
    }
  }

  function updateOrderTray() {
    if (selectedDishes.size === 0) {
      orderTray.hidden = true;
      return;
    }

    let total = 0;
    const parts = [];
    selectedDishes.forEach((qty, id) => {
      const dish = MENU_DATA.find((d) => d.id === id);
      if (!dish) return;
      total += dish.price * qty;
      parts.push(qty > 1 ? `${qty}× ${dish.name}` : dish.name);
    });

    orderTotal.textContent = `${total} zł`;
    orderSummaryText.textContent = parts.join(' • ');
    orderTray.hidden = false;
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      searchQuery = '';
      menuSearch.value = '';
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderMenu();
    });
  });

  menuSearch.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });

  menuList.addEventListener('click', (e) => {
    const btn = e.target.closest('.add-dish-btn');
    if (!btn) return;
    const id = btn.dataset.dishId;
    const next = (selectedDishes.get(id) || 0) + 1;
    selectedDishes.set(id, next);
    renderMenu();
    updateOrderTray();
  });

  clearOrderBtn.addEventListener('click', () => {
    selectedDishes.clear();
    renderMenu();
    updateOrderTray();
  });

  // Event Inquiry Builder
  const eventType = document.getElementById('eventType');
  const eventDate = document.getElementById('eventDate');
  const guestCount = document.getElementById('guestCount');
  const guestCountOut = document.getElementById('guestCountOut');
  const inquiryPreview = document.getElementById('inquiryPreview');
  const smsLink = document.getElementById('smsLink');
  const copyInquiryBtn = document.getElementById('copyInquiryBtn');

  function formatDatePl(val) {
    if (!val) return 'do ustalenia';
    const [y, m, d] = val.split('-');
    return `${d}.${m}.${y}`;
  }

  function updateInquiry() {
    const type = eventType.value;
    const guests = guestCount.value;
    const dateStr = formatDatePl(eventDate.value);
    guestCountOut.textContent = `${guests} osób`;

    const msg = `Dzień dobry, chciałbym/chciałabym zapytać o wolny termin i ofertę w Przystani na Łyska: ${type}, orientacyjnie ok. ${guests} osób, planowana data: ${dateStr}. Proszę o kontakt zwrotny.`;
    inquiryPreview.textContent = msg;
    smsLink.href = `sms:+48885845885?body=${encodeURIComponent(msg)}`;
  }

  [eventType, eventDate, guestCount].forEach((el) => {
    el.addEventListener('input', updateInquiry);
    el.addEventListener('change', updateInquiry);
  });

  copyInquiryBtn.addEventListener('click', async () => {
    const text = inquiryPreview.textContent;
    try {
      await navigator.clipboard.writeText(text);
      const original = copyInquiryBtn.textContent;
      copyInquiryBtn.textContent = 'Skopiowano ✓';
      setTimeout(() => { copyInquiryBtn.textContent = original; }, 2200);
    } catch {
      copyInquiryBtn.textContent = 'Zaznacz i skopiuj powyżej';
    }
  });

  // Sticky Header Shadow & Mobile Drawer
  const siteHeader = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
  }, { passive: true });

  menuToggle.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
  });

  mobileNav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      mobileNav.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Initial render
  renderMenu();
  updateInquiry();
})();
