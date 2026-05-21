// ===================================================
// ОБЛИК — Main JavaScript
// Перенесён из ver40_oblikflow_seo_upgraded_.html
// ===================================================

// ── Telegram Bot ──────────────────────────────────
const TG_BOT_TOKEN = '8901594190:AAFeAAdW6BwRDKLW9AZA8C6ZWN7W6KaZg2Q';
const TG_CHAT_ID   = '523731019';

function escapeMarkdown(str) {
    if (!str) return '';
    return String(str).replace(/[_*`\[]/g, '\\$&');
}

function formatContact(channel, contact) {
    const trimmed = contact.trim();
    if (channel === 'telegram' || channel === 'max') {
        let username = trimmed;
        if (!username.startsWith('@') && /[a-zA-Z]/.test(username)) {
            username = '@' + username;
        }
        if (username.startsWith('@')) {
            const cleanUser = username.substring(1);
            return '[' + escapeMarkdown(username) + '](https://t.me/' + cleanUser + ')';
        }
    } else if (channel === 'whatsapp') {
        const digits = trimmed.replace(/\D/g, '');
        if (digits) {
            return '[' + escapeMarkdown(trimmed) + '](https://wa.me/' + digits + ')';
        }
    }
    return escapeMarkdown(trimmed);
}

async function sendToTelegram(text, parseMode) {
    if (TG_BOT_TOKEN === 'ВСТАВЬ_ТОКЕН_БОТА' || TG_CHAT_ID === 'ВСТАВЬ_CHAT_ID') {
        console.warn('Telegram bot не настроен!');
        throw new Error('not_configured');
    }
    const payload = { chat_id: TG_CHAT_ID, text: text };
    if (parseMode) {
        payload.parse_mode = parseMode;
    }
    const res = await fetch('https://api.telegram.org/bot' + TG_BOT_TOKEN + '/sendMessage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('telegram_error');
    const data = await res.json();
    if (!data.ok) throw new Error('telegram_not_ok');
}

// ── Modals (success/error/privacy) ───────────────
function showSuccessModal() { document.getElementById('successModal').classList.add('open'); }
function closeSuccessModal() { document.getElementById('successModal').classList.remove('open'); }
function showErrorModal() { document.getElementById('errorModal').classList.add('open'); }
function closeErrorModal() { document.getElementById('errorModal').classList.remove('open'); }

function openPopup() {
    const scrollY = window.scrollY;
    document.body.dataset.scrollY = scrollY;
    document.documentElement.style.setProperty('--scroll-y', '-' + scrollY + 'px');
    document.body.classList.add('popup-open');
}
function closePopup() {
    const scrollY = parseInt(document.body.dataset.scrollY || '0');
    document.body.classList.remove('popup-open');
    document.documentElement.style.removeProperty('--scroll-y');
    window.scrollTo({ top: scrollY, behavior: 'instant' });
}

function openPrivacy() {
    document.getElementById('privacyModal').classList.add('open');
    openPopup();
}
function closePrivacy() {
    document.getElementById('privacyModal').classList.remove('open');
    closePopup();
}

// ── Tariff Data ───────────────────────────────────
// (нужен inline для window-доступа из onclick-атрибутов)
const tariffData = {
    mobo: {
        title: 'Мокрый борт', titleEn: 'Wet Deck',
        image: window.optimizedTariffImages?.mobo || '/forclients/oblikflow/assets/images/packs/mobo_bg.JPG',
        forWhom: 'Для компании ребят с горячей кровью и пылким нравом',
        forWhomEn: 'For a crew with fire in their blood and a taste for freedom',
        desc: 'Молодые люди, под эстетичный фуршет и сопровождение девочек танцовщиц в купальниках, под шелест бриза и мурчащий deep-house тащатся на палубе. Потягивают кальян, напитываясь загаром и охлаждающим фреш-баром.',
        descEn: 'A full deck. An aesthetic spread. Go-Go dancers in swimwear. The breeze, deep-house bass and a cooling fresh bar. This is what a real yacht party feels like.',
        included: [
            {name:'Еда',items:['Тарталетки с тигровой креветкой и творожным сыром','Тарталетки с пасторами из индейки, соусом из шпината и тертым пармезаном','Брускетты с кремом из козьего сыра, печеным перцем и соусом из шпината','Брускетты с паштетом из куриной печени и вареньем из сосновых шишек','Канапе с тартаром из говядины','Канапе с форелью, огурцом и творожным сыром','Мини эклеры с риетом из копчёной форели и соусом тобико','Мини эклеры с ростбифом и соусом Вителло Тоннато','Салат с бататом и голубым сыром','Салат с курицей в медово-горчичной заправке','Морковный десерт со сливочным кремом']},
            {name:'Бар',items:['Грейпфрут-Розовый перец спритц','Бурбон кукуруза миндаль','Цветочный френч','Мартини просекко']},
            {name:'DJ: Deep-house / House / Summer vibe'},{name:'Гоу-гоу танцовщицы'},{name:'Аренда яхты'}
        ],
        includedEn: [
            {name:'Food',items:['Tartlets with tiger prawn and cream cheese','Tartlets with turkey pastrami, spinach sauce and parmesan','Bruschetta with goat cheese cream, roasted pepper and spinach','Bruschetta with chicken liver pâté and pine cone jam','Canapé with beef tartare','Canapé with trout, cucumber and cream cheese','Mini eclairs with smoked trout rillette and tobiko','Mini eclairs with roast beef and Vitello Tonnato','Sweet potato and blue cheese salad','Chicken salad in honey-mustard dressing','Carrot dessert with cream']},
            {name:'Bar',items:['Grapefruit & pink pepper spritz','Bourbon corn almond','Floral French','Martini prosecco']},
            {name:'DJ: Deep-house / House / Summer vibe'},{name:'Go-Go dancers'},{name:'Yacht rental'}
        ],
        minGuests:2,minHours:2,
        prices:{2:{2:130500,4:139000,6:147500,8:156000,10:164500},3:{2:185500,4:212600,6:202500,8:211000,10:219500},4:{2:249800,4:267600,6:285400,8:303200,10:321000},5:{2:304800,4:322600,6:340400,8:358200,10:376000},6:{2:359800,4:377600,6:395400,8:413200,10:431000},7:{2:429900,4:462800,6:495700,8:528600,10:561500},8:{2:484900,4:517800,6:550700,8:583600,10:616500},9:{2:539900,4:572800,6:605700,8:638600,10:671500},10:{2:594900,4:627800,6:660700,8:693600,10:726500}},
        options:[
            {id:'kalyan',name:'Кальян',nameEn:'Hookah',price:8000,hasCounter:true,perHour:true},
            {id:'gogo',name:'Гоу-гоу танцовщицы',nameEn:'Go-Go dancers',price:5000,hasCounter:true,perHour:true},
            {id:'gidro',name:'Гидроциклы',nameEn:'Jet skis',price:18000,hasCounter:true,perHour:true},
            {id:'sibob',name:'Сибоб',nameEn:'SeaBob',price:17000,hasCounter:true,perHour:true},
            {id:'sap',name:'Сап-доски',nameEn:'SUP boards',price:1500,hasCounter:true,perHour:true},
            {id:'flyboard',name:'Флайборд (20 мин)',nameEn:'Flyboard (20 min)',price:10000,hasCounter:true,perHour:false,unit:'полёт',unitEn:'flight'},
            {id:'massage',name:'Массаж',nameEn:'Massage',price:4000,hasCounter:true,perHour:false},
            {id:'photo',name:'Фотограф',nameEn:'Photographer',price:4000,hasCounter:false,perHour:true},
            {id:'video',name:'Видеограф',nameEn:'Videographer',price:6000,hasCounter:false,perHour:true},
            {id:'flowers',name:'Доставка цветов',nameEn:'Flower delivery',price:3000,hasCounter:true,perHour:false}
        ]
    },
    dmp: {
        title: 'Дети маминых подруг', titleEn: 'Party on Board',
        video: '/forclients/oblikflow/assets/videos/dmp_bg.mp4',
        forWhom: 'Собрать друзей на пену в открытом море',
        forWhomEn: 'Gather your crew for a foam party in the open sea',
        desc: 'Заряжаем судна досками, музыкой, едой и напитками. Уходим от берега. Якорим в круг хоть 10 яхт и устроим пенную вечеринку рассекая на гидроциклах и флайбордах.',
        descEn: 'We load up the boats with boards, music, food and drinks. Head out from shore. Drop anchor — up to 10 yachts in a circle — and throw a foam party with jet skis and flyboards.',
        included: [
            {name:'Еда',items:['Канапе с сыром Бри и лимонным джемом','Канапе с оливками, сыром чеддер и томатами Черри','Канапе с грушей и горгонзолой','Тарталетки с хумусом, козьим сыром и соусом из петрушки','Бриошь с хумусом, козьим сыром и вялеными томатами','Бриошь с тунцом и битым огурцом','Бриошь с пасторами из индейки']},
            {name:'Фреш-бар',items:['Охлажденные напитки','Фруктовые микс-дринки']},
            {name:'DJ: Deep-house / House / Summer vibe'},{name:'2 гидроцикла'},{name:'Аренда яхты'}
        ],
        includedEn: [
            {name:'Food',items:['Canapé with Brie and lemon jam','Canapé with olives, cheddar and cherry tomatoes','Canapé with pear and gorgonzola','Tartlets with hummus, goat cheese and parsley','Brioche with hummus, goat cheese and sun-dried tomatoes','Brioche with tuna and smashed cucumber','Brioche with turkey pastrami']},
            {name:'Fresh bar',items:['Chilled beverages','Fruit mix drinks']},
            {name:'DJ: Deep-house / House / Summer vibe'},{name:'2 jet skis'},{name:'Yacht rental'}
        ],
        minGuests:4,minHours:2,
        prices:{2:{2:86300,4:107600,6:128900,8:150200,10:171500},3:{2:104300,4:146200,6:146900,8:168200,10:189500},4:{2:132600,4:164200,6:195800,8:227400,10:259000},5:{2:150600,4:182200,6:213800,8:245400,10:277000},6:{2:168600,4:200200,6:231800,8:263400,10:295000},7:{2:199600,4:244200,6:288800,8:333400,10:378000},8:{2:217600,4:262200,6:306800,8:351400,10:396000},9:{2:235600,4:280200,6:324800,8:369400,10:414000},10:{2:253600,4:298200,6:342800,8:387400,10:432000}},
        options:[
            {id:'kalyan',name:'Кальян',nameEn:'Hookah',price:8000,hasCounter:true,perHour:true},
            {id:'gogo',name:'Гоу-гоу танцовщицы',nameEn:'Go-Go dancers',price:5000,hasCounter:true,perHour:true},
            {id:'gidro',name:'Гидроциклы',nameEn:'Jet skis',price:18000,hasCounter:true,perHour:true},
            {id:'sibob',name:'Сибоб',nameEn:'SeaBob',price:17000,hasCounter:true,perHour:true},
            {id:'sap',name:'Сап-доски',nameEn:'SUP boards',price:1500,hasCounter:true,perHour:true},
            {id:'flyboard',name:'Флайборд (20 мин)',nameEn:'Flyboard (20 min)',price:10000,hasCounter:true,perHour:false,unit:'полёт',unitEn:'flight'},
            {id:'massage',name:'Массаж',nameEn:'Massage',price:4000,hasCounter:true,perHour:false},
            {id:'photo',name:'Фотограф',nameEn:'Photographer',price:4000,hasCounter:false,perHour:true},
            {id:'video',name:'Видеограф',nameEn:'Videographer',price:6000,hasCounter:false,perHour:true},
            {id:'flowers',name:'Доставка цветов',nameEn:'Flower delivery',price:3000,hasCounter:true,perHour:false}
        ]
    },
    spt: {
        title: 'Приват', titleEn: 'Private',
        image: window.optimizedTariffImages?.spt || '/forclients/oblikflow/assets/images/packs/quick_img_d2ab6821-00a.png',
        forWhom: 'Романтическим парам',
        forWhomEn: 'For romantic couples and intimate gatherings',
        desc: 'Изысканный ужин, плавно скользящий от заката в сумерки. Живой звук саксофона окутывает снаружи, а выдержанная элитка изнутри.',
        descEn: 'An elegant dinner drifting from sunset into dusk. The live sound of a saxophone wraps around you, while a fine aged wine warms from within.',
        included: [
            {name:'Еда',items:['Овощное сезонное ассорти','Брускетта с пасторами из говядины и соусом чили','Итальянские сыры: пармезан, чеддер, дорблю, камамбер','Мясное ассорти: чоризо, прошутто, пастрами из индейки','Стейк-салат с беби картофелем и зеленой фасолью','Нисуаз','Салат с консервированным тунцом','Жареный сыр с ягодным соусом','Жареный батат с соусом из печеных овощей','Говядина на гриле с овощным рагу и соусом Бер Блан','Палтус с булгуром, чоризо и вялеными томатами','Чиабатта классическая и ржаная','Фруктовое сезонное ассорти']},
            {name:'Бар',items:['Бутылочка вина','Локал негрони','Жасминовый беллини']},
            {name:'Живая музыка',items:['Скрипка или саксофон']},
            {name:'Аренда яхты'}
        ],
        includedEn: [
            {name:'Food',items:['Seasonal vegetable platter','Bruschetta with beef pastrami and chili','Italian cheeses: parmesan, cheddar, dorblu, camembert','Charcuterie: chorizo, prosciutto, turkey pastrami','Steak salad with baby potatoes and green beans','Niçoise salad','Tuna salad','Fried cheese with berry sauce','Baked sweet potato with roasted vegetable sauce','Grilled beef with vegetable ragout and Beurre Blanc','Halibut with bulgur, chorizo and sun-dried tomatoes','Classic and rye ciabatta','Seasonal fruit platter']},
            {name:'Bar',items:['A bottle of wine','Local Negroni','Jasmine Bellini']},
            {name:'Live music',items:['Violin or saxophone']},
            {name:'Yacht rental'}
        ],
        maxGuests:4,minGuests:2,guestStep:2,minHours:2,
        prices:{2:{2:63000,4:78000,6:93000,8:108000,10:123000},3:{2:87000,4:136400,6:117000,8:132000,10:147000},4:{2:128200,4:160400,6:192600,8:224800,10:257000},5:{2:152200,4:184400,6:216600,8:248800,10:281000},6:{2:176200,4:208400,6:240600,8:272800,10:305000},7:{2:186600,4:205200,6:223800,8:242400,10:261000},8:{2:210600,4:229200,6:247800,8:266400,10:285000},9:{2:234600,4:253200,6:271800,8:290400,10:309000},10:{2:258600,4:277200,6:295800,8:314400,10:333000}},
        options:[
            {id:'kalyan',name:'Кальян',nameEn:'Hookah',price:8000,hasCounter:true,perHour:true},
            {id:'skripka',name:'Скрипка',nameEn:'Violin',price:7000,hasCounter:false,perHour:false},
            {id:'saksofon',name:'Саксофон',nameEn:'Saxophone',price:7000,hasCounter:false,perHour:false},
            {id:'vokalist',name:'Вокалистка',nameEn:'Vocalist',price:8000,hasCounter:false,perHour:false},
            {id:'flowers',name:'Доставка цветов',nameEn:'Flower delivery',price:3000,hasCounter:true,perHour:false},
            {id:'massage',name:'Массаж',nameEn:'Massage',price:4000,hasCounter:true,perHour:false},
            {id:'photo',name:'Фотограф',nameEn:'Photographer',price:4000,hasCounter:false,perHour:true},
            {id:'video',name:'Видеограф',nameEn:'Videographer',price:6000,hasCounter:false,perHour:true},
            {id:'sap',name:'Сап-доски',nameEn:'SUP boards',price:1500,hasCounter:true,perHour:true}
        ]
    }
};

// ── Contact field listener handles (утечка памяти: снимаем перед переприсвоением) ──
let _reqKeydownHandler = null;
let _reqInputHandler   = null;
let _pcKeydownHandler  = null;
let _pcInputHandler    = null;

// ── Lang ──────────────────────────────────────────
let currentLang = document.documentElement.lang || 'ru';

function toggleLang() {
    const newLang = currentLang === 'ru' ? 'en' : 'ru';
    const currentPath = window.location.pathname;
    if (newLang === 'en') {
        window.location.href = '/en/';
    } else {
        window.location.href = '/';
    }
}

// ── Tariff Calculator ─────────────────────────────
let currentTariff = null;
let currentGuests = 4;
let currentHours  = 2;
let optionValues  = {};

function openTariff(id) {
    currentTariff  = id;
    const data     = tariffData[id];
    currentGuests  = data.minGuests;
    currentHours   = data.minHours;
    optionValues   = {};

    const isEnNow = currentLang === 'en';

    document.querySelector('.tariff-modal-title').textContent  = isEnNow && data.titleEn ? data.titleEn : data.title;
    document.querySelector('.tariff-modal-for-whom').textContent = isEnNow && data.forWhomEn ? data.forWhomEn : data.forWhom;
    document.querySelector('.tariff-modal-desc').textContent   = isEnNow && data.descEn ? data.descEn : data.desc;
    document.getElementById('guestCount').textContent = currentGuests;
    document.getElementById('hourCount').textContent  = currentHours;

    const modalImg         = document.getElementById('tariffModalImg');
    const modalVideo       = document.getElementById('tariffModalVideo');
    const modalPlaceholder = document.getElementById('tariffModalPlaceholder');

    modalImg.style.display         = 'none';
    modalVideo.style.display       = 'none';
    if (modalPlaceholder) modalPlaceholder.style.display = 'none';

    if (data.video) {
        modalVideo.src = data.video;
        modalVideo.style.display = 'block';
        modalVideo.load();
        modalVideo.play().catch(() => {});
    } else if (data.image) {
        modalImg.src = data.image;
        modalImg.alt = isEnNow && data.titleEn ? data.titleEn : data.title;
        modalImg.style.display = 'block';
    } else {
        if (modalPlaceholder) modalPlaceholder.style.display = 'block';
    }

    buildIncludedList(isEnNow && data.includedEn ? data.includedEn : data.included);

    const optionsEl = document.getElementById('calcOptions');
    optionsEl.innerHTML = '';
    data.options.forEach(opt => {
        optionValues[opt.id] = {checked: false, count: 1};
        const displayName = (isEnNow && opt.nameEn) ? opt.nameEn : opt.name;
        const priceLabel = opt.price > 0
            ? opt.price.toLocaleString('ru') + ' ₽' + (opt.perHour ? ' × ч' : '') + (isEnNow && opt.unitEn ? ' / ' + opt.unitEn : (opt.unit ? ' / ' + opt.unit : ''))
            : (isEnNow ? 'on request' : 'по запросу');
        const div = document.createElement('div');
        div.className = 'calc-option';
        div.innerHTML = `
            <div class="calc-option-left">
                <input type="checkbox" id="opt_${opt.id}" onchange="toggleOption('${opt.id}')">
                <label class="calc-option-name" for="opt_${opt.id}">${displayName}</label>
            </div>
            <div style="display:flex;align-items:center;gap:12px;">
                ${opt.hasCounter ? `<div class="calc-option-counter" id="counter_${opt.id}">
                    <button onclick="changeOption('${opt.id}',-1)">−</button>
                    <span id="optCount_${opt.id}">1</span>
                    <button onclick="changeOption('${opt.id}',1)">+</button>
                </div>` : ''}
                <span class="calc-option-price">${priceLabel}</span>
            </div>
        `;
        optionsEl.appendChild(div);
    });

    const modal        = document.getElementById('tariffModal');
    const modalContent = document.getElementById('tariffModalContent');
    const modalBody    = document.getElementById('tariffModalBody');

    modalContent.classList.add('modal--fullbg');

    modalContent.classList.remove('modal--photo');

    modal.classList.add('open');
    openPopup();

    requestAnimationFrame(() => {
        modalContent.scrollTop = 0;
        modalBody.scrollTop    = 0;
        initCloseFade(modalContent.querySelector('.tariff-modal-close'));
        // Add photo class after first painted frame so opacity transition plays from 0
        if (!data.video) {
            requestAnimationFrame(() => {
                modalContent.classList.add('modal--photo');
            });
        }
    });

    calcTotal();
}

function buildIncludedList(included) {
    const container = document.getElementById('tariffIncludedList');
    container.innerHTML = '';
    included.forEach(item => {
        if (item.items) {
            const preview = item.items[0].substring(0, 30) + '...';
            const group = document.createElement('div');
            group.className = 'included-group';
            group.innerHTML = `
                <div class="included-group-header" onclick="toggleIncluded(this)">
                    <span class="included-group-name">${item.name}</span>
                    <span class="included-preview">${preview}</span>
                    <span class="included-toggle">▾</span>
                </div>
                <div class="included-group-body">
                    <p>${item.items.join('<br>')}</p>
                </div>
            `;
            container.appendChild(group);
        } else {
            const simple = document.createElement('div');
            simple.className = 'included-simple';
            simple.textContent = item.name;
            container.appendChild(simple);
        }
    });
}

function toggleIncluded(header) {
    header.classList.toggle('open');
    header.nextElementSibling.classList.toggle('open');
}

function closeTariff() {
    document.getElementById('tariffModal').classList.remove('open');
    closePopup();
}

function changeGuests(delta) {
    const data = tariffData[currentTariff];
    const max  = data.maxGuests || 10;
    const step = data.guestStep || 1;
    currentGuests = Math.max(data.minGuests, Math.min(max, currentGuests + delta * step));
    document.getElementById('guestCount').textContent = currentGuests;
    calcTotal();
}

function changeHours(delta) {
    const min = tariffData[currentTariff].minHours;
    currentHours = Math.max(min, currentHours + delta);
    document.getElementById('hourCount').textContent = currentHours;
    calcTotal();
}

function toggleOption(id) {
    const checked = document.getElementById('opt_' + id).checked;
    optionValues[id].checked = checked;
    const counter = document.getElementById('counter_' + id);
    if (counter) counter.classList.toggle('visible', checked);
    calcTotal();
}

function changeOption(id, delta) {
    optionValues[id].count = Math.max(1, (optionValues[id].count || 1) + delta);
    document.getElementById('optCount_' + id).textContent = optionValues[id].count;
    calcTotal();
}

function calcTotal() {
    const data   = tariffData[currentTariff];
    const prices = data.prices;
    const hoursKeys = Object.keys(prices).map(Number).sort((a,b) => a-b);
    let hoursKey = hoursKeys[0];
    for (let k of hoursKeys) { if (currentHours >= k) hoursKey = k; }
    const guestPrices = prices[hoursKey];
    const guestKeys = Object.keys(guestPrices).map(Number).sort((a,b) => a-b);
    let guestKey = guestKeys[0];
    for (let k of guestKeys) { if (currentGuests >= k) guestKey = k; }
    let total = guestPrices[guestKey] || 0;
    data.options.forEach(opt => {
        if (optionValues[opt.id] && optionValues[opt.id].checked && opt.price > 0) {
            const count = optionValues[opt.id].count || 1;
            const qty   = opt.hasCounter ? count : 1;
            const hours = opt.perHour ? currentHours : 1;
            total += opt.price * qty * hours;
        }
    });
    document.getElementById('calcResult').textContent = total.toLocaleString('ru') + ' ₽';
}

// ── Request Form ──────────────────────────────────
function openRequestForm() {
    document.getElementById('requestPopup').classList.add('open');
    openPopup();
    document.getElementById('reqName').value    = '';
    document.getElementById('reqChannel').value = '';
    document.getElementById('reqContact').value = '';
    document.getElementById('contactFieldWrap').style.display = 'none';
    document.getElementById('reqSubmit').disabled = true;
}

function closeRequestForm() {
    document.getElementById('requestPopup').classList.remove('open');
    closePopup();
}

function updateContactField() {
    const channel = document.getElementById('reqChannel').value;
    const wrap    = document.getElementById('contactFieldWrap');
    const input   = document.getElementById('reqContact');
    const placeholders = { telegram: '@username или номер', whatsapp: '+7 (___) ___-__-__', max: '@username или номер', phone: '+7 (___) ___-__-__' };

    // Снимаем старые обработчики перед переприсвоением
    if (_reqKeydownHandler) { input.removeEventListener('keydown', _reqKeydownHandler); _reqKeydownHandler = null; }
    if (_reqInputHandler)   { input.removeEventListener('input',   _reqInputHandler);   _reqInputHandler   = null; }

    if (channel) {
        wrap.style.display  = 'block';
        input.placeholder   = placeholders[channel] || '';
        input.value         = (channel === 'phone' || channel === 'whatsapp') ? '+' : '';
        input.focus();
        if (channel === 'phone' || channel === 'whatsapp') {
            _reqKeydownHandler = function(e) {
                if ((e.key === 'Backspace' || e.key === 'Delete') && input.value === '+') e.preventDefault();
            };
            _reqInputHandler = function() {
                if (!input.value.startsWith('+')) input.value = '+' + input.value.replace(/^\+*/, '');
            };
            input.addEventListener('keydown', _reqKeydownHandler);
            input.addEventListener('input',   _reqInputHandler);
        }
    } else {
        wrap.style.display = 'none';
    }
    checkRequestForm();
}

function checkRequestForm() {
    const name    = document.getElementById('reqName').value.trim();
    const channel = document.getElementById('reqChannel').value;
    const contact = document.getElementById('reqContact').value.trim();
    document.getElementById('reqSubmit').disabled = !(name && channel && contact);
}

function toggleAskButtons(btn) {
    const messengers = btn.nextElementSibling;
    messengers.classList.toggle('open');
    const isEn = currentLang === 'en';
    btn.textContent = messengers.classList.contains('open')
        ? (isEn ? 'Close ↑' : 'Закрыть ↑')
        : (isEn ? 'Ask a question' : 'Задать вопрос');
}

function submitRequest() {
    const name    = document.getElementById('reqName').value.trim();
    const channel = document.getElementById('reqChannel').value;
    const contact = document.getElementById('reqContact').value.trim();
    const isEnNow = currentLang === 'en';
    const data    = tariffData[currentTariff];
    const tariff  = isEnNow ? (data?.titleEn || data?.title || '') : (data?.title || '');
    const total   = document.getElementById('calcResult').textContent;
    const guests  = document.getElementById('guestCount').textContent;
    const hours   = document.getElementById('hourCount').textContent;

    const selectedOpts = [];
    if (data && data.options) {
        data.options.forEach(opt => {
            if (optionValues[opt.id] && optionValues[opt.id].checked) {
                const optName = (isEnNow && opt.nameEn) ? opt.nameEn : opt.name;
                const count   = opt.hasCounter ? ' ×' + (optionValues[opt.id].count || 1) : '';
                selectedOpts.push(optName + count);
            }
        });
    }
    const optionsLine = selectedOpts.length ? selectedOpts.join(', ') : (isEnNow ? 'none' : 'не выбраны');

    const btn     = document.getElementById('reqSubmit');
    btn.disabled  = true;
    btn.textContent = isEnNow ? 'Sending...' : 'Отправляем...';

    const text = '📋 *ЗАЯВКА — ОБЛИК*\n\n'
        + '👤 *Имя:* ' + escapeMarkdown(name) + '\n'
        + '📞 *Связь:* ' + escapeMarkdown(channel) + ' — ' + formatContact(channel, contact) + '\n\n'
        + '🛥 *Формат:* ' + escapeMarkdown(tariff) + '\n'
        + '👥 *Гостей:* ' + escapeMarkdown(guests) + ' чел.\n'
        + '⏱ *Часов:* ' + escapeMarkdown(hours) + ' ч.\n'
        + '✨ *Опции:* ' + escapeMarkdown(optionsLine) + '\n'
        + '💰 *Итого:* ' + escapeMarkdown(total);

    sendToTelegram(text, 'Markdown')
        .then(() => { closeRequestForm(); showSuccessModal(); })
        .catch(() => {
            btn.disabled = false;
            btn.textContent = isEnNow ? 'Submit request' : 'Отправить заявку';
            showErrorModal();
        });
}

// ── Personal Calc ─────────────────────────────────
let pcGuests = 2;

function openPersonalCalc() {
    pcGuests = 2;
    document.getElementById('pcGuestCount').textContent = pcGuests;
    if (typeof dpReset === 'function') dpReset();
    document.getElementById('pcHours').selectedIndex = 0;
    document.querySelectorAll('.pc-options-grid input').forEach(cb => cb.checked = false);
    var hint = document.getElementById('dpDateHint');
    if (hint) hint.classList.remove('visible');
    var btn = document.getElementById('pcOrderBtn');
    if (btn) btn.classList.add('date-required');
    const popup = document.getElementById('personalCalcPopup');
    popup.classList.add('open');
    openPopup();
    const content = popup.querySelector('.personal-calc-popup-content');
    if (content) content.scrollTop = 0;
    setTimeout(() => initCloseFade(content.querySelector('.tariff-modal-close')), 50);
}

function pcOrderClick() {
    var dateVal = document.getElementById('pcDate') && document.getElementById('pcDate').value;
    if (!dateVal) {
        var content = document.querySelector('.personal-calc-popup-content');
        if (content) content.scrollTo({ top: 0, behavior: 'smooth' });
        var trigger = document.getElementById('dpTrigger');
        if (trigger) {
            trigger.classList.remove('dp-shake');
            void trigger.offsetWidth;
            trigger.classList.add('dp-shake');
            trigger.addEventListener('animationend', function h() {
                trigger.classList.remove('dp-shake');
                trigger.removeEventListener('animationend', h);
            });
        }
        var hint = document.getElementById('dpDateHint');
        if (hint) {
            hint.classList.add('visible');
            clearTimeout(window._pcHintTimer);
            window._pcHintTimer = setTimeout(() => hint.classList.remove('visible'), 3000);
        }
        return;
    }
    openContactPopup();
}

function closePersonalCalc() {
    document.getElementById('personalCalcPopup').classList.remove('open');
    closePopup();
}

function pcChangeGuests(delta) {
    pcGuests = Math.max(2, pcGuests + delta);
    document.getElementById('pcGuestCount').textContent = pcGuests;
}

function openContactPopup() {
    document.getElementById('contactPopup').classList.add('open');
    document.getElementById('pcName').value    = '';
    document.getElementById('pcChannel').value = '';
    document.getElementById('pcContact').value = '';
    document.getElementById('pcContactFieldWrap').style.display = 'none';
    document.getElementById('pcSubmit').disabled = true;
    openPopup();
}

function closeContactPopup() {
    document.getElementById('contactPopup').classList.remove('open');
    closePopup();
}

function updatePcContactField() {
    const channel = document.getElementById('pcChannel').value;
    const wrap    = document.getElementById('pcContactFieldWrap');
    const input   = document.getElementById('pcContact');
    const placeholders = { telegram: '@username или номер', whatsapp: '+7 (___) ___-__-__', max: '@username или номер', phone: '+7 (___) ___-__-__' };

    // Снимаем старые обработчики перед переприсвоением
    if (_pcKeydownHandler) { input.removeEventListener('keydown', _pcKeydownHandler); _pcKeydownHandler = null; }
    if (_pcInputHandler)   { input.removeEventListener('input',   _pcInputHandler);   _pcInputHandler   = null; }

    if (channel) {
        wrap.style.display  = 'block';
        input.placeholder   = placeholders[channel] || '';
        input.value         = (channel === 'phone' || channel === 'whatsapp') ? '+' : '';
        input.focus();
        if (channel === 'phone' || channel === 'whatsapp') {
            _pcKeydownHandler = function(e) {
                if ((e.key === 'Backspace' || e.key === 'Delete') && input.value === '+') e.preventDefault();
            };
            _pcInputHandler = function() {
                if (!input.value.startsWith('+')) input.value = '+' + input.value.replace(/^\+*/, '');
            };
            input.addEventListener('keydown', _pcKeydownHandler);
            input.addEventListener('input',   _pcInputHandler);
        }
    } else {
        wrap.style.display = 'none';
    }
    checkContactForm();
}

function checkContactForm() {
    const name    = document.getElementById('pcName').value.trim();
    const channel = document.getElementById('pcChannel').value;
    const contact = document.getElementById('pcContact').value.trim();
    document.getElementById('pcSubmit').disabled = !(name && channel && contact);
}

function submitPersonalCalc() {
    const name    = document.getElementById('pcName').value.trim();
    const channel = document.getElementById('pcChannel').value;
    const contact = document.getElementById('pcContact').value.trim();
    const date    = document.getElementById('pcDate').value || 'не указана';
    const guests  = document.getElementById('pcGuestCount').textContent;
    const hours   = document.getElementById('pcHours').options[document.getElementById('pcHours').selectedIndex].text;
    const checkedOpts = [...document.querySelectorAll('.pc-options-grid input:checked')].map(i => i.value);
    const options = checkedOpts.length ? checkedOpts.join(', ') : 'не выбраны';

    const btn = document.getElementById('pcSubmit');
    btn.disabled    = true;
    btn.textContent = 'Отправляем...';

    const text = '🎯 *ПЕРСОНАЛЬНЫЙ РАСЧЁТ — ОБЛИК*\n\n'
        + '👤 *Имя:* ' + escapeMarkdown(name) + '\n'
        + '📞 *Связь:* ' + escapeMarkdown(channel) + ' — ' + formatContact(channel, contact) + '\n\n'
        + '📅 *Дата:* ' + escapeMarkdown(date) + '\n'
        + '👥 *Гостей:* ' + escapeMarkdown(guests) + ' чел.\n'
        + '⏱ *Время:* ' + escapeMarkdown(hours) + '\n\n'
        + '✨ *Опции:* ' + escapeMarkdown(options);

    sendToTelegram(text, 'Markdown')
        .then(() => { closeContactPopup(); closePersonalCalc(); showSuccessModal(); })
        .catch(() => {
            btn.disabled = false;
            btn.textContent = 'Отправить';
            showErrorModal();
        });
}

// ── Close button fade ─────────────────────────────
function initCloseFade(btn) {
    if (!btn) return;
    if (window.matchMedia('(hover: none)').matches || window.innerWidth <= 768) {
        btn.classList.remove('hidden-close'); return;
    }
    let fadeTimer;
    function showClose() {
        btn.classList.remove('hidden-close');
        clearTimeout(fadeTimer);
        fadeTimer = setTimeout(() => btn.classList.add('hidden-close'), 3000);
    }
    showClose();
    const container = btn.closest('.tariff-modal-content, .personal-calc-popup-content, .contact-popup-content, .request-popup-content, .privacy-modal-content');
    if (container) {
        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            if (e.clientX > rect.right - 80 && e.clientY < rect.top + 80) showClose();
        });
        container.addEventListener('scroll', () => { if (container.scrollTop < 10) showClose(); });
    }
}

// ── Header scroll ─────────────────────────────────
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 50) { header.classList.add('scrolled'); }
    else { header.classList.remove('scrolled'); }
});

// ── Mobile navigation ─────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
    const burger     = document.getElementById('burger');
    const navigation = document.getElementById('navigation');

    if (burger && navigation) {
        function openMenu() {
            const scrollY = window.scrollY;
            document.body.dataset.menuScrollY = scrollY;
            document.documentElement.style.setProperty('--menu-scroll-y', '-' + scrollY + 'px');
            burger.classList.add('open');
            navigation.classList.add('mobile-open');
            document.body.classList.add('menu-open');
        }
        function closeMenu() {
            const scrollY = parseInt(document.body.dataset.menuScrollY || '0');
            burger.classList.remove('open');
            navigation.classList.remove('mobile-open');
            document.body.classList.remove('menu-open');
            document.documentElement.style.removeProperty('--menu-scroll-y');
            window.scrollTo({ top: scrollY, behavior: 'instant' });
        }

        burger.addEventListener('click', function(e) {
            e.stopPropagation();
            burger.classList.contains('open') ? closeMenu() : openMenu();
        });

        document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                closeMenu();
                // Небольшая задержка: ждём снятия position:fixed перед плавным скроллом
                if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30);
            });
        });
    }

    // Tariff modal overlay click
    const tariffOverlay = document.getElementById('tariffModalOverlay');
    if (tariffOverlay) tariffOverlay.addEventListener('click', closeTariff);

    // Intersection Observer для анимаций
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.transform = 'translateY(30px)';
                entry.target.style.transition = 'all 0.8s ease';
                requestAnimationFrame(() => { entry.target.style.transform = 'translateY(0)'; });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('section').forEach(s => observer.observe(s));

    // Cases slider fade
    const casesSlider = document.querySelector('.cases-slider');
    if (casesSlider) {
        function updateSliderFade(slider) {
            const tolerance   = 1;
            const canScrollLeft  = slider.scrollLeft > tolerance;
            const canScrollRight = slider.scrollLeft < slider.scrollWidth - slider.clientWidth - tolerance;
            slider.classList.toggle('is-faded-left', canScrollLeft);
            slider.classList.toggle('is-faded-right', canScrollRight);
        }
        casesSlider.addEventListener('scroll', () => updateSliderFade(casesSlider));
        window.addEventListener('resize', () => updateSliderFade(casesSlider));
        setTimeout(() => updateSliderFade(casesSlider), 100);
    }

    // Lazy video loading
    const lazyVideos = document.querySelectorAll('.lazy-video');
    if ('IntersectionObserver' in window) {
        const videoObserver = new IntersectionObserver(function(entries, obs) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const video = entry.target;
                    const src   = video.dataset.src;
                    if (src) {
                        const source = document.createElement('source');
                        source.src   = src;
                        source.type  = 'video/mp4';
                        video.appendChild(source);
                        video.load();
                        video.play().catch(() => {});
                    }
                    obs.unobserve(video);
                }
            });
        });
        lazyVideos.forEach(v => videoObserver.observe(v));
    } else {
        lazyVideos.forEach(video => {
            const src = video.dataset.src;
            if (src) {
                const source = document.createElement('source');
                source.src   = src;
                source.type  = 'video/mp4';
                video.appendChild(source);
                video.load();
                video.play().catch(() => {});
            }
        });
    }

    // Global tooltip
    const tip = document.getElementById('globalTooltip');
    let currentText = '';
    document.addEventListener('mousemove', function(e) {
        if (currentText) { tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px'; }
    });
    if (tip && window.matchMedia('(pointer: fine)').matches) {
        document.querySelectorAll('.btn-tooltip').forEach(function(span) {
            const parent = span.closest('.btn-with-tooltip, .btn-wide-wrap, button, a');
            if (!parent) return;
            if (parent.closest('.personal-calc-popup, .contact-popup, .request-popup, .tariff-modal, [class*="popup"], [class*="modal"]')) return;
            parent.addEventListener('mouseenter', function() {
                currentText = span.textContent; tip.textContent = currentText; tip.classList.add('visible');
            });
            parent.addEventListener('mouseleave', function() {
                currentText = ''; tip.classList.remove('visible');
            });
        });
        document.querySelectorAll('.btn-wide-wrap').forEach(function(wrap) {
            if (wrap.closest('.personal-calc-popup, .contact-popup, .request-popup, .tariff-modal, [class*="popup"], [class*="modal"]')) return;
            const span = wrap.querySelector('.btn-tooltip');
            if (!span) return;
            wrap.addEventListener('mouseenter', function() {
                currentText = span.textContent; tip.textContent = currentText; tip.classList.add('visible');
            });
            wrap.addEventListener('mouseleave', function() {
                currentText = ''; tip.classList.remove('visible');
            });
        });
    }
});

// ── Preloader ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    openPopup();
    let pageHasLoaded   = false;
    let minTimeHasPassed = false;

    const hidePreloader = () => {
        if (!preloader) return;
        preloader.classList.add('hidden');
        closePopup();
        setTimeout(() => preloader.remove(), 500);
    };

    setTimeout(() => {
        minTimeHasPassed = true;
        if (pageHasLoaded) hidePreloader();
    }, 1500);

    window.addEventListener('load', () => {
        pageHasLoaded = true;
        if (minTimeHasPassed) hidePreloader();
    });
});
